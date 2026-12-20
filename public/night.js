(function() {
    var C = {
        from: 21,
        until: 6
    };
    var forced = /[?&]night=([01])/.exec(location.search);

    function night() {
        if (forced) return forced[1] === '1';
        var h = new Date().getHours();
        return C.from > C.until ? (h >= C.from || h < C.until) : (h >= C.from && h < C.until);
    }

    function apply() {
        document.documentElement.classList.toggle('night', night());
    }
    apply();
    setInterval(apply, 60000);
    window.pvzNight = {
        is: night,
        config: C
    };
})();