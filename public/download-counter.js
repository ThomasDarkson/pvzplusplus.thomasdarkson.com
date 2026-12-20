(function () {
	var output = document.getElementById('download-total');
	var last24Output = document.getElementById('download-last-24h');
	var periodLabel = document.getElementById('download-period-label');
	var periodMetric = document.getElementById('download-period-metric');
	if (!output || !last24Output || !periodLabel || !periodMetric) return;

	var isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1' || location.hostname === '[::1]';
	var updating = false;

	function fetchLocalTotal() {
		var next = 'https://api.github.com/repos/ThomasDarkson/PvZPlusPlus/releases?per_page=100';
		var total = 0;
		var pages = 0;

		function fetchNextPage() {
			if (!next) return Promise.resolve(total);
			if (pages >= 1000) return Promise.reject(new Error('Too many release pages'));
			var url = next;
			pages++;
			return fetch(url, { cache: 'no-store', headers: { Accept: 'application/vnd.github+json' } })
				.then(function (response) {
					if (!response.ok) throw new Error('GitHub API request failed');
					var link = response.headers.get('Link') || '';
					var nextPage = link.match(/<([^>]+)>;\s*rel="next"/);
					next = nextPage ? nextPage[1] : null;
					return response.json();
				})
				.then(function (releases) {
					if (!Array.isArray(releases)) throw new Error('Invalid GitHub API response');
					releases.forEach(function (release) {
						(release.assets || []).forEach(function (asset) {
							total += Number(asset.download_count) || 0;
						});
					});
					return fetchNextPage();
				});
		}

		return fetchNextPage();
	}

	function refresh() {
		if (updating) return;
		updating = true;
		var total = fetch('/api/downloads', {
			cache: 'no-store',
			headers: { Accept: 'application/json' }
		}).then(function (response) {
			if (isLocal && response.status === 404) {
				return fetchLocalTotal().then(function (total) {
					return { total: total, downloads24h: null, localOnly: true };
				});
			}
			if (!response.ok) throw new Error('Download count request failed');
			return response.json();
		});
		total.then(function (data) {
			if (!Number.isFinite(data.total) || data.total < 0) throw new Error('Invalid download count');
			var format = new Intl.NumberFormat();
			output.textContent = format.format(data.total);
			if (Number.isFinite(data.downloads24h)) {
				periodLabel.textContent = 'Downloads in the last 24 hours:';
				last24Output.textContent = format.format(data.downloads24h);
				periodMetric.hidden = data.downloads24h === 0;
			} else {
				periodMetric.hidden = true;
			}
		})
			.catch(function () {
				output.textContent = 'Unavailable';
				last24Output.textContent = 'Unavailable';
			})
			.finally(function () {
				updating = false;
			});
	}

	refresh();
	window.setInterval(refresh, 60000);
})();
