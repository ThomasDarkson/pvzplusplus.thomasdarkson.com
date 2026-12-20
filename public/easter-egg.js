(function () {
  'use strict';

  var CONFIG = {
    zombieDir: 'assets/zombie/',
    plantDir: 'assets/plant/',
    height: 170,
    refHeight: 140,
    plantHp: 100,
    peaSpeed: 380,
    peaDamage: 20,
    peaRadius: 11,
    timeScale: 1,
    triggers: {
      zombie: {}, brains: {},
      football: { zombie: 'football' },
      gargantuar: { zombie: 'gargantuar' },
      disco: { zombie: 'disco' },
      peashooter: { plant: 'peashooter' },
      gatling: { plant: 'gatling' }
    }
  };

  var BASIC_HIDE = ['zombie_duckytube', 'zombie_whitewater', 'zombie_whitewater2', 'anim_tongue', 'zombie_mustache',
    'zombie_flaghand', 'anim_cone', 'anim_bucket', 'anim_screendoor', 'zombie_innerarm_screendoor',
    'zombie_innerarm_screendoor_hand', 'zombie_outerarm_screendoor'];
  function basicHide(show, extra) {
    return BASIC_HIDE.filter(function (n) { return show.indexOf(n) < 0; }).concat(extra || []);
  }

  var ZOMBIES = {
    normal: {
      speed: 4.7,
      reanim: 'Zombie.reanim',
      use: ['anim_walk', 'anim_eat', 'anim_death'],
      hide: basicHide([]),
      walk: { anim: 'anim_walk', rate: 1.5 },
      attack: { anim: 'anim_eat', rate: 1, loop: true, dps: 25 },
      death: { anim: 'anim_death', rate: 1.2 },
      head: ['anim_head1', 'anim_head2', 'anim_hair'],
      hp: 4
    },

    conehead: {
      speed: 4.7,
      reanim: 'Zombie.reanim',
      use: ['anim_walk', 'anim_eat', 'anim_death'],
      hide: basicHide(['anim_cone'], ['anim_hair']),
      walk: { anim: 'anim_walk', rate: 1.5 },
      attack: { anim: 'anim_eat', rate: 1, loop: true, dps: 25 },
      death: { anim: 'anim_death', rate: 1.2 },
      head: ['anim_head1', 'anim_head2', 'anim_cone'],
      hp: 8
    },

    buckethead: {
      speed: 4.7,
      reanim: 'Zombie.reanim',
      use: ['anim_walk', 'anim_eat', 'anim_death'],
      hide: basicHide(['anim_bucket'], ['anim_hair']),
      walk: { anim: 'anim_walk', rate: 1.5 },
      attack: { anim: 'anim_eat', rate: 1, loop: true, dps: 25 },
      death: { anim: 'anim_death', rate: 1.2 },
      head: ['anim_head1', 'anim_head2', 'anim_bucket'],
      hp: 14
    },

    screendoor: {
      speed: 4.7,
      reanim: 'Zombie.reanim',
      use: ['anim_walk', 'anim_eat', 'anim_death'],
      hide: basicHide(['anim_screendoor', 'zombie_innerarm_screendoor', 'zombie_innerarm_screendoor_hand', 'zombie_outerarm_screendoor'],
      ['zombie_outerarm_upper', 'zombie_outerarm_lower', 'zombie_outerarm_hand']),
      walk: { anim: 'anim_walk', rate: 1.5 },
      attack: { anim: 'anim_eat', rate: 1, loop: true, dps: 25 },
      death: { anim: 'anim_death', rate: 1.2 },
      head: ['anim_head1', 'anim_head2', 'anim_hair'],
      hp: 14
    },

    football: {
      speed: 2.5,
      reanim: 'Zombie_football.reanim',
      use: ['anim_walk', 'anim_eat', 'anim_death'],
      hide: ['anim_hair', 'zombie_football_upperbody2', 'zombie_football_upperbody3'],
      walk: { anim: 'anim_walk', rate: 3.5 },
      attack: { anim: 'anim_eat', rate: 1.5, loop: true, dps: 40 },
      death: { anim: 'anim_death', rate: 1.5 },
      head: ['anim_head1', 'anim_head2', 'zombie_football_helmet'],
      hp: 10
    },

    gargantuar: {
      speed: 4.7,
      reanim: 'Zombie_gargantuar.reanim',
      use: ['anim_walk', 'anim_smash', 'anim_death'],

      hide: ['zombie_gargantuar_trashcan', 'zombie_gargantuar_trashcan2'],
      walk: { anim: 'anim_walk', rate: 1.6 },
      attack: { anim: 'anim_smash', rate: 1.3, loop: false, hitFrame: 21 },
      attackX: -118,
      death: { anim: 'anim_death', rate: 1.6 },
      head: [],
      hp: 45
    },

    disco: {
      speed: 5.5,
      reanim: 'Zombie_disco.reanim',
      use: ['anim_moonwalk', 'anim_point', 'anim_walk', 'anim_armraise', 'anim_eat', 'anim_death'],
      hide: [],
      enter: { anim: 'anim_moonwalk', speed: 110 },
      summon: ['anim_point', 'anim_point', 'anim_armraise'],
      summonAt: 'anim_armraise',
      backup: 'backup',
      walk: { anim: 'anim_walk', rate: 2, sync: true },
      attack: { anim: 'anim_eat', rate: 1, loop: true, dps: 25 },
      death: { anim: 'anim_death', rate: 1.2 },
      head: ['anim_head1', 'anim_head2', 'anim_hair', 'zombie_disco_glasses', 'zombie_disco_chops'],
      hp: 10
    },

    balloon: {
      speed: 2.5,
      reanim: 'Zombie_balloon.reanim',
      use: ['anim_walk', 'anim_eat', 'anim_death'],
      hide: [],
      walk: { anim: 'anim_walk', rate: 1.5 },
      attack: { anim: 'anim_eat', rate: 1, loop: true, dps: 25 },
      death: { anim: 'anim_death', rate: 1.2 },
      head: ['anim_head1', 'anim_head2'],
      hp: 8
    },

    bobsled: {
      speed: 1.2,
      reanim: 'Zombie_bobsled.reanim',
      use: ['anim_walk', 'anim_eat', 'anim_death'],
      hide: [],
      walk: { anim: 'anim_walk', rate: 1.5 },
      attack: { anim: 'anim_eat', rate: 1, loop: true, dps: 25 },
      death: { anim: 'anim_death', rate: 1.2 },
      head: ['anim_head1', 'anim_head2'],
      hp: 12
    },

    imp: {
      speed: 4.7,
      reanim: 'Zombie_imp.reanim',
      use: ['anim_walk', 'anim_eat', 'anim_death'],
      hide: [],
      walk: { anim: 'anim_walk', rate: 1.5 },
      attack: { anim: 'anim_eat', rate: 1, loop: true, dps: 25 },
      death: { anim: 'anim_death', rate: 1.2 },
      head: ['anim_head1', 'anim_head2'],
      hp: 5
    },

    jackbox: {
      speed: 2.2,
      reanim: 'Zombie_jackbox.reanim',
      use: ['anim_walk', 'anim_eat', 'anim_death'],
      hide: [],
      walk: { anim: 'anim_walk', rate: 1.5 },
      attack: { anim: 'anim_eat', rate: 1, loop: true, dps: 25 },
      death: { anim: 'anim_death', rate: 1.2 },
      head: ['anim_head1', 'anim_head2'],
      hp: 14
    },

    ladder: {
      speed: 2.0,
      reanim: 'Zombie_ladder.reanim',
      use: ['anim_walk', 'anim_eat', 'anim_death'],
      hide: [],
      walk: { anim: 'anim_walk', rate: 1.5 },
      attack: { anim: 'anim_eat', rate: 1, loop: true, dps: 25 },
      death: { anim: 'anim_death', rate: 1.2 },
      head: ['anim_head1', 'anim_head2'],
      hp: 15
    },

    paper: {
      speed: 4.7,
      reanim: 'Zombie_paper.reanim',
      use: ['anim_walk', 'anim_eat', 'anim_death'],
      hide: [],
      walk: { anim: 'anim_walk', rate: 1.5 },
      attack: { anim: 'anim_eat', rate: 1, loop: true, dps: 25 },
      death: { anim: 'anim_death', rate: 1.2 },
      head: ['anim_head1', 'anim_head2'],
      hp: 10
    },

    pogo: {
      speed: 1.9,
      reanim: 'Zombie_pogo.reanim',
      use: ['anim_walk', 'anim_eat', 'anim_death'],
      hide: [],
      walk: { anim: 'anim_walk', rate: 1.5 },
      attack: { anim: 'anim_eat', rate: 1, loop: true, dps: 25 },
      death: { anim: 'anim_death', rate: 1.2 },
      head: ['anim_head1', 'anim_head2'],
      hp: 12
    },

    polevaulter: {
      speed: 2.5,
      reanim: 'Zombie_polevaulter.reanim',
      use: ['anim_walk', 'anim_eat', 'anim_death'],
      hide: [],
      walk: { anim: 'anim_walk', rate: 1.5 },
      attack: { anim: 'anim_eat', rate: 1, loop: true, dps: 25 },
      death: { anim: 'anim_death', rate: 1.2 },
      head: ['anim_head1', 'anim_head2'],
      hp: 12
    },

    yeti: {
      speed: 5.0,
      reanim: 'Zombie_yeti.reanim',
      use: ['anim_walk', 'anim_eat', 'anim_death'],
      hide: [],
      walk: { anim: 'anim_walk', rate: 1.5 },
      attack: { anim: 'anim_eat', rate: 1, loop: true, dps: 25 },
      death: { anim: 'anim_death', rate: 1.2 },
      head: ['anim_head1', 'anim_head2'],
      hp: 18
    },

    dancer: {
      speed: 5.5,
      reanim: 'Zombie_dancer.reanim',
      use: ['anim_walk', 'anim_eat', 'anim_death'],
      hide: [],
      walk: { anim: 'anim_walk', rate: 1.5 },
      attack: { anim: 'anim_eat', rate: 1, loop: true, dps: 25 },
      death: { anim: 'anim_death', rate: 1.2 },
      head: ['anim_head1', 'anim_head2'],
      hp: 10
    },

    backup: {
      speed: 5.5,
      reanim: 'Zombie_backup.reanim',
      summoned: true,
      use: ['anim_armraise', 'anim_walk', 'anim_eat', 'anim_death'],
      hide: [],
      rise: { anim: 'anim_armraise', rate: 1 },
      walk: { anim: 'anim_walk', rate: 2, sync: true },
      attack: { anim: 'anim_eat', rate: 1, loop: true, dps: 25 },
      death: { anim: 'anim_death', rate: 1.2 },
      head: ['anim_head1', 'anim_head2', 'zombie_disco_chops'],
      hp: 4
    }
  };

  var PLANTS = {
    peashooter: {
      plant: true,
      reanim: 'PeaShooterSingle.reanim',
      stem: 'anim_idle', head: 'anim_head_idle',
      shoot: { anim: 'anim_shooting', rate: 1.33, fire: [11], muzzle: ['idle_mouth'] },
      anchor: 'anim_stem',
      hide: []
    },
    gatling: {
      plant: true,
      reanim: 'GatlingPea.reanim',
      stem: 'anim_idle', head: 'anim_head_idle',
      shoot: {
        anim: 'anim_shooting', rate: 2.1, fire: [12, 18, 24, 30],
        muzzle: ['gatlingpea_barrel1', 'gatlingpea_barrel2', 'gatlingpea_barrel3', 'gatlingpea_barrel4']
      },
      anchor: 'anim_stem',
      hide: []
    }
  };

  var LANE = 14;
  var GROUND_PAD = 18;

  var DEG = Math.PI / 180;
  var running = false;

  function parseReanim(text) {
    var fps = parseFloat((text.match(/<fps>([^<]*)<\/fps>/) || [])[1]) || 12;
    var tracks = [];
    var trackRe = /<track>([\s\S]*?)<\/track>/g, tm;
    while ((tm = trackRe.exec(text))) {
      var body = tm[1];
      var name = (body.match(/<name>([^<]*)<\/name>/) || [])[1] || '';
      var frames = [];
      var tRe = /<t>([\s\S]*?)<\/t>/g, fm;

      var cur = { x: 0, y: 0, kx: 0, ky: 0, sx: 1, sy: 1, a: 1, f: 0, i: null };
      while ((fm = tRe.exec(body))) {
        var kvRe = /<(\w+)>([^<]*)<\/\1>/g, kv;
        while ((kv = kvRe.exec(fm[1]))) {
          var k = kv[1], v = kv[2];
          if (k === 'i') cur.i = v;
          else if (k in cur) cur[k] = parseFloat(v);
        }
        frames.push({ x: cur.x, y: cur.y, kx: cur.kx, ky: cur.ky, sx: cur.sx, sy: cur.sy, a: cur.a, f: cur.f, i: cur.i });
      }
      tracks.push({ name: name, key: name.toLowerCase(), frames: frames });
    }
    return { fps: fps, tracks: tracks };
  }

  function findRange(marker) {
    var start = -1, end = marker.frames.length - 1;
    for (var n = 0; n < marker.frames.length; n++) {
      var f = marker.frames[n].f;
      if (start < 0 && f >= 0) start = n;
      else if (start >= 0 && f < 0) { end = n - 1; break; }
    }
    return start < 0 ? null : { start: start, end: end, period: end - start };
  }

  function otherDir(dir) { return dir === CONFIG.zombieDir ? CONFIG.plantDir : CONFIG.zombieDir; }

  function loadImage(id, dirs) {
    var base = id.replace(/^IMAGE_REANIM_/, '').toLowerCase();
    var names = [base];
    var squeezed = base.replace(/_+/g, '_');
    if (squeezed !== base) names.push(squeezed);
    names = names.concat(names.map(function (n) { return n.charAt(0).toUpperCase() + n.slice(1); }));
    var urls = [];
    dirs.forEach(function (d) { names.forEach(function (n) { urls.push(d + n + '.png'); }); });
    return new Promise(function (resolve) {
      (function attempt(n) {
        if (n >= urls.length) return resolve(null);
        var img = new Image();
        img.onload = function () { resolve(img); };
        img.onerror = function () { attempt(n + 1); };
        img.src = urls[n];
      })(0);
    });
  }

  function loadModel(def) {
    if (def._loading) return def._loading;
    var dir = def.plant ? CONFIG.plantDir : CONFIG.zombieDir;
    def._loading = fetch(dir + def.reanim).then(function (r) {
      if (!r.ok) throw new Error(def.reanim + ' ' + r.status);
      return r.text();
    }).then(function (text) {
      var data = parseReanim(text);
      var hidden = {};
      (def.hide || []).forEach(function (n) { hidden[n.toLowerCase()] = true; });

      var ranges = {}, byKey = {};
      data.tracks.forEach(function (tr) { if (!byKey[tr.key]) byKey[tr.key] = tr; });
      var animNames = def.plant ? [def.stem, def.head, def.shoot.anim] : def.use;
      animNames.forEach(function (a) {
        var marker = byKey[a], r = marker && findRange(marker);
        if (!r) throw new Error(def.reanim + ': animation not found: ' + a);
        ranges[a] = r;
      });

      var parts = [], ids = {};
      data.tracks.forEach(function (tr) {
        if (hidden[tr.key]) return;
        var used = false;
        animNames.forEach(function (a) {
          var r = ranges[a];
          for (var n = r.start; n <= r.end; n++) {
            var fr = tr.frames[n];
            if (fr && fr.i && fr.f >= 0) { ids[fr.i] = true; used = true; }
          }
        });
        if (used) parts.push(tr);
      });

      var dirs = [dir, otherDir(dir)];
      var names = Object.keys(ids);
      return Promise.all(names.map(function (id) { return loadImage(id, dirs); })).then(function (imgs) {
        var images = {}, missing = [];
        names.forEach(function (id, n) { images[id] = imgs[n]; if (!imgs[n]) missing.push(id); });
        if (missing.length === names.length) throw new Error(def.reanim + ': none of its ' + names.length + ' images were found');
        if (missing.length && window.console) console.warn('[easter egg] ' + def.reanim + ': missing images (those parts are skipped): ' + missing.join(', '));
        var ground = byKey['_ground'];
        var m = { def: def, fps: data.fps, ranges: ranges, parts: parts, images: images, byKey: byKey, ground: ground };
        measure(m);
        return m;
      });
    });
    def._loading.catch(function () { def._loading = null; });
    return def._loading;
  }

  function angleLerp(a, b, t) {
    var d = ((b - a + 540) % 360) - 180;
    return a + d * t;
  }

  function sample(tr, time, range) {
    var i0 = Math.floor(time);
    if (i0 >= range.end) i0 = range.end;
    if (i0 < range.start) i0 = range.start;
    var i1 = Math.min(i0 + 1, range.end);
    var t = time - i0;
    var a = tr.frames[i0], b = tr.frames[i1];
    if (!a || !b) return null;
    return {
      f: a.f, i: a.i,
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
      kx: angleLerp(a.kx, b.kx, t),
      ky: angleLerp(a.ky, b.ky, t),
      sx: a.sx + (b.sx - a.sx) * t,
      sy: a.sy + (b.sy - a.sy) * t,
      a: a.a + (b.a - a.a) * t
    };
  }

  function matrix(s) {
    return [
      Math.cos(s.kx * DEG) * s.sx, Math.sin(s.kx * DEG) * s.sx,
      -Math.sin(s.ky * DEG) * s.sy, Math.cos(s.ky * DEG) * s.sy,
      s.x, s.y
    ];
  }

  function mul(p, c) {
    return [
      p[0] * c[0] + p[2] * c[1], p[1] * c[0] + p[3] * c[1],
      p[0] * c[2] + p[2] * c[3], p[1] * c[2] + p[3] * c[3],
      p[0] * c[4] + p[2] * c[5] + p[4], p[1] * c[4] + p[3] * c[5] + p[5]
    ];
  }

  function pose(m, layers) {
    var out = [];
    for (var p = 0; p < m.parts.length; p++) {
      var tr = m.parts[p];
      for (var l = 0; l < layers.length; l++) {
        var L = layers[l];
        var s = sample(tr, L.time, L.range);
        var img = s && s.f >= 0 && s.i && m.images[s.i];
        if (!img) continue;
        if (L.dx) s.x += L.dx;
        if (L.dy) s.y += L.dy;
        out.push({ name: tr.key, img: img, s: s });
        break;
      }
    }
    return out;
  }

  function newBox() { return { minX: 1e9, minY: 1e9, maxX: -1e9, maxY: -1e9 }; }

  function extend(box, items) {
    items.forEach(function (it) {
      var t = matrix(it.s), w = it.img.naturalWidth, h = it.img.naturalHeight;
      [[0, 0], [w, 0], [0, h], [w, h]].forEach(function (p) {
        var X = t[0] * p[0] + t[2] * p[1] + t[4];
        var Y = t[1] * p[0] + t[3] * p[1] + t[5];
        if (X < box.minX) box.minX = X; if (X > box.maxX) box.maxX = X;
        if (Y < box.minY) box.minY = Y; if (Y > box.maxY) box.maxY = Y;
      });
    });
  }

  function merge(into, box) {
    into.minX = Math.min(into.minX, box.minX); into.minY = Math.min(into.minY, box.minY);
    into.maxX = Math.max(into.maxX, box.maxX); into.maxY = Math.max(into.maxY, box.maxY);
  }

  function finish(box) { return { x: box.minX, y: box.minY, w: box.maxX - box.minX, h: box.maxY - box.minY }; }

  function plantLayers(m, stemT, headAnim, headT) {
    var d = m.def, sr = m.ranges[d.stem], hr = m.ranges[headAnim];
    var layers = [{ range: sr, time: sr.start + stemT }];
    var anchor = m.byKey[d.anchor], dx = 0, dy = 0;
    if (anchor) {
      var a = sample(anchor, sr.start + stemT, sr), a0 = anchor.frames[sr.start];
      if (a && a0) { dx = a.x - a0.x; dy = a.y - a0.y; }
    }
    layers.push({ range: hr, time: hr.start + headT, dx: dx, dy: dy });
    return layers;
  }

  function measure(m) {
    var all = newBox(), d = m.def, n;
    if (d.plant) {
      var sp = m.ranges[d.stem].period;
      [d.head, d.shoot.anim].forEach(function (a) {
        var hp = m.ranges[a].period;
        for (n = 0; n <= Math.max(sp, hp); n++) {
          extend(all, pose(m, plantLayers(m, Math.min(n, sp), a, Math.min(n, hp))));
        }
      });
      m.walkBox = finish(all);
      m.feet = m.walkBox.y + m.walkBox.h;
    } else {
      d.use.forEach(function (a) {
        var r = m.ranges[a], box = newBox();
        for (n = 0; n <= r.period; n++) extend(box, pose(m, [{ range: r, time: r.start + n }]));
        if (a === d.walk.anim) { m.walkBox = finish(box); m.feet = box.maxY; }
        merge(all, box);
      });
    }
    m.box = finish(all);
    m.top = m.box.y;

    m.groundSpeed = function (anim) {
      var r = m.ranges[anim];
      if (!m.ground || !r) return 0;
      var g = m.ground.frames;
      return Math.abs(g[r.end].x - g[r.start].x) / (r.period / m.fps);
    };
  }

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function rand(a, b) { return a + Math.random() * (b - a); }

  function startScene(M) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = window.innerWidth, vh = window.innerHeight;
    var model = M.zombie;
    var def = model.def;
    var target = Math.min(CONFIG.height, Math.max(90, vh * 0.3));
    var unit = target / CONFIG.refHeight;
    unit = Math.min(unit, vh * 0.55 / (model.feet - model.walkBox.y));
    var reach = model.feet - model.top;
    var headClearance = def.head && def.head.length ? 90 * unit : 0;
    var H = Math.min(vh, Math.ceil(reach * unit + headClearance) + GROUND_PAD + 2);
    var groundY = H - GROUND_PAD;

    var canvas = document.createElement('canvas');
    canvas.width = Math.ceil(W * dpr);
    canvas.height = Math.ceil(H * dpr);
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:fixed;left:0;bottom:0;width:' + W + 'px;height:' + H +
      'px;z-index:4;pointer-events:auto;cursor:pointer;';
    document.body.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    ctx.imageSmoothingQuality = 'high';

    var time = 0, finished = false;
    var dead = false, deathTime = 0, detachedHead = [], headLandedAt = null;
    var zombie = {
      m: model,
      def: def,
      x: W - model.walkBox.x * unit + 12,
      y: groundY - model.feet * unit,
      feetY: groundY,
      t: 0,
      rate: def.walk.rate,
      loop: true,
      alpha: 1
    };
    var walkRange = model.ranges[def.walk.anim];
    var deathRange = model.ranges[def.death.anim];
    var headNames = {};
    (def.head || []).forEach(function (name) { headNames[name.toLowerCase()] = true; });
    zombie.t = def.walk.sync ? 0 : 0;
    zombie.anim = def.walk.anim;
    zombie.vx = model.groundSpeed(def.walk.anim) * def.walk.rate *
      (4.7 / (def.speed || 4.7)) * unit;

    function cleanup() {
      finished = true;
      canvas.remove();
      running = false;
      if (window.pvzScene) window.pvzScene.done = true;
    }

    function setBase(ax, ay, fx0, fy0, sx, sy, yOff) {
      return [
        dpr * unit * sx, 0, 0, dpr * unit * sy,
        dpr * (fx0 + (ax - fx0) * sx),
        dpr * (fy0 + (ay - fy0) * sy + yOff)
      ];
    }

    function drawItems(items, base, alpha) {
      for (var n = 0; n < items.length; n++) {
        var it = items[n];
        var t = mul(base, matrix(it.s));
        ctx.setTransform(t[0], t[1], t[2], t[3], t[4], t[5]);
        ctx.globalAlpha = it.s.a * alpha;
        ctx.drawImage(it.img, 0, 0);
      }
      ctx.globalAlpha = 1;
    }

    function bottomOf(items) {
      var bottom = -Infinity;
      items.forEach(function (it) {
        var t = matrix(it.s), w = it.img.naturalWidth, h = it.img.naturalHeight;
        [[0, 0], [w, 0], [0, h], [w, h]].forEach(function (p) {
          bottom = Math.max(bottom, t[1] * p[0] + t[3] * p[1] + t[5]);
        });
      });
      return bottom;
    }

    function draw() {
      var activeRange = dead ? deathRange : walkRange;
      var activeTime = dead ? Math.min(deathTime, activeRange.period) : zombie.t;
      var items = pose(model, [{ range: activeRange, time: activeRange.start + activeTime }]);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.beginPath();
      ctx.rect(0, 0, W, groundY + 2);
      ctx.clip();
      var base = setBase(zombie.x, zombie.y, zombie.x, groundY, 1, 1, 0);
      var deathRate = def.death.rate || 1;
      var deathElapsed = deathTime / (model.fps * deathRate);
      var corpseFadeStart = deathRange.period / (model.fps * deathRate) + 0.45;
      var corpseAlpha = dead ? 1 - clamp((deathElapsed - corpseFadeStart) / 0.9, 0, 1) : 1;
      drawItems(items, base, corpseAlpha);
      if (dead && detachedHead.length) {
        var flight = Math.max(0, deathElapsed - 0.04);
        var travel = Math.min(flight, 1.2);
        var fallY = -80 * flight + 420 * flight * flight;
        var flyingHead = detachedHead.map(function (it) {
          var s = Object.assign({}, it.s);
          s.x -= travel * 42;
          return { name: it.name, img: it.img, s: s };
        });
        var headBottom = bottomOf(flyingHead);
        if (headLandedAt === null && headBottom + fallY >= model.feet) headLandedAt = flight;
        var headAlpha = 1, headY = fallY;
        if (headLandedAt !== null) {
          var sinceLanding = flight - headLandedAt;
          var bounce = 16 * Math.exp(-5 * sinceLanding) * Math.abs(Math.sin(12 * sinceLanding));
          headY = model.feet - headBottom - bounce;
          headAlpha = 1 - clamp((sinceLanding - 0.85) / 0.7, 0, 1);
        }
        flyingHead.forEach(function (it) {
          it.s.y += headY;
          it.s.a *= headAlpha;
        });
        drawItems(flyingHead, base, 1);
      }
      ctx.restore();
    }

    canvas.addEventListener('click', function (event) {
      if (finished || dead) return;
      var rect = canvas.getBoundingClientRect();
      var box = model.walkBox;
      var left = zombie.x + box.x * unit;
      var top = groundY + (box.y - model.feet) * unit;
      var right = left + box.w * unit;
      var bottom = top + box.h * unit;
      var x = event.clientX - rect.left;
      var y = event.clientY - rect.top;
      if (x >= left && x <= right && y >= top && y <= bottom) {
        dead = true;
        deathTime = 0;
        detachedHead = pose(model, [{ range: walkRange, time: walkRange.start + zombie.t }]).filter(function (it) {
          return headNames[it.name];
        });
        headLandedAt = null;
        canvas.style.cursor = 'default';
      }
    });

    var last = performance.now();
    function frame(now) {
      if (finished) return;
      var dt = Math.min((now - last) / 1000, 0.1) * CONFIG.timeScale;
      last = now;
      time += dt;
      if (dead) {
        deathTime += dt * model.fps * (def.death.rate || 1);
        draw();
        var bodyDone = deathTime >= deathRange.period + model.fps * (def.death.rate || 1) * (0.45 + 0.9);
        var headDone = !detachedHead.length || (headLandedAt !== null &&
          deathTime / (model.fps * (def.death.rate || 1)) - 0.04 - headLandedAt >= 1.55);
        if (bodyDone && headDone) {
          cleanup();
          return;
        }
      } else {
        zombie.t = (zombie.t + dt * model.fps * zombie.rate) % walkRange.period;
        zombie.x -= zombie.vx * dt;
        draw();
        if (zombie.x + model.walkBox.x * unit + model.walkBox.w * unit < -20) {
          cleanup();
          return;
        }
      }
      requestAnimationFrame(frame);
    }

    window.addEventListener('resize', function onResize() {
      if (finished) return window.removeEventListener('resize', onResize);
      W = window.innerWidth;
      canvas.width = Math.ceil(W * dpr);
      canvas.style.width = W + 'px';
    });

    window.pvzScene = { zombie: zombie, time: time, unit: unit, groundY: groundY };
    requestAnimationFrame(function (t) { last = t; requestAnimationFrame(frame); });
  }

  function pick(obj) {
    var keys = Object.keys(obj).filter(function (k) { return !obj[k].summoned; });
    return keys[Math.floor(Math.random() * keys.length)];
  }

  function run(opts) {
    if (running) return;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    opts = opts || {};
    running = true;

    var zKey = ZOMBIES[opts.zombie] && !ZOMBIES[opts.zombie].summoned ? opts.zombie : pick(ZOMBIES);
    var zd = ZOMBIES[zKey];

    loadModel(zd).then(function (model) {
      startScene({ zombie: model });
    }).catch(function (e) {
      running = false;
      if (window.console) console.warn('[easter egg]', e.message);
    });
  }

  var autoStarted = false;
  function checkPageBottom() {
    if (autoStarted || running) return;
    var doc = document.documentElement;
    var remaining = doc.scrollHeight - (window.scrollY + window.innerHeight);
    if (remaining <= Math.max(120, window.innerHeight * 0.18)) {
      autoStarted = true;
      run();
    }
  }
  window.addEventListener('scroll', checkPageBottom, { passive: true });
  window.addEventListener('resize', checkPageBottom);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', checkPageBottom, { once: true });
  } else {
    setTimeout(checkPageBottom, 0);
  }

  window.pvzZombie = run;
  window.pvzConfig = CONFIG;
})();
