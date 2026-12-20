
(function () {
  'use strict';

  var CONFIG = {
    zombieDir: 'assets/zombie/',
    plantDir: 'assets/plant/',
    particleDir: 'assets/particles/',
    sections: 'main section',
    count: [10, 14],
    plantCount: [8, 13],
    inside: 'main .feature',
    insideMin: 70,
    insidePerBox: 8,
    pumpkinChance: 0.7,
    doomParticles: 'assets/particles/doom.xml',
    doomSound: 'assets/sound/doomshroom.ogg',
    doomVolume: 0.7,
    coffeeSound: 'assets/sound/coffee.ogg',
    wakeSound: 'assets/sound/wakeup.ogg',
    wakeVolume: 0.8,
    craterFadeAfter: 90,
    craterGoneAfter: 180,
    doomSpeed: 1.7,
    pumpkinLift: -10,
    height: 120,
    refHeight: 140,
    flipChance: 0.5
  };

  var BASIC_HIDE = ['zombie_duckytube', 'zombie_whitewater', 'zombie_whitewater2', 'anim_tongue', 'zombie_mustache',
    'zombie_flaghand', 'anim_cone', 'anim_bucket', 'anim_screendoor', 'zombie_innerarm_screendoor',
    'zombie_innerarm_screendoor_hand', 'zombie_outerarm_screendoor'];
  function basicHide(show, extra) {
    return BASIC_HIDE.filter(function (n) { return show.indexOf(n) < 0; }).concat(extra || []);
  }

  var TYPES = {
    duckytube: { reanim: 'Zombie.reanim', play: 'anim_idle', rate: 1, hide: basicHide(['zombie_duckytube']) },
    snorkel: { reanim: 'zombie_snorkle.reanim', play: 'anim_idle', rate: 1, hide: [] },
    zomboni: { reanim: 'zombie_zamboni.reanim', play: 'anim_drive', rate: 1, hide: [] },
    dolphin: { reanim: 'zombie_dolphinrider.reanim', play: 'anim_idle', rate: 1, hide: [] },
    digger: { reanim: 'zombie_digger.reanim', play: 'anim_idle', rate: 1, hide: [] },
    bungee: { reanim: 'zombie_bungi.reanim', play: 'anim_idle', rate: 1, hide: [] },
    catapult: { reanim: 'zombie_catapult.reanim', play: 'anim_idle', rate: 1, hide: [] },

    giga: { reanim: 'Zombie_gargantuar.reanim', play: 'anim_idle', rate: 1,
      hide: ['zombie_gargantuar_trashcan', 'zombie_gargantuar_trashcan2'],
      swap: { IMAGE_REANIM_ZOMBIE_GARGANTUAR_HEAD: 'IMAGE_REANIM_ZOMBIE_GARGANTUAR_HEAD_REDEYE' } },
    normal: { reanim: 'Zombie.reanim', play: 'anim_idle', rate: 1, hide: basicHide([]) },
    conehead: { reanim: 'Zombie.reanim', play: 'anim_idle', rate: 1, hide: basicHide(['anim_cone'], ['anim_hair']) },
    buckethead: { reanim: 'Zombie.reanim', play: 'anim_idle', rate: 1, hide: basicHide(['anim_bucket'], ['anim_hair']) },
    screendoor: { reanim: 'Zombie.reanim', play: 'anim_idle', rate: 1,
      hide: basicHide(['anim_screendoor', 'zombie_innerarm_screendoor', 'zombie_innerarm_screendoor_hand', 'zombie_outerarm_screendoor'],
      ['zombie_outerarm_upper', 'zombie_outerarm_lower', 'zombie_outerarm_hand']) },
    football: { reanim: 'Zombie_football.reanim', play: 'anim_idle', rate: 1,
      hide: ['anim_hair', 'zombie_football_upperbody2', 'zombie_football_upperbody3'] },
    gargantuar: { reanim: 'Zombie_gargantuar.reanim', play: 'anim_idle', rate: 1,
      hide: ['zombie_gargantuar_trashcan', 'zombie_gargantuar_trashcan2'] },
    disco: { reanim: 'Zombie_disco.reanim', play: 'anim_walk', rate: 1, hide: [], backup: 'backup' },
    balloon: { reanim: 'Zombie_balloon.reanim', play: 'anim_idle', rate: 1, hide: [] },
    bobsled: { reanim: 'Zombie_bobsled.reanim', play: 'anim_idle', rate: 1, hide: [] },
    imp: { reanim: 'Zombie_imp.reanim', play: 'anim_walk', rate: 1, hide: [] },
    jackbox: { reanim: 'Zombie_jackbox.reanim', play: 'anim_idle', rate: 1, hide: [] },
    ladder: { reanim: 'Zombie_ladder.reanim', play: 'anim_idle', rate: 1, hide: [] },
    paper: { reanim: 'Zombie_paper.reanim', play: 'anim_idle', rate: 1, hide: [] },
    pogo: { reanim: 'Zombie_pogo.reanim', play: 'anim_idle', rate: 1, hide: [] },
    polevaulter: { reanim: 'Zombie_polevaulter.reanim', play: 'anim_idle', rate: 1, hide: [] },
    yeti: { reanim: 'Zombie_yeti.reanim', play: 'anim_idle', rate: 1, hide: [] },
    backup: { reanim: 'Zombie_backup.reanim', play: 'anim_walk', rate: 1, hide: [], summoned: true }
  };

  var DEG = Math.PI / 180;

  function plant(reanim, play, extra) {
    var d = { plant: true, reanim: reanim, play: play, rate: 1, hide: [] };
    for (var k in (extra || {})) d[k] = extra[k];
    return d;
  }
  var PLANTS = {
    potatomine: plant('potatomine.reanim', ['anim_armed']),
    doomshroom: plant('doomshroom.reanim', ['anim_idle'], { sleep: 'anim_sleep', click: 'doom', minBelow: 36, actions: { explode: 'anim_explode' } }),
    squash: plant('squash.reanim', ['anim_idle']),
    jalapeno: plant('jalapeno.reanim', ['anim_idle']),
    torchwood: plant('torchwood.reanim', ['anim_idle']),
    tallnut: plant('tallnut.reanim', ['anim_idle']),
    blover: plant('blover.reanim', ['anim_idle'], { click: 'blover', actions: { blow: 'anim_blow', loop: 'anim_loop' } }),
    splitpea: plant('splitpea.reanim', ['anim_idle', 'anim_head_idle', 'anim_splitpea_idle'], { anchor: 'stalk_top' }),
    pumpkin: plant('pumpkin.reanim', ['anim_idle'], { pumpkin: true }),
    garlic: plant('garlic.reanim', ['anim_idle']),
    gatling: plant('GatlingPea.reanim', ['anim_idle', 'anim_head_idle'], { anchor: 'stalk_top' }),
    wintermelon: plant('wintermelon.reanim', ['anim_idle']),
    cobcannon: plant('cobcannon.reanim', ['anim_idle']),
    spikerock: plant('spikerock.reanim', ['anim_idle']),
    sunflower: plant('sunflower.reanim', ['anim_idle']),
    twinsunflower: plant('twinsunflower.reanim', ['anim_idle']),
    peashooter: plant('PeaShooterSingle.reanim', ['anim_full_idle']),
    repeater: plant('peashooter.reanim', ['anim_full_idle']),
    snowpea: plant('snowpea.reanim', ['anim_full_idle']),
    threepeater: plant('threepeater.reanim', ['anim_idle', 'anim_head_idle1', 'anim_head_idle2', 'anim_head_idle3'],
      { anchors: { anim_head_idle1: 'anim_head1', anim_head_idle2: 'anim_head2', anim_head_idle3: 'anim_head3' } }),
    wallnut: plant('wallnut.reanim', ['anim_idle']),
    cherrybomb: plant('cherrybomb.reanim', ['anim_idle']),
    chomper: plant('chomper.reanim', ['anim_idle']),
    cactus: plant('cactus.reanim', ['anim_idle']),
    starfruit: plant('starfruit.reanim', ['anim_idle']),
    cabbagepult: plant('cabbagepult.reanim', ['anim_idle']),
    cornpult: plant('cornpult.reanim', ['anim_idle'], { hide: ['cornpult_butter'] }),
    melonpult: plant('melonpult.reanim', ['anim_idle']),
    marigold: plant('marigold.reanim', ['anim_idle']),
    goldmagnet: plant('goldmagnet.reanim', ['anim_idle']),
    plantern: plant('plantern.reanim', ['anim_idle']),
    umbrellaleaf: plant('umbrellaleaf.reanim', ['anim_idle']),
    caltrop: plant('caltrop.reanim', ['anim_idle']),
    coffeebean: plant('coffeebean.reanim', ['anim_idle'], { actions: { twitch: 'anim_twitch', crumble: 'anim_crumble' } }),
    gravebuster: plant('gravebuster.reanim', ['anim_idle']),

    puffshroom: plant('puffshroom.reanim', ['anim_idle'], { sleep: 'anim_sleep', click: 'wake' }),
    sunshroom: plant('sunshroom.reanim', ['anim_idle'], { sleep: 'anim_sleep', click: 'wake' }),
    fumeshroom: plant('fumeshroom.reanim', ['anim_idle'], { sleep: 'anim_sleep', click: 'wake' }),
    gloomshroom: plant('gloomshroom.reanim', ['anim_idle'], { sleep: 'anim_sleep', click: 'wake' }),
    hypnoshroom: plant('hypnoshroom.reanim', ['anim_idle'], { sleep: 'anim_sleep', click: 'wake' }),
    iceshroom: plant('iceshroom.reanim', ['anim_idle'], { sleep: 'anim_sleep', click: 'wake' }),
    scaredyshroom: plant('scaredyshroom.reanim', ['anim_idle'], { sleep: 'anim_sleep', click: 'wake' }),
    magnetshroom: plant('magnetshroom.reanim', ['anim_idle'], { sleep: 'anim_sleep', click: 'wake' })
  };

  var NOT_IN_PUMPKIN = ['potatomine', 'doomshroom', 'squash', 'jalapeno', 'blover', 'garlic', 'cobcannon', 'spikerock', 'pumpkin',
    'cherrybomb', 'caltrop', 'coffeebean', 'gravebuster'];

  var PUMPKIN_GUESTS = Object.keys(PLANTS).filter(function (k) { return NOT_IN_PUMPKIN.indexOf(k) < 0 && !PLANTS[k].sleep; });

  function defOf(key) { return TYPES[key] || PLANTS[key]; }

  function parseReanim(text) {
    var fps = parseFloat((text.match(/<fps>([^<]*)<\/fps>/) || [])[1]) || 12;
    var tracks = [], trackRe = /<track>([\s\S]*?)<\/track>/g, tm;
    while ((tm = trackRe.exec(text))) {
      var body = tm[1], name = (body.match(/<name>([^<]*)<\/name>/) || [])[1] || '';
      var frames = [], tRe = /<t>([\s\S]*?)<\/t>/g, fm;
      var cur = { x: 0, y: 0, kx: 0, ky: 0, sx: 1, sy: 1, a: 1, f: 0, i: null };
      while ((fm = tRe.exec(body))) {
        var kvRe = /<(\w+)>([^<]*)<\/\1>/g, kv;
        while ((kv = kvRe.exec(fm[1]))) {
          if (kv[1] === 'i') cur.i = kv[2];
          else if (kv[1] in cur) cur[kv[1]] = parseFloat(kv[2]);
        }
        frames.push({ x: cur.x, y: cur.y, kx: cur.kx, ky: cur.ky, sx: cur.sx, sy: cur.sy, a: cur.a, f: cur.f, i: cur.i });
      }
      tracks.push({ key: name.toLowerCase(), frames: frames });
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

  function loadImage(id, dirs) {
    var base = id.replace(/^IMAGE_(REANIM_)?/, '').toLowerCase();
    var names = [base], squeezed = base.replace(/_+/g, '_');
    if (squeezed !== base) names.push(squeezed);
    names = names.concat(names.map(function (n) { return n.charAt(0).toUpperCase() + n.slice(1); }));
    var tries = [];
    dirs.forEach(function (d) { names.forEach(function (n) { tries.push(d + n + '.png'); }); });
    return new Promise(function (resolve) {
      (function attempt(n) {
        if (n >= tries.length) return resolve(null);
        var img = new Image();
        img.onload = function () { resolve(img); };
        img.onerror = function () { attempt(n + 1); };
        img.src = tries[n];
      })(0);
    });
  }

  function sample(tr, time, range) {
    var i0 = Math.max(range.start, Math.min(Math.floor(time), range.end));
    var i1 = Math.min(i0 + 1, range.end), t = time - i0;
    var a = tr.frames[i0], b = tr.frames[i1];
    if (!a || !b) return null;
    function ang(p, q) { return p + ((((q - p + 540) % 360) - 180) * t); }
    return { f: a.f, i: a.i, x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, kx: ang(a.kx, b.kx), ky: ang(a.ky, b.ky),
             sx: a.sx + (b.sx - a.sx) * t, sy: a.sy + (b.sy - a.sy) * t, a: a.a + (b.a - a.a) * t };
  }

  function matrix(s) {
    return [Math.cos(s.kx * DEG) * s.sx, Math.sin(s.kx * DEG) * s.sx,
            -Math.sin(s.ky * DEG) * s.sy, Math.cos(s.ky * DEG) * s.sy, s.x, s.y];
  }

  function mul(p, c) {
    return [p[0] * c[0] + p[2] * c[1], p[1] * c[0] + p[3] * c[1], p[0] * c[2] + p[2] * c[3], p[1] * c[2] + p[3] * c[3],
            p[0] * c[4] + p[2] * c[5] + p[4], p[1] * c[4] + p[3] * c[5] + p[5]];
  }

  function poseLayer(L, time, dx, dy, pre) {
    var out = [], ox = (L.dx || 0) + (dx || 0), oy = (L.dy || 0) + (dy || 0);
    L.parts.forEach(function (tr) {
      var s = sample(tr, time, L.range), img = s && s.f >= 0 && s.i && L.images[s.i];
      if (img) {
        s.x += ox; s.y += oy;
        out.push({ img: img, s: s, m: pre ? mul(pre, matrix(s)) : matrix(s) });
      }
    });
    return out;
  }

  function blendItems(Ls, Li, ts, ti, k) {
    var tracks = Ls.parts.slice();
    Li.parts.forEach(function (tr) { if (tracks.indexOf(tr) < 0) tracks.push(tr); });
    function ang(p, q) { return p + ((((q - p + 540) % 360) - 180) * k); }
    var out = [];
    tracks.forEach(function (tr) {
      var a = Ls.parts.indexOf(tr) >= 0 ? sample(tr, ts, Ls.range) : null, b = Li.parts.indexOf(tr) >= 0 ? sample(tr, ti, Li.range) : null;
      var ia = a && a.f >= 0 && a.i && Ls.images[a.i], ib = b && b.f >= 0 && b.i && Li.images[b.i], s, img;
      if (ia && ib) {
        s = { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, kx: ang(a.kx, b.kx), ky: ang(a.ky, b.ky),
              sx: a.sx + (b.sx - a.sx) * k, sy: a.sy + (b.sy - a.sy) * k, a: a.a + (b.a - a.a) * k };
        img = k < 0.5 ? ia : ib;
      } else if (ia) { s = { x: a.x, y: a.y, kx: a.kx, ky: a.ky, sx: a.sx, sy: a.sy, a: a.a * (1 - k) }; img = ia; }
      else if (ib) { s = { x: b.x, y: b.y, kx: b.kx, ky: b.ky, sx: b.sx, sy: b.sy, a: b.a * k }; img = ib; }
      else return;
      out.push({ img: img, s: s, m: matrix(s) });
    });
    return out;
  }

  function attachPre(L, parentT) {
    var at = L.attach, s = sample(at.track, parentT, at.parent.range);
    return s && s.f >= 0 ? matrix(s) : null;
  }

  function followOff(L, stemT) {
    var f = L.follow;
    if (!f) return { dx: 0, dy: 0 };
    var s = sample(f.track, stemT, f.stem.range), s0 = f.track.frames[f.stem.range.start];
    return s && s0 ? { dx: s.x - s0.x, dy: s.y - s0.y } : { dx: 0, dy: 0 };
  }

  function usedIn(tr, range) {
    for (var n = range.start; n <= range.end; n++) {
      var fr = tr.frames[n];
      if (fr && fr.i && fr.f >= 0) return true;
    }
    return false;
  }

  function layerTime(L, a) {
    if (!(L.range.period > 0)) return L.range.start;
    return L.range.start + (((clock * L.fps * L.rate + a.phase + (L.phaseOff || 0)) % L.range.period + L.range.period) % L.range.period);
  }

  function boxOf(layers, actions) {
    function box() { return { minX: 1e9, minY: 1e9, maxX: -1e9, maxY: -1e9 }; }
    function add(b, items) {
      items.forEach(function (it) {
        var t = it.m, w = it.img.naturalWidth, h = it.img.naturalHeight;
        [[0, 0], [w, 0], [0, h], [w, h]].forEach(function (p) {
          var X = t[0] * p[0] + t[2] * p[1] + t[4], Y = t[1] * p[0] + t[3] * p[1] + t[5];
          b.minX = Math.min(b.minX, X); b.maxX = Math.max(b.maxX, X); b.minY = Math.min(b.minY, Y); b.maxY = Math.max(b.maxY, Y);
        });
      });
    }
    function fin(b) { return { x: b.minX, y: b.minY, w: b.maxX - b.minX, h: b.maxY - b.minY }; }
    var idle = box(), all = box(), most = 0;
    layers.forEach(function (L) { most = Math.max(most, L.range.period); });
    for (var f = 0; f <= most; f++) {
      layers.forEach(function (L) {
        var t = L.range.start + Math.min(f, Math.max(L.range.period, 0)), off = { dx: 0, dy: 0 };
        if (L.follow) off = followOff(L, L.follow.stem.range.start + Math.min(f, Math.max(L.follow.stem.range.period, 0)));
        var pre = null;
        if (L.attach) { pre = attachPre(L, L.attach.parent.range.start + Math.min(f, Math.max(L.attach.parent.range.period, 0))); if (!pre) return; }
        add(idle, poseLayer(L, t, off.dx, off.dy, pre));
      });
    }
    ['minX', 'minY', 'maxX', 'maxY'].forEach(function (k) { all[k] = idle[k]; });
    var extra = actions || [];
    extra.forEach(function (L) { for (var f = 0; f <= Math.max(L.range.period, 0); f++) add(all, poseLayer(L, L.range.start + f)); });
    var b = fin(all);
    b.idle = fin(idle);
    b.below = Math.max(0, all.maxY - idle.maxY);
    return b;
  }

  var models = {};
  function loadModel(key) {
    if (models[key]) return models[key];
    var def = defOf(key);
    var dirs = def.plant ? [CONFIG.plantDir, CONFIG.zombieDir] : [CONFIG.zombieDir];
    var dir = def.plant ? CONFIG.plantDir : CONFIG.zombieDir;
    models[key] = fetch(dir + def.reanim).then(function (r) {
      if (!r.ok) throw new Error(def.reanim + ' ' + r.status);
      return r.text();
    }).then(function (text) {
      var data = parseReanim(text), hidden = {}, byKey = {}, ids = {};
      def.hide.forEach(function (n) { hidden[n] = true; });
      data.tracks.forEach(function (tr) { if (!byKey[tr.key]) byKey[tr.key] = tr; });
      function rangeOf(name) {
        var r = byKey[name] && findRange(byKey[name]);
        if (!r) throw new Error(def.reanim + ': no ' + name);
        return r;
      }
      function partsFor(range, taken) {
        var parts = [];
        data.tracks.forEach(function (tr) {
          if (hidden[tr.key] || (taken && taken.indexOf(tr) >= 0) || !usedIn(tr, range)) return;
          for (var n = range.start; n <= range.end; n++) { var fr = tr.frames[n]; if (fr && fr.i && fr.f >= 0) ids[fr.i] = true; }
          parts.push(tr);
          if (taken) taken.push(tr);
        });
        return parts;
      }
      var images = {}, taken = [], fps = data.fps;
      var playNames = Array.isArray(def.play) ? def.play : [def.play];

      var layers = playNames.map(function (name) {
        var range = rangeOf(name);
        return { range: range, parts: partsFor(range, taken), images: images, fps: fps, rate: def.rate };
      });

      layers.slice(1).forEach(function (L, n) {
        var an = def.anchors ? def.anchors[playNames[n + 1]] : def.anchor;
        if (an && byKey[an]) L.follow = { track: byKey[an], stem: layers[0] };
      });
      var actions = {};
      Object.keys(def.actions || {}).forEach(function (k) {
        var range = rangeOf(def.actions[k]);
        actions[k] = { range: range, parts: partsFor(range, null), images: images, fps: fps, rate: 1 };
      });

      var sleepLayers = null;
      if (def.sleep) {
        var sr = rangeOf(def.sleep);
        sleepLayers = [{ range: sr, parts: partsFor(sr, null), images: images, fps: fps, rate: def.rate }];
      }

      var attachP = def.attach ? fetch(dir + def.attach.reanim).then(function (r) {
        if (!r.ok) throw new Error(def.attach.reanim + ' ' + r.status);
        return r.text();
      }).then(parseReanim) : Promise.resolve(null);
      return attachP.then(function (child) {
        if (child) {
          var first = child.tracks[0], cr = { start: 0, end: first.frames.length - 1, period: first.frames.length - 1 };
          var cparts = child.tracks.filter(function (tr) {
            return tr.frames.some(function (fr) { return fr.i && fr.f >= 0; });
          });
          cparts.forEach(function (tr) { tr.frames.forEach(function (fr) { if (fr.i) ids[fr.i] = true; }); });
          layers.push({ range: cr, parts: cparts, images: images, fps: child.fps, rate: 1,
                        attach: { track: byKey[def.attach.track], parent: layers[0] } });
        }
        var names = Object.keys(ids);
        return Promise.all(names.map(function (id) { return loadImage((def.swap && def.swap[id]) || id, dirs); })).then(function (imgs) {
          var found = 0;
          names.forEach(function (id, n) { images[id] = imgs[n]; if (imgs[n]) found++; });
          if (!found) throw new Error(def.reanim + ': none of its ' + names.length + ' images were found in ' + dirs[0] +
            ' (first one tried: ' + dirs[0] + names[0].replace(/^IMAGE_(REANIM_)?/, '').toLowerCase() + '.png)');
          var lost = names.filter(function (id) { return !images[id]; });
          if (lost.length && window.console) console.warn('[idle zombies] ' + def.reanim + ': missing images, those parts are skipped: ' + lost.join(', '));

          var extra = Object.keys(actions).map(function (k) { return actions[k]; }).concat(sleepLayers || []);
          var box = boxOf(layers, extra);
          if (def.minBelow > box.below) { box.h += def.minBelow - box.below; box.below = def.minBelow; }
          return { key: key, def: def, fps: fps, layers: layers, sleepLayers: sleepLayers, actions: actions, box: box, idleBox: box.idle };
        });
      });
    });
    models[key].catch(function () { delete models[key]; });
    return models[key];
  }

  function wrapPumpkin(pm, guest) {
    var L = pm.layers[0];
    var back = L.parts.filter(function (t) { return /back/.test(t.key); });
    var front = L.parts.filter(function (t) { return !/back/.test(t.key); });
    function half(parts) { return { range: L.range, parts: parts, images: L.images, fps: L.fps, rate: L.rate }; }
    var off = Math.random() * 20;
    var inner = guest.layers.map(function (g) {
      return { range: g.range, parts: g.parts, images: g.images, fps: g.fps, rate: g.rate, phaseOff: off, dy: CONFIG.pumpkinLift };
    });
    inner.forEach(function (c, n) { if (guest.layers[n].follow) c.follow = { track: guest.layers[n].follow.track, stem: inner[0] }; });
    var layers = [half(back)].concat(inner, [half(front)]);
    var box = boxOf(layers);
    return { key: pm.key, def: pm.def, fps: pm.fps, layers: layers, actions: {}, box: box, idleBox: box.idle };
  }

  var layer = null, actors = [], observer = null, clock = 0, rafId = 0, last = 0;
  var BEAN_IDLE = 0.7;
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function unitFor() {
    var h = Math.min(CONFIG.height, Math.max(80, window.innerHeight * 0.22));
    return h / CONFIG.refHeight;
  }

  function makeActor(m, section, frac, dx, flip) {
    var unit = unitFor();
    var c = document.createElement('canvas');
    var w = Math.ceil((m.box.w + 8) * unit), h = Math.ceil(m.box.h * unit) + 2;
    var below = Math.ceil((m.box.below || 0) * unit);
    var gap = Math.ceil(m.idleBox.h * unit) + 2;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = w * dpr; c.height = h * dpr;
    c.style.cssText = 'position:absolute;width:' + w + 'px;height:' + h + 'px;pointer-events:none;';
    c.setAttribute('aria-hidden', 'true');
    layer.appendChild(c);
    var a = { m: m, el: c, ctx: c.getContext('2d', { willReadFrequently: true }), w: w, h: h, gap: gap, below: below, unit: unit, dpr: dpr, section: section,
              frac: frac, dx: dx, flip: flip, visible: true, phase: 0, isPlant: !!m.def.plant, alpha: 1,
              act: null, fade: null, lift: null, crater: false };
    observer.observe(c);
    c._actor = a;
    actors.push(a);
    return a;
  }

  function freeRoom(box) {
    var r = box.getBoundingClientRect(), low = r.top, cs = getComputedStyle(box);
    for (var i = 0; i < box.children.length; i++) {
      var cr = box.children[i].getBoundingClientRect();
      if (cr.height > 0) low = Math.max(low, cr.bottom);
    }
    return r.bottom - (parseFloat(cs.paddingBottom) || 0) - low;
  }

  function place(a) {
    var origin = layer.getBoundingClientRect(), r = a.section.getBoundingClientRect();
    if (a.inside) {
      var fits = freeRoom(a.section) >= a.gap + 8;
      a.el.style.display = fits ? '' : 'none';
      if (!fits) return;
    }
    var docW = document.documentElement.clientWidth;

    var ib = a.m.idleBox, bx = a.m.box, shift = ((ib.x + ib.w / 2) - (bx.x + bx.w / 2)) * a.unit * (a.flip ? 1 : -1);
    var x = r.left - origin.left + r.width * a.frac + a.dx * a.unit - a.w / 2 + shift;
    x = Math.max(0, Math.min(x, docW - a.w));
    if (a.inside) x = Math.max(r.left - origin.left + 2, Math.min(x, r.right - origin.left - a.w - 2));
    a.el.style.left = x + 'px';
    a.el.style.top = (a.inside ? r.bottom - origin.top - 10 - a.h + a.below : r.top - origin.top + 4 - a.h + a.below) + (a.inkShift || 0) + 'px';
  }

  function isSleeping(a) { return !!(a.m.sleepLayers && a.layers === a.m.layers && !a.awake && !isNight()); }

  function frameOf(a) {
    var act = a.act;
    if (act) {
      var el = clock - act.t0, m = a.m;
      if (act.type === 'doom') {
        var E = m.actions.explode, t = E.range.start + el * E.fps * CONFIG.doomSpeed;
        if (t >= E.range.start + E.range.period * 0.55) {
          doomBlast(a);
          a.crater = true; a.act = null; a.layers = [];
          return [];
        }
        return [{ L: E, t: t }];
      }
      if (act.type === 'wake') {
        var w = clock - act.t0 - act.delay, WAKE = 0.7;
        if (w >= WAKE) { a.awake = true; a.act = null; }
        else if (w >= 0) {
          if (!act.sounded) { act.sounded = true; playSfx(CONFIG.wakeSound); }
          var Ls = m.sleepLayers[0], Li = m.layers[0], kk = w / WAKE;
          return [{ items: blendItems(Ls, Li, layerTime(Ls, a), layerTime(Li, a), kk * kk * (3 - 2 * kk)) }];
        }
      }
      if (act.type === 'bean') {
        var I = m.layers[0], T = m.actions.twitch, C = m.actions.crumble, e2 = el;
        if (e2 < BEAN_IDLE) return [{ L: I, t: I.range.start + ((e2 * I.fps) % Math.max(I.range.period, 1)) }];
        e2 -= BEAN_IDLE;
        if (e2 < T.range.period / T.fps) return [{ L: T, t: T.range.start + e2 * T.fps }];
        e2 -= T.range.period / T.fps;
        if (e2 < C.range.period / C.fps) return [{ L: C, t: C.range.start + e2 * C.fps }];
        removeActor(a);
        return [];
      }
      if (act.type === 'blover') {
        var B = m.actions.blow, Lp = m.actions.loop, blowDur = B.range.period / B.fps, loopDur = 1.4, fadeDur = 0.5;
        if (el < blowDur) return [{ L: B, t: B.range.start + el * B.fps }];
        if (el < blowDur + loopDur) return [{ L: Lp, t: Lp.range.start + (((el - blowDur) * Lp.fps) % Lp.range.period) }];
        a.alpha = Math.max(0, 1 - (el - blowDur - loopDur) / fadeDur);
        if (a.alpha <= 0) { removeActor(a); return []; }
        return [{ L: Lp, t: Lp.range.start + (((el - blowDur) * Lp.fps) % Lp.range.period) }];
      }
    }
    var layers = isSleeping(a) ? a.m.sleepLayers : a.layers;
    var out = [];
    layers.forEach(function (L) {
      var off = L.follow ? followOff(L, layerTime(L.follow.stem, a)) : { dx: 0, dy: 0 };
      var pre = null;
      if (L.attach) { pre = attachPre(L, layerTime(L.attach.parent, a)); if (!pre) return; }
      out.push({ L: L, t: layerTime(L, a), dx: off.dx, dy: off.dy, pre: pre });
    });
    return out;
  }

  function draw(a) {
    var m = a.m, k = a.dpr * a.unit, ctx = a.ctx;

    var ox = 4 / a.unit - m.box.x, oy = -m.box.y;
    var frame = frameOf(a);
    if (!a.el.parentNode) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, a.el.width, a.el.height);

    var base = a.flip ? [-k, 0, 0, k, a.el.width, 0] : [k, 0, 0, k, 0, 0];
    base = mul(base, [1, 0, 0, 1, ox, oy]);
    if (a.crater) drawCrater(a, ctx);
    frame.forEach(function (fr) {
      (fr.items || poseLayer(fr.L, fr.t, fr.dx, fr.dy, fr.pre)).forEach(function (it) {
        var q = mul(base, it.m);
        ctx.setTransform(q[0], q[1], q[2], q[3], q[4], q[5]);
        ctx.globalAlpha = it.s.a * a.alpha;
        ctx.drawImage(it.img, 0, 0);
      });
    });
    ctx.globalAlpha = 1;
  }

  var CRATER = null, craterLoading = null;
  function loadCraters() {
    if (craterLoading) return craterLoading;
    craterLoading = Promise.all(['crater', 'crater_fading'].map(function (n) { return loadImage(n, [CONFIG.particleDir]); })).then(function (r) {
      CRATER = r[0] ? { full: r[0], fading: r[1] || r[0] } : null;
      return CRATER;
    });
    return craterLoading;
  }
  function isNight() {
    return document.documentElement.classList.contains('night');
  }

  function drawCrater(a, ctx) {
    var k = a.dpr * a.unit, age = (Date.now() - a.craterAt) / 1000;
    var fadeAt = CONFIG.craterFadeAfter, goneAt = CONFIG.craterGoneAfter;
    var cx = a.flip ? a.el.width - a.craterX * a.dpr : a.craterX * a.dpr, cy = a.el.height - a.below * a.dpr;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (!CRATER) {
      ctx.fillStyle = 'rgba(30,20,10,0.7)';
      ctx.beginPath(); ctx.ellipse(cx, cy, 40 * k, 14 * k, 0, 0, Math.PI * 2); ctx.fill();
      return;
    }
    var half = CRATER.full.naturalWidth / 2, h = CRATER.full.naturalHeight, sx = isNight() ? half : 0;
    var swap = reduced ? (age >= fadeAt ? 1 : 0) : Math.max(0, Math.min(1, (age - fadeAt) / 2));
    var out = reduced ? 1 : Math.max(0, Math.min(1, (goneAt - age) / 3));
    function put(img, alpha) {
      if (alpha <= 0) return;
      ctx.globalAlpha = alpha * out;
      ctx.drawImage(img, sx, 0, half, h, cx - half * k / 2, cy - h * k / 2, half * k, h * k);
    }
    put(CRATER.full, 1 - swap);
    put(CRATER.fading, swap);
    ctx.globalAlpha = 1;
  }

  function removeActor(a) {
    var i = actors.indexOf(a);
    if (i >= 0) actors.splice(i, 1);
    if (observer) observer.unobserve(a.el);
    if (a.el.parentNode) a.el.parentNode.removeChild(a.el);
    if (hover === a) setHot(false);
  }

  function loop(now) {
    var dt = Math.min((now - last) / 1000, 0.1);
    last = now; clock += dt;
    actors.slice().forEach(function (a) {
      if (a.lift !== null && a.lift !== undefined) {
        var p = Math.max(0, (clock - a.lift) / 1.2);
        a.alpha = Math.max(0, 1 - p * p);
        a.el.style.transform = 'translateX(' + (p * 260) + 'px)';
        if (p >= 1) { removeActor(a); return; }
      }
      if (a.fade) {
        a.alpha = Math.max(0, 1 - (clock - a.fade) / 0.45);
        if (a.alpha <= 0) { removeActor(a); return; }
      }
      if (a.visible || a.act || a.fade || a.lift !== null) draw(a);
    });
    fxs.slice().forEach(updateFx);
    rafId = (actors.length || fxs.length) ? requestAnimationFrame(loop) : 0;
  }
  function ensureLoop() { if (!rafId && (actors.length || fxs.length)) { last = performance.now(); rafId = requestAnimationFrame(loop); } }

  var hover = null, hot = false;
  var style = document.createElement('style');
  style.textContent = 'html.pvz-hot, html.pvz-hot * { cursor: pointer !important; }';
  document.head.appendChild(style);
  function setHot(on) { if (on !== hot) { hot = on; document.documentElement.classList.toggle('pvz-hot', on); } if (!on) hover = null; }

  function plantAt(x, y) {
    for (var n = actors.length - 1; n >= 0; n--) {
      var a = actors[n];
      if (!a.isPlant || !a.m.def.click || a.act || a.fade || a.crater || !a.el.parentNode) continue;
      if (a.m.def.click === 'wake' && !isSleeping(a)) continue;
      var r = a.el.getBoundingClientRect();
      if (x < r.left || x > r.right || y < r.top || y > r.bottom) continue;
      try {
        var px = Math.floor((x - r.left) * a.dpr), py = Math.floor((y - r.top) * a.dpr);
        if (a.ctx.getImageData(px, py, 1, 1).data[3] > 24) return a;
      } catch (e) { return a; }
    }
    return null;
  }

  document.addEventListener('mousemove', function (e) {
    if (!actors.length) return;
    var a = plantAt(e.clientX, e.clientY);
    hover = a; setHot(!!a);
  }, { passive: true });

  document.addEventListener('click', function (e) {
    var a = plantAt(e.clientX, e.clientY);
    if (!a) return;
    e.preventDefault(); e.stopPropagation();
    setHot(false);
    var type = isSleeping(a) ? 'wake' : a.m.def.click;
    if (reduced) {
      if (type === 'doom') { doomBlast(a); a.crater = true; a.layers = []; draw(a); }
      else if (type === 'wake') { playSfx(CONFIG.coffeeSound); playSfx(CONFIG.wakeSound); a.awake = true; draw(a); }
      else { blowBalloons(); removeActor(a); }
      return;
    }
    if (type === 'wake') { wakeMushroom(a); return; }
    a.act = { type: type, t0: clock };
    if (type === 'blover') blowBalloons();
    ensureLoop();
  }, true);

  function wakeMushroom(a) {
    a.act = { type: 'waiting' };
    [CONFIG.coffeeSound, CONFIG.wakeSound].forEach(function (u) { if (u && !sfxCache[u]) { try { sfxCache[u] = new Audio(u); sfxCache[u].preload = 'auto'; } catch (e) {} } });
    loadModel('coffeebean').then(function (bm) {
      var T = bm.actions.twitch, C = bm.actions.crumble;
      var beanLen = BEAN_IDLE + T.range.period / T.fps + C.range.period / C.fps;
      var b = makeActor(bm, a.section, a.frac, a.dx, a.flip);
      b.layers = bm.layers; b.act = { type: 'bean', t0: clock }; b.phase = 0; b.inside = a.inside;
      playSfx(CONFIG.coffeeSound);
      draw(b);
      try {
        var bc = b.ctx, bw = b.el.width, bh = b.el.height, bd = bc.getImageData(0, 0, bw, bh).data, last = -1;
        for (var yy = bh - 1; yy >= 0 && last < 0; yy--) for (var xx = 0; xx < bw; xx++) if (bd[(yy * bw + xx) * 4 + 3] > 40) { last = yy; break; }
        if (last >= 0) b.inkShift = (bh - 1 - last) / b.dpr - 3;
      } catch (e) {}
      b.inkShift = (b.inkShift || 0) - (a.m.idleBox.h * a.unit * 0.88);
      place(b);
      a.act = { type: 'wake', t0: clock, delay: beanLen - C.range.period / C.fps * 0.7 };
      ensureLoop();
    }, function () { a.act = { type: 'wake', t0: clock, delay: 0 }; ensureLoop(); });
  }

  function blowBalloons() {
    actors.filter(function (z) { return !z.isPlant && z.m.key === 'balloon' && z.lift === null; }).forEach(function (z) {
      if (reduced) removeActor(z); else z.lift = clock + 0.3;
    });
  }

  var DOOM = null, doomLoading = null, doomAudio = null, fxs = [];

  function rnd(a, b) { return a + Math.random() * (b - a); }

  function parseCurve(txt) {
    if (txt === null || txt === undefined || !String(txt).trim()) return null;
    txt = String(txt).trim();
    var m = txt.match(/^\[\s*(\S+)\s+(\S+)\s*\]$/);
    if (m) return { r: [parseFloat(m[1]), parseFloat(m[2])] };
    var parts = txt.split(/\s+/), first = parts[0].split(',');
    var a = parseFloat(first[0]);
    return { a: a, hold: first[1] ? parseFloat(first[1]) / 100 : 0, b: parts.length > 1 ? parseFloat(parts[1]) : a };
  }
  function settle(c) {
    if (!c) return null;
    if (!c.r) return c;
    var v = rnd(c.r[0], c.r[1]);
    return { a: v, hold: 0, b: v };
  }
  function at(c, p, dflt) {
    if (!c) return dflt;
    if (p <= c.hold) return c.a;
    return c.a + (c.b - c.a) * Math.min(1, (p - c.hold) / (1 - c.hold || 1));
  }

  function parseEmitter(node) {
    function t(tag) { var el = node.getElementsByTagName(tag)[0]; return el && el.parentNode === node ? el.textContent : null; }
    function num(tag, d) { var v = t(tag); return v === null ? d : parseFloat(v); }
    var e = { name: t('Name'), image: t('Image'), fullscreen: t('FullScreen') === '1',
      count: num('SpawnMaxLaunched', num('SpawnMinActive', 1)), dur: num('ParticleDuration', 100) / 100,
      alpha: parseCurve(t('ParticleAlpha')), scale: parseCurve(t('ParticleScale')), stretch: parseCurve(t('ParticleStretch')),
      bright: parseCurve(t('ParticleBrightness')), frames: num('ImageFrames', 1), animRate: num('AnimationRate', 0),
      offX: num('EmitterOffsetX', 0), offY: num('EmitterOffsetY', 0), type: t('EmitterType'),
      boxX: parseCurve(t('EmitterBoxX')), boxY: parseCurve(t('EmitterBoxY')), radius: parseCurve(t('EmitterRadius')),
      red: parseCurve(t('ParticleRed')), green: parseCurve(t('ParticleGreen')), blue: parseCurve(t('ParticleBlue')),
      spin: parseCurve(t('ParticleSpinSpeed')), randSpin: t('RandomLaunchSpin') === '1',
      posX: null, posY: null, shakeX: null, shakeY: null, sysX: 0, sysY: 0 };
    [].slice.call(node.children).forEach(function (c) {
      if (c.tagName !== 'Field' && c.tagName !== 'SystemField') return;
      function sub(tag) { var el = c.getElementsByTagName(tag)[0]; return el ? el.textContent : null; }
      var type = sub('FieldType');
      if (type === 'Position') { e.posX = parseCurve(sub('X')); e.posY = parseCurve(sub('Y')); }
      else if (type === 'Shake') { e.shakeX = parseCurve(sub('X')); e.shakeY = parseCurve(sub('Y')); }
      else if (type === 'SystemPosition') { e.sysX = at(parseCurve(sub('X')), 0, 0); e.sysY = at(parseCurve(sub('Y')), 0, 0); }
    });
    return e;
  }

  function loadDoomFx() {
    if (!CONFIG.doomParticles) return Promise.resolve(null);
    if (doomLoading) return doomLoading;
    doomLoading = fetch(CONFIG.doomParticles).then(function (r) {
      if (!r.ok) throw new Error(CONFIG.doomParticles + ' ' + r.status);
      return r.text();
    }).then(function (text) {
      var doc = new DOMParser().parseFromString('<root>' + text + '</root>', 'text/xml');
      var emitters = [].slice.call(doc.getElementsByTagName('Emitter')).map(parseEmitter);
      var ids = [];
      emitters.forEach(function (e) { if (!e.fullscreen && e.image && ids.indexOf(e.image) < 0) ids.push(e.image); });
      return Promise.all(ids.map(function (id) { return loadImage(id, [CONFIG.particleDir]); })).then(function (imgs) {
        var images = {};
        ids.forEach(function (id, n) { images[id] = imgs[n]; });
        var flash = emitters.filter(function (e) { return e.fullscreen; })[0] || null;
        DOOM = { emitters: emitters.filter(function (e) { return !e.fullscreen; }), flash: flash, images: images };
        return DOOM;
      });
    }).catch(function (e) {
      if (window.console) console.warn('[idle plants] doom explosion particles not loaded, using a plain flash:', e.message);
      return null;
    });
    return doomLoading;
  }

  var tinted = {};
  function brightImage(img, id, b) {
    var q = Math.round(b * 20) / 20;
    if (q >= 1) return img;
    var key = id + '@' + q;
    if (!tinted[key]) {
      var c = document.createElement('canvas');
      c.width = img.naturalWidth; c.height = img.naturalHeight;
      var x = c.getContext('2d');
      x.drawImage(img, 0, 0);
      x.globalCompositeOperation = 'source-atop';
      x.fillStyle = 'rgba(0,0,0,' + (1 - q) + ')';
      x.fillRect(0, 0, c.width, c.height);
      tinted[key] = c;
    }
    return tinted[key];
  }

  function startBlastFx(a) {
    var W = 460, H = 540, OX = 230, OY = 470;
    var k = a.unit, dpr = a.dpr;
    var c = document.createElement('canvas');
    c.width = Math.ceil(W * k * dpr); c.height = Math.ceil(H * k * dpr);
    c.style.cssText = 'position:absolute;pointer-events:none;width:' + (c.width / dpr) + 'px;height:' + (c.height / dpr) + 'px;';
    c.setAttribute('aria-hidden', 'true');

    var r = a.el.getBoundingClientRect(), origin = layer.getBoundingClientRect(), ib = a.m.idleBox, bx = a.m.box;
    var local = 4 + ((ib.x + ib.w / 2) - bx.x) * k;
    var cx = r.left - origin.left + (a.flip ? a.w - local : local);
    var cy = r.bottom - origin.top - a.below - 40 * k;
    c.style.left = (cx - OX * k) + 'px';
    c.style.top = (cy - OY * k) + 'px';
    layer.appendChild(c);

    var parts = [];
    DOOM.emitters.forEach(function (e) {
      for (var n = 0; n < e.count; n++) {
        var ex = e.offX + e.sysX, ey = e.offY + e.sysY;
        if (e.type === 'Box') {
          var bxr = e.boxX && (e.boxX.r || [e.boxX.a, e.boxX.b]), byr = e.boxY && (e.boxY.r || [e.boxY.a, e.boxY.b]);
          if (bxr) ex += rnd(bxr[0], bxr[1]);
          if (byr) ey += rnd(byr[0], byr[1]);
        } else if (e.type === 'Circle' && e.radius) {
          var rr = e.radius.r || [e.radius.a, e.radius.b], ang = Math.random() * Math.PI * 2, rad = rnd(rr[0], rr[1]);
          ex += Math.cos(ang) * rad; ey += Math.sin(ang) * rad;
        }
        var sp = e.spin && (e.spin.r || [e.spin.a, e.spin.b]);
        parts.push({ e: e, ex: ex, ey: ey, scale: settle(e.scale), stretch: settle(e.stretch),
                     bright: at(settle(e.bright), 0, 1), spin: sp ? rnd(sp[0], sp[1]) : 0,
                     angle: e.randSpin ? Math.random() * 360 : 0 });
      }
    });

    var flash = null;
    if (DOOM.flash) {
      flash = document.createElement('div');
      flash.setAttribute('aria-hidden', 'true');
      flash.style.cssText = 'position:fixed;inset:0;z-index:2147483000;pointer-events:none;';
      document.body.appendChild(flash);
    }
    var fx = { t0: clock, canvas: c, ctx: c.getContext('2d'), parts: parts, k: k * dpr, ox: OX, oy: OY, flash: flash,
      end: Math.max.apply(null, DOOM.emitters.map(function (e) { return e.dur; }).concat([DOOM.flash ? DOOM.flash.dur : 0])),
      remove: function () {
        if (c.parentNode) c.parentNode.removeChild(c);
        if (flash && flash.parentNode) flash.parentNode.removeChild(flash);
        var i = fxs.indexOf(fx); if (i >= 0) fxs.splice(i, 1);
      } };
    fxs.push(fx);
    ensureLoop();
  }

  function updateFx(fx) {
    var age = clock - fx.t0;
    if (age > fx.end) { fx.remove(); return; }
    var ctx = fx.ctx;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, fx.canvas.width, fx.canvas.height);
    fx.parts.forEach(function (p) {
      var e = p.e, life = age / e.dur;
      if (life >= 1) return;
      var img = DOOM.images[e.image];
      if (!img) return;
      var x = p.ex + at(e.posX, life, 0) + (e.shakeX ? (Math.random() * 2 - 1) * at(e.shakeX, life, 0) : 0);
      var y = p.ey + at(e.posY, life, 0) + (e.shakeY ? (Math.random() * 2 - 1) * at(e.shakeY, life, 0) : 0);
      var sc = at(p.scale, life, 1), sx = sc * at(p.stretch, life, 1);
      var fw = img.naturalWidth / e.frames, frame = e.frames > 1 && e.animRate ? Math.floor(age * e.animRate) % e.frames : 0;
      var src = brightImage(img, e.image, p.bright);
      ctx.setTransform(fx.k, 0, 0, fx.k, (fx.ox + x) * fx.k, (fx.oy + y) * fx.k);
      ctx.rotate((p.angle + p.spin * age) * DEG);
      ctx.scale(sx, sc);
      ctx.globalAlpha = Math.max(0, Math.min(1, at(e.alpha, life, 1)));
      ctx.drawImage(src, fw * frame, 0, fw, img.naturalHeight, -fw / 2, -img.naturalHeight / 2, fw, img.naturalHeight);
    });
    ctx.globalAlpha = 1;
    if (fx.flash) {
      var fe = DOOM.flash, fl = Math.min(1, age / fe.dur);
      var R = at(fe.red, fl, 1), G = at(fe.green, fl, 1), B = at(fe.blue, fl, 1);
      fx.flash.style.background = 'rgb(' + Math.round(R * 255) + ',' + Math.round(G * 255) + ',' + Math.round(B * 255) + ')';
      fx.flash.style.opacity = String(Math.max(0, Math.min(1, at(fe.alpha, fl, 1))));
    }
  }

  var sfxCache = {};
  function playSfx(src) {
    if (!src) return;
    try {
      var base = sfxCache[src] || (sfxCache[src] = new Audio(src));
      var au = base.cloneNode(); au.volume = CONFIG.wakeVolume;
      var pr = au.play();
      if (pr && pr.catch) pr.catch(function () {});
    } catch (e) {   }
  }

  function playDoomSound() {
    if (!CONFIG.doomSound) return;
    try {
      if (!doomAudio) { doomAudio = new Audio(CONFIG.doomSound); doomAudio.volume = CONFIG.doomVolume; }
      doomAudio.currentTime = 0;
      var pr = doomAudio.play();
      if (pr && pr.catch) pr.catch(function () {});
    } catch (e) {   }
  }

  function doomBlast(a) {
    if (a) {
      a.craterAt = Date.now();
      var ib = a.m.idleBox, bx = a.m.box;
      a.craterX = 4 + ((ib.x + ib.w / 2) - bx.x) * a.unit;
      setTimeout(function () { if (a.el.parentNode && !rafId) draw(a); }, CONFIG.craterFadeAfter * 1000 + 50);
      setTimeout(function () { removeActor(a); }, CONFIG.craterGoneAfter * 1000);
    }
    var zs = actors.filter(function (z) { return !z.isPlant; });
    playDoomSound();
    if (reduced) { zs.forEach(removeActor); return; }
    zs.forEach(function (z) { z.fade = clock; });
    if (DOOM && a && layer) { startBlastFx(a); return; }

    var f = document.createElement('div');
    f.setAttribute('aria-hidden', 'true');
    f.style.cssText = 'position:fixed;inset:0;z-index:2147483000;pointer-events:none;opacity:0.95;' +
      'background:radial-gradient(circle at 50% 60%,#fff 0%,#ffe9a8 35%,#ff9d3c 75%,#7a2d00 100%);transition:opacity 900ms ease-out;';
    document.body.appendChild(f);
    requestAnimationFrame(function () { requestAnimationFrame(function () { f.style.opacity = '0'; }); });
    setTimeout(function () { if (f.parentNode) f.parentNode.removeChild(f); }, 1100);
    ensureLoop();
  }

  var touched = [];
  function openGaps() {
    var need = [];
    actors.forEach(function (a) { if (a.inside) return; var i = need.indexOf(a.section); if (i < 0) { need.push(a.section); need.push(0); i = need.length - 2; } need[i + 1] = Math.max(need[i + 1], a.gap); });
    for (var n = 0; n < need.length; n += 2) {
      var el = need[n];
      if (el._pvzBase === undefined) {
        el._pvzInline = el.style.marginTop;
        el.style.marginTop = el._pvzInline;
        el._pvzBase = parseFloat(getComputedStyle(el).marginTop) || 0;
        touched.push(el);
      }
      el._pvzGap = Math.max(el._pvzGap || 0, need[n + 1]);
      el.style.marginTop = (el._pvzBase + el._pvzGap + 6) + 'px';
    }
  }

  function relayout() { openGaps(); actors.forEach(place); }

  function clear() {
    cancelAnimationFrame(rafId); rafId = 0;
    if (observer) observer.disconnect();
    if (layer) layer.remove();
    fxs.forEach(function (f) { f.remove(); }); fxs = [];
    layer = null; actors = []; setHot(false);
    touched.forEach(function (el) { el.style.marginTop = el._pvzInline; el._pvzBase = undefined; el._pvzInline = undefined; el._pvzGap = 0; });
    touched = [];
  }

  function pickKeys() {
    return Object.keys(TYPES).filter(function (k) { return !TYPES[k].summoned; });
  }

  function shuffled(list) { return list.slice().sort(function () { return Math.random() - 0.5; }); }

  function roomAt(section, c, w) {
    var r = section.getBoundingClientRect();
    return actors.every(function (o) {
      if (o.section !== section) return true;
      var oc = r.width * o.frac + o.dx * o.unit;
      return Math.abs(oc - c) >= (o.w + w) / 2 + 6;
    });
  }

  function reshuffle() {
    clear();
    var spots = [].slice.call(document.querySelectorAll(CONFIG.sections)).filter(function (el) { return el.offsetWidth > 0; });
    if (!spots.length) {
      if (window.console) console.warn('[idle zombies] no element matches "' + CONFIG.sections + '", so there is nothing to stand on');
      return Promise.resolve();
    }
    spots = shuffled(spots);
    var n = Math.min(spots.length, CONFIG.count[0] + Math.floor(Math.random() * (CONFIG.count[1] - CONFIG.count[0] + 1)));

    var keys = shuffled(pickKeys());
    var jobs = spots.slice(0, Math.min(n, keys.length)).map(function (el, index) {
      var key = keys[index];
      var need = [loadModel(key)];
      if (TYPES[key].backup) need.push(loadModel(TYPES[key].backup));
      return Promise.all(need).then(function (r) { return { el: el, key: key, models: r }; }).catch(function (e) {
        if (window.console) console.warn('[idle zombies]', e.message);
        return null;
      });
    });

    var pKeys = shuffled(Object.keys(PLANTS));
    var pCount = Math.min(pKeys.length, CONFIG.plantCount[0] + Math.floor(Math.random() * (CONFIG.plantCount[1] - CONFIG.plantCount[0] + 1)));
    pKeys = pKeys.slice(0, pCount);
    var spare = PUMPKIN_GUESTS.filter(function (k) { return pKeys.indexOf(k) < 0; });
    var pJobs = pKeys.map(function (key) {
      var need = [loadModel(key)];
      if (PLANTS[key].pumpkin && spare.length && Math.random() < CONFIG.pumpkinChance) need.push(loadModel(spare.splice(Math.floor(Math.random() * spare.length), 1)[0]));
      return Promise.all(need).then(function (r) {
        return { key: key, model: r[1] ? wrapPumpkin(r[0], r[1]) : r[0] };
      }).catch(function (e) {
        if (window.console) console.warn('[idle plants]', e.message);
        return null;
      });
    });

    function afterLoad() {
      return document.readyState === 'complete' ? Promise.resolve() : new Promise(function (ok) { window.addEventListener('load', function () { ok(); }); setTimeout(ok, 4000); });
    }

    function placeInside(usedZ, usedP) {
      var boxes = shuffled([].slice.call(document.querySelectorAll(CONFIG.inside || 'x-none')).filter(function (el) {
        return el.offsetWidth > 0 && freeRoom(el) >= CONFIG.insideMin;
      }));
      if (!boxes.length) return Promise.resolve();
      var zPool = shuffled(pickKeys().filter(function (k) { return usedZ.indexOf(k) < 0; }));
      var pPool = shuffled(Object.keys(PLANTS).filter(function (k) { return usedP.indexOf(k) < 0 && k !== 'blover'; }));
      var want = boxes.length * CONFIG.insidePerBox, keys = [];
      for (var i = 0; i < want + 2; i++) {
        var k = (i % 2 === 0 ? zPool : pPool).shift();
        if (k) keys.push({ key: k, plant: i % 2 === 1 });
      }
      return Promise.all(keys.map(function (e) {
        return loadModel(e.key).then(function (m) { e.model = m; return e; }, function () { return null; });
      })).then(function (list) {
        if (!layer) return;
        list = list.filter(Boolean);
        boxes.forEach(function (box) {
          var room = freeRoom(box), width = box.getBoundingClientRect().width, put = 0;
          for (var n = 0; n < list.length && put < CONFIG.insidePerBox; n++) {
            var e = list[n], m = e.model;
            if (e.used || m.idleBox.h * unitFor() + 10 > room) continue;
            var w = Math.ceil((m.box.w + 8) * unitFor());
            for (var tries = 0; tries < 14; tries++) {
              var frac = 0.1 + Math.random() * 0.8;
              if (!roomAt(box, width * frac, w)) continue;
              var a = makeActor(m, box, frac, 0, Math.random() < CONFIG.flipChance);
              a.inside = true; a.layers = m.layers; a.phase = e.plant ? Math.random() * 20 : Math.random() * 20;
              e.used = true; put++;
              if (e.plant) insidePlants++;
              break;
            }
          }
        });
      });
    }
    var insidePlants = 0;

    return Promise.all([Promise.all(jobs), Promise.all(pJobs)]).then(function (res) {
      var picked = res[0], plants = res[1];
      layer = document.createElement('div');
      layer.setAttribute('aria-hidden', 'true');
      layer.style.cssText = 'position:absolute;left:0;top:0;width:0;height:0;z-index:3;pointer-events:none;';
      document.body.appendChild(layer);
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { e.target._actor.visible = e.isIntersecting; });
      }, { rootMargin: '100px' });
      picked.forEach(function (p) {
        if (!p) return;
        var frac = 0.12 + Math.random() * 0.76, flip = Math.random() < CONFIG.flipChance;
        var phase = Math.random() * 20;
        var lead = makeActor(p.models[0], p.el, frac, 0, flip);
        lead.layers = p.models[0].layers;
        lead.phase = p.key === 'disco' ? 0 : phase;
        if (p.models[1]) {
          [-80, 80].forEach(function (dx) {
            var b = makeActor(p.models[1], p.el, frac, dx, flip);
            b.layers = p.models[1].layers;
            b.phase = 0;
          });
        }
      });
      var placedPlants = 0;
      plants.forEach(function (p) {
        if (!p) return;
        var m = p.model, w = Math.ceil((m.box.w + 8) * unitFor());
        var order = shuffled(spots);
        for (var s = 0; s < order.length; s++) {
          var el = order[s], width = el.getBoundingClientRect().width;
          for (var tries = 0; tries < 14; tries++) {
            var frac = 0.08 + Math.random() * 0.84;
            if (!roomAt(el, width * frac, w)) continue;
            var a = makeActor(m, el, frac, 0, Math.random() < CONFIG.flipChance);
            a.layers = m.layers;
            a.phase = Math.random() * 20;
            placedPlants++;
            return;
          }
        }
      });
      var myLayer = layer;
      finishUp();
      return afterLoad().then(function () {
        if (layer !== myLayer) return;
        return placeInside(picked.map(function (p) { return p && p.key; }), pKeys).then(function () { if (layer === myLayer) finishUp(); });
      });

      function finishUp() {
        if (actors.some(function (x) { return x.isPlant && x.m.def.sleep; })) {
          loadModel('coffeebean').catch(function () {});
          [CONFIG.coffeeSound, CONFIG.wakeSound].forEach(function (u) { if (u && !sfxCache[u]) { try { sfxCache[u] = new Audio(u); sfxCache[u].preload = 'auto'; } catch (e) {} } });
        }
        if (actors.some(function (x) { return x.isPlant && x.m.def.click === 'doom'; })) {
          loadDoomFx();
          loadCraters();
          if (CONFIG.doomSound && !doomAudio) { try { doomAudio = new Audio(CONFIG.doomSound); doomAudio.preload = 'auto'; doomAudio.volume = CONFIG.doomVolume; } catch (e) {} }
        }
        relayout();
        if (window.console) console.info('[idle zombies] placed ' + (actors.length - placedPlants) + ' zombie canvases and ' + placedPlants + ' plants on ' + spots.length + ' sections');
        actors.forEach(draw);
        if (!reduced) ensureLoop();
      }
    });
  }

  var layoutFrame = 0;
  function schedule() {
    if (layoutFrame) cancelAnimationFrame(layoutFrame);
    layoutFrame = requestAnimationFrame(function () {
      layoutFrame = 0;
      relayout();
    });
  }

  document.addEventListener('toggle', function (event) {
    if (event.target && event.target.tagName === 'DETAILS') schedule();
  }, true);
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
  if (window.ResizeObserver) new ResizeObserver(schedule).observe(document.body);

  window.pvzIdle = { reshuffle: reshuffle, clear: clear, config: CONFIG };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', reshuffle);
  else reshuffle();
})();