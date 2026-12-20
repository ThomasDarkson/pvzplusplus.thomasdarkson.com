const RELEASES_URL = 'https://api.github.com/repos/ThomasDarkson/PvZPlusPlus/releases?per_page=100';
const CACHE_SECONDS = 60;
const DAY_MS = 24 * 60 * 60 * 1000;

async function fetchDownloadTotal(env) {
	let next = RELEASES_URL;
	let total = 0;
	let pages = 0;
	const headers = {
		Accept: 'application/vnd.github+json',
		'User-Agent': 'PvZPlusPlus-Download-Counter'
	};
	if (env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + env.GITHUB_TOKEN;

	while (next && pages < 1000) {
		const response = await fetch(next, {
			headers,
			cf: { cacheTtl: CACHE_SECONDS, cacheEverything: true }
		});
		if (!response.ok) throw new Error('GitHub API returned ' + response.status);

		const releases = await response.json();
		if (!Array.isArray(releases)) throw new Error('Unexpected GitHub API response');
		for (const release of releases) {
			for (const asset of release.assets || []) total += Number(asset.download_count) || 0;
		}

		const link = response.headers.get('Link') || '';
		const nextPage = link.match(/<([^>]+)>;\s*rel="next"/);
		next = nextPage ? nextPage[1] : null;
		pages++;
	}
	if (next) throw new Error('Release pagination limit exceeded');
	return total;
}

async function saveSnapshot(env, total) {
	const id = env.DOWNLOAD_HISTORY.idFromName('all-releases');
	const history = env.DOWNLOAD_HISTORY.get(id);
	return history.fetch('https://download-history/snapshot', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ total: total, at: Date.now() })
	});
}

async function readHistory(env) {
	const id = env.DOWNLOAD_HISTORY.idFromName('all-releases');
	const history = env.DOWNLOAD_HISTORY.get(id);
	const response = await history.fetch('https://download-history/status');
	if (!response.ok) throw new Error('Download history is unavailable');
	return response.json();
}

export default {
	async fetch(request, env, ctx) {
		const url = new URL(request.url);
		if (url.pathname !== '/api/downloads') return env.ASSETS.fetch(request);
		if (request.method !== 'GET') return new Response('Method not allowed', { status: 405 });

		const cache = caches.default;
		const cacheKey = new Request(new URL('/api/downloads', url).toString());
		const cached = await cache.match(cacheKey);
		if (cached) return cached;

		try {
			let stats = await readHistory(env);
			const isLocal = url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.hostname === '[::1]';
			if (stats.total === null || isLocal) {
				const total = await fetchDownloadTotal(env);
				await saveSnapshot(env, total);
				stats = await readHistory(env);
			}

			const result = new Response(JSON.stringify(stats), {
				headers: {
					'Content-Type': 'application/json; charset=utf-8',
					'Cache-Control': 'public, max-age=60, s-maxage=60'
				}
			});
			ctx.waitUntil(cache.put(cacheKey, result.clone()));
			return result;
		} catch (error) {
			return new Response(JSON.stringify({ error: 'Download count is temporarily unavailable' }), {
				status: 502,
				headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
			});
		}
	},

	scheduled(_controller, env, ctx) {
		ctx.waitUntil(fetchDownloadTotal(env).then(function (total) {
			return saveSnapshot(env, total);
		}));
	}
};

export class DownloadHistory {
	constructor(ctx) {
		this.ctx = ctx;
	}

	async fetch(request) {
		const url = new URL(request.url);
		if (url.pathname === '/snapshot' && request.method === 'POST') {
			const data = await request.json();
			if (!Number.isFinite(data.total) || data.total < 0 || !Number.isFinite(data.at)) {
				return new Response('Invalid snapshot', { status: 400 });
			}

			const at = Math.floor(data.at / 60000) * 60000;
			const snapshots = await this.ctx.storage.get('snapshots') || [];
			const latest = snapshots[snapshots.length - 1];
			if (latest && latest.at === at) latest.total = Math.round(data.total);
			else snapshots.push({ at: at, total: Math.round(data.total) });

			const cutoff = Date.now() - DAY_MS - 2 * 60000;
			while (snapshots.length && snapshots[0].at < cutoff) snapshots.shift();
			await this.ctx.storage.put('snapshots', snapshots);
			return Response.json({ ok: true });
		}

		if (url.pathname !== '/status' || request.method !== 'GET') {
			return new Response('Not found', { status: 404 });
		}

		const snapshots = await this.ctx.storage.get('snapshots') || [];
		if (!snapshots.length) return Response.json({ total: null, downloads24h: null, downloadsTracked: null, trackingSince: null });

		const latest = snapshots[snapshots.length - 1];
		const target = Date.now() - DAY_MS;
		let before = null;
		let after = null;
		for (let i = 0; i < snapshots.length; i++) {
			if (snapshots[i].at <= target) before = snapshots[i];
			if (snapshots[i].at >= target) {
				after = snapshots[i];
				break;
			}
		}

		let downloads24h = null;
		if (before && after && latest.at >= target) {
			const span = after.at - before.at;
			const progress = span ? (target - before.at) / span : 0;
			const baseline = before.total + (after.total - before.total) * progress;
			downloads24h = Math.max(0, Math.round(latest.total - baseline));
		}

		return Response.json({
			total: latest.total,
			downloads24h: downloads24h,
			downloadsTracked: Math.max(0, latest.total - snapshots[0].total),
			trackingSince: snapshots[0].at,
			updatedAt: latest.at
		});
	}
}
