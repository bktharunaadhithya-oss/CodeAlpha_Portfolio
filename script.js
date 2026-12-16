(function () {
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!window.THREE) return;
    var GH = 'https://github.com/bktharunaadhithya-oss/';
    var renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('scene'), antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    var scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0x0c1220, 0.03);
    var camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);

    var world = new THREE.Group(); scene.add(world);
    var core = new THREE.Mesh(new THREE.IcosahedronGeometry(2.2, 1), new THREE.MeshBasicMaterial({ color: 0x3fe0d0, wireframe: true, transparent: true, opacity: .55 }));
    var inner = new THREE.Mesh(new THREE.IcosahedronGeometry(1.2, 0), new THREE.MeshBasicMaterial({ color: 0xffb454, wireframe: true }));
    world.add(core, inner);
    var n = 1600, pos = new Float32Array(n * 3);
    for (var i = 0; i < n; i++) {
        var r = 14 + Math.random() * 50, t = Math.random() * 6.283, p = Math.acos(2 * Math.random() - 1);
        pos[i * 3] = r * Math.sin(p) * Math.cos(t); pos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t); pos[i * 3 + 2] = r * Math.cos(p);
    }
    var sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    var stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0x9aa7c2, size: .07 })); scene.add(stars);

    /* skill orbs */
    var skills = [
        { n: 'Python', d: 'My main language for scripting and automation.', c: 0x3fe0d0 },
        { n: 'OpenCV', d: 'Computer vision, which I use for image inpainting.', c: 0xffb454 },
        { n: 'Pillow', d: 'Generating and enhancing images in Python.', c: 0x7aa2ff },
        { n: 'Reportlab', d: 'Building formatted PDF reports from code.', c: 0xff7a9c },
        { n: 'matplotlib', d: 'Charts and plots for data and reports.', c: 0xb18cff },
        { n: 'Git Bash', d: 'Version control and the command line.', c: 0x8be28b },
        { n: 'HTML/CSS/JS', d: 'The web stack I use to build pages like this one.', c: 0xffd166 },
        { n: 'My GitHub', d: 'All my code lives here.', c: 0xffffff, url: GH.slice(0, -1) }
    ];
    var orbs = [], orbMeshes = [];
    function label(text) {
        var c = document.createElement('canvas'); c.width = 256; c.height = 64; var x = c.getContext('2d');
        x.font = '500 30px Figtree, system-ui, sans-serif'; x.textAlign = 'center'; x.fillStyle = '#e9eef7'; x.fillText(text, 128, 42);
        var s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })); s.scale.set(2.4, .6, 1); s.position.y = -.75; return s;
    }
    skills.forEach(function (s, i) {
        var g = new THREE.Group();
        var m = new THREE.Mesh(s.url ? new THREE.TorusKnotGeometry(.26, .09, 64, 10) : new THREE.SphereGeometry(.38, 24, 24), new THREE.MeshBasicMaterial({ color: s.c }));
        var halo = new THREE.Mesh(new THREE.SphereGeometry(.6, 16, 16), new THREE.MeshBasicMaterial({ color: s.c, transparent: true, opacity: .15 }));
        m.userData.skill = s; g.add(m, halo, label(s.n));
        g.userData = { a: i / skills.length * 6.283, rad: 4.6 + (i % 2) * 1.1, tilt: (i % 3 - 1) * .5, speed: .25 + i * .02, m: m, halo: halo, h: 0 };
        world.add(g); orbs.push(g); orbMeshes.push(m);
    });

    /* project carousel */
    var projects = [
        { t: 'SnapNest', d: 'An image-search app. Search a topic or tap a Nature, Cities or Animals chip. A responsive grid fits any screen.', g: ['HTML', 'CSS', 'JavaScript'], u: GH + 'SnapNest', c: '#7aa2ff' },
        { t: '100 Days of Python', d: 'A daily coding challenge: one small Python program a day to build the habit.', g: ['Python'], u: GH + '100-Days-pythonchallenge', c: '#3fe0d0' },
        { t: 'Team Collaboration', d: 'A trial run of working with others on GitHub using branches and pull requests.', g: ['HTML', 'Git', 'Pull requests'], u: GH + 'team-collaboration-a', c: '#ffb454' },
        { t: 'Campus Coding Meetup', d: 'A page for a college coding meetup.', g: ['College project'], u: GH + 'mpa3-campus-meetup', c: '#ff7a9c' },
        { t: 'Help Desk Guide', d: 'A guide that explains how a help desk works.', g: ['College project'], u: GH + 'ca3-help-desk-guide', c: '#b18cff' }
    ];
    var N = projects.length, STEP = 6.283 / N, ring = new THREE.Group(), panels = []; scene.add(ring);
    function wrap(x, text, px, py, w, lh, max) {
        var words = text.split(' '), line = '', l = 0;
        for (var i = 0; i < words.length; i++) { var t = line + words[i] + ' '; if (x.measureText(t).width > w && line) { x.fillText(line, px, py + l * lh); line = words[i] + ' '; l++; if (l >= max) return; } else line = t; }
        x.fillText(line, px, py + l * lh);
    }
    function draw(pr, cv) {
        var x = cv.getContext('2d'), w = cv.width, h = cv.height;
        var gr = x.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#1c2b4d'); gr.addColorStop(1, '#0f1730');
        x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = pr.c; x.fillRect(0, 0, w, 12);
        x.strokeStyle = '#2a3757'; x.lineWidth = 4; x.strokeRect(2, 2, w - 4, h - 4);
        x.fillStyle = '#e9eef7'; x.font = '500 46px Unbounded, system-ui, sans-serif'; wrap(x, pr.t, 40, 90, w - 80, 52, 2);
        x.fillStyle = '#9aa7c2'; x.font = '400 27px Figtree, system-ui, sans-serif'; wrap(x, pr.d, 40, 190, w - 80, 38, 5);
        x.font = '500 24px Figtree, system-ui, sans-serif'; var tx = 40;
        pr.g.forEach(function (g) { var tw = x.measureText(g).width + 28; x.strokeStyle = pr.c; x.lineWidth = 2; x.strokeRect(tx, h - 70, tw, 38); x.fillStyle = pr.c; x.fillText(g, tx + 14, h - 43); tx += tw + 12; });
    }
    var canv = [];
    projects.forEach(function (pr, i) {
        var cv = document.createElement('canvas'); cv.width = 640; cv.height = 400; draw(pr, cv); canv.push(cv);
        var tex = new THREE.CanvasTexture(cv); tex.anisotropy = 4;
        var m = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.75), new THREE.MeshBasicMaterial({ map: tex, transparent: true, fog: false }));
        var a = i * STEP; m.position.set(Math.sin(a) * 6.2, 0, Math.cos(a) * 6.2); m.rotation.y = a; m.userData = { i: i, s: 1 };
        ring.add(m); panels.push(m);
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { projects.forEach(function (p, i) { draw(p, canv[i]); panels[i].material.map.needsUpdate = true; }); });

    /* achievements folder */
    var folder = new THREE.Group(), fo = 0, openUntil = 0, pinned = false, hoverF = false, am = 0, amT = 0; scene.add(folder);
    var edgeM = new THREE.LineBasicMaterial({ color: 0x3fe0d0 });
    function box(w, h, d, col, op, x, y, z) {
        var g = new THREE.BoxGeometry(w, h, d), m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op }));
        m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), edgeM)); m.position.set(x, y, z); return m;
    }
    var fback = box(3.4, 2.4, .1, 0xc98a2b, .9, 0, 0, 0), ftab = box(1.2, .32, .1, 0xc98a2b, .9, -1.1, 1.36, 0);
    folder.add(fback, ftab);
    var papers = [];
    [0xe9eef7, 0x9fe8e0, 0xffd9a0].forEach(function (c, i) { var p = box(2.9, 2.0, .03, c, .95, (i - 1) * .12, 0, .08 + i * .05); folder.add(p); papers.push(p); });
    var flapPivot = new THREE.Group(); flapPivot.position.set(0, -1.2, .2);
    var flap = box(3.4, 2.1, .1, 0xffb454, .95, 0, 1.05, 0); flapPivot.add(flap); folder.add(flapPivot);
    var fMeshes = [fback, ftab, flap].concat(papers);
    /* files inside the folder: add img:'certs/name.png' to use your own image */
    var files = [
        { k: 'Badge', t: 'Pull Shark', d: 'GitHub badge earned for getting pull requests merged.', c: '#3fe0d0' },
        { k: 'Project', t: 'SnapNest', d: 'Image-search app with Nature, Cities and Animals chips.', c: '#7aa2ff', u: GH + 'SnapNest' },
        { k: 'Project', t: '100 Days of Python', d: 'A daily Python challenge, one small program a day.', c: '#ffb454', u: GH + '100-Days-pythonchallenge' },
        { k: 'Certificate', t: 'Your certificate title', d: 'Edit me: what it was for and who gave it to you.', c: '#ff7a9c' },
        { k: 'Certificate', t: 'Another certificate', d: 'Edit me: add your real certificate here.', c: '#b18cff' }
    ];
    function thumb(f) {
        var c = document.createElement('canvas'); c.width = 360; c.height = 225; var x = c.getContext('2d');
        var g = x.createLinearGradient(0, 0, 360, 225); g.addColorStop(0, '#1c2b4d'); g.addColorStop(1, '#0f1730'); x.fillStyle = g; x.fillRect(0, 0, 360, 225);
        x.strokeStyle = f.c; x.lineWidth = 4; x.textAlign = 'center';
        if (f.k === 'Badge') { x.beginPath(); x.arc(180, 95, 52, 0, 6.283); x.stroke(); x.fillStyle = f.c; x.font = '700 40px system-ui'; x.fillText('★', 180, 110); }
        else if (f.k === 'Project') { x.strokeRect(80, 45, 200, 110); x.beginPath(); x.moveTo(80, 70); x.lineTo(280, 70); x.stroke(); x.fillStyle = f.c; x.font = '500 28px monospace'; x.fillText('</>', 180, 125); }
        else { x.strokeRect(70, 40, 220, 120); x.strokeRect(80, 50, 200, 100); x.fillStyle = f.c; x.beginPath(); x.arc(180, 125, 12, 0, 6.283); x.fill(); x.fillRect(120, 75, 120, 6); x.fillRect(140, 92, 80, 5); }
        x.fillStyle = '#e9eef7'; x.font = '500 24px system-ui, sans-serif'; x.fillText(f.t, 180, 200); return c.toDataURL();
    }
    var fl = document.getElementById('files');
    files.forEach(function (f) {
        var s = f.img || thumb(f);
        var d = document.createElement('div'); d.className = 'file'; d.tabIndex = 0;
        var row = document.createElement('div'); row.className = 'frow';
        var im = document.createElement('img'); im.src = s; im.alt = ''; var b = document.createElement('b'); b.textContent = f.t; var sm = document.createElement('small'); sm.textContent = f.k; row.append(im, b, sm);
        var body = document.createElement('div'); body.className = 'fbody';
        var im2 = document.createElement('img'); im2.src = s; im2.alt = f.t + ' preview'; var p = document.createElement('p'); p.textContent = f.d; body.append(im2, p);
        if (f.u) { var a = document.createElement('a'); a.href = f.u; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Open on GitHub'; body.appendChild(a); }
        d.append(row, body); fl.appendChild(d);
    });
    fl.addEventListener('pointerenter', function () { openUntil = Infinity; });
    fl.addEventListener('pointerleave', function () { openUntil = performance.now() + 400; });

    /* state */
    var idx = 0, pm = 0, pmT = 0, hoverP = -1, hoverO = null, selected = null;
    var mouse = { x: 0, y: 0 }, drag = false, lx = 0, ly = 0, rotY = 0, rotX = 0, vy = 0, vx = 0, scroll = 0, moved = 0;
    var ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
    var $ = function (id) { return document.getElementById(id) }, modal = { hidden: true };
    function cur() { return ((idx % N) + N) % N; }
    projects.forEach(function (p, i) { var b = document.createElement('button'); b.className = 'btn chip'; b.textContent = p.t; b.onclick = function () { var d = ((i - cur()) % N + N) % N; if (d > N / 2) d -= N; go(d); }; $('chips').appendChild(b); });
    function setName() {
        var p = projects[cur()]; $('pdesc').textContent = p.t + ': ' + p.d; $('pl').href = p.u;
        var g = $('pg'); g.innerHTML = ''; p.g.forEach(function (t) { var i = document.createElement('i'); i.textContent = t; g.appendChild(i); });
        [].forEach.call($('chips').children, function (c, i) { c.classList.toggle('on', i === cur()); });
    } setName();
    function go(d) { idx += d; setName(); }
    function openModal(p) { window.open(p.u, '_blank', 'noopener'); }
    function closeModal() { }
    $('prev').onclick = function () { go(-1) }; $('next').onclick = function () { go(1) };
    addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeModal();
        if (pm > .5 && modal.hidden) { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }
    });
    new IntersectionObserver(function (en) { pmT = en[0].isIntersecting ? 1 : 0; }, { threshold: .5 }).observe($('projects'));
    new IntersectionObserver(function (en) { amT = en[0].isIntersecting ? 1 : 0; if (!amT) { pinned = false; openUntil = 0; } }, { threshold: .5 }).observe($('achievements'));

    function pick(e) { ptr.x = e.clientX / innerWidth * 2 - 1; ptr.y = -(e.clientY / innerHeight) * 2 + 1; ray.setFromCamera(ptr, camera); }
    addEventListener('pointermove', function (e) {
        mouse.x = e.clientX / innerWidth - .5; mouse.y = e.clientY / innerHeight - .5;
        if (drag) { var dx = e.clientX - lx, dy = e.clientY - ly; vy = dx * .005; vx = dy * .005; rotY += vy; rotX += vx; lx = e.clientX; ly = e.clientY; moved += Math.abs(dx) + Math.abs(dy); }
        if (!modal.hidden) return;
        pick(e); hoverP = -1; hoverO = null; hoverF = false;
        if (pm > .7) { var h = ray.intersectObjects(panels); if (h.length) hoverP = h[0].object.userData.i; }
        else if (am > .7) { hoverF = ray.intersectObjects(fMeshes).length > 0; if (hoverF) openUntil = performance.now() + 400; }
        else if (pm < .3 && am < .3) { var o = ray.intersectObjects(orbMeshes); if (o.length) hoverO = o[0].object.parent; }
        document.body.style.cursor = (hoverP >= 0 || hoverO || hoverF) ? 'pointer' : (drag ? 'grabbing' : '');
    });
    addEventListener('pointerdown', function (e) { if (!modal.hidden || e.target.closest('a,button,#skillbox,nav,#files')) return; drag = true; lx = e.clientX; ly = e.clientY; moved = 0; });
    addEventListener('pointerup', function (e) {
        if (drag && moved < 6 && modal.hidden) {
            pick(e);
            if (pm > .7) {
                var h = ray.intersectObjects(panels); if (h.length) {
                    var i = h[0].object.userData.i;
                    if (i === cur()) openModal(projects[i]); else { var d = ((i - cur()) % N + N) % N; if (d > N / 2) d -= N; go(d); }
                }
            }
            else if (am > .7) { if (ray.intersectObjects(fMeshes).length) pinned = !pinned; }
            else if (pm < .3 && am < .3) {
                if (ray.intersectObjects([core]).length) { coreHits++; spawn(e.clientX, e.clientY, 10, 3); if (coreHits >= 5) { coreHits = 0; toast('You found the secret! Thanks for exploring.'); for (var k = 0; k < 8; k++)spawn(innerWidth * Math.random(), innerHeight * Math.random(), 30, 5); } } var o = ray.intersectObjects(orbMeshes); if (o.length) {
                    selected = o[0].object.parent; var s = o[0].object.userData.skill, b = $('skillbox');
                    b.querySelector('strong').textContent = s.n; var sp = b.querySelector('span'); sp.textContent = s.d + ' ';
                    if (s.url) { var a = document.createElement('a'); a.href = s.url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Open GitHub'; sp.appendChild(a); }
                }
            }
        }
        drag = false; document.body.style.cursor = '';
    });
    addEventListener('scroll', function () { var h = document.documentElement.scrollHeight - innerHeight; scroll = h > 0 ? scrollY / h : 0; }, { passive: true });

    var aspect = 1;
    function resize() { var w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); aspect = w / h; camera.aspect = aspect; camera.updateProjectionMatrix(); }
    addEventListener('resize', resize); resize();

    /* extras: cursor trail, bursts, toast, GitHub stats, contact form, loader */
    var fx = document.getElementById('fx'), fc = fx.getContext('2d'), parts = [], coreHits = 0, introStart = 1e9, lastT = 0;
    function fxSize() { fx.width = innerWidth; fx.height = innerHeight; } fxSize(); addEventListener('resize', fxSize);
    function spawn(x, y, n, sp, col) { for (var i = 0; i < n; i++) { var a = Math.random() * 6.283, s = Math.random() * sp; parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 1, c: col || (Math.random() < .5 ? '#3fe0d0' : '#ffb454') }); } }
    if (!reduce) {
        addEventListener('pointermove', function (e) { var n = performance.now(); if (n - lastT > 30) { lastT = n; spawn(e.clientX, e.clientY, 1, .6); } });
        addEventListener('pointerdown', function (e) { spawn(e.clientX, e.clientY, 16, 4); });
    }
    function fxFrame() {
        fc.clearRect(0, 0, fx.width, fx.height);
        for (var i = parts.length - 1; i >= 0; i--) {
            var p = parts[i]; p.x += p.vx; p.y += p.vy; p.vx *= .96; p.vy *= .96; p.l -= .03;
            if (p.l <= 0) { parts.splice(i, 1); continue; } fc.globalAlpha = p.l; fc.fillStyle = p.c; fc.beginPath(); fc.arc(p.x, p.y, 2.5 * p.l + .5, 0, 6.283); fc.fill();
        }
        fc.globalAlpha = 1; requestAnimationFrame(fxFrame);
    } fxFrame();
    var toastEl = document.getElementById('toast'), toastT;
    function toast(m) { toastEl.textContent = m; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 2600); }
    var st = document.getElementById('stats');
    function stat(v, l) { var d = document.createElement('div'), b = document.createElement('b'); b.textContent = v; d.append(b, l); st.appendChild(d); }
    fetch('https://api.github.com/users/bktharunaadhithya-oss').then(function (r) { return r.json(); }).then(function (u) {
        if (u.public_repos === undefined) throw 0; stat(u.public_repos, 'public repos'); stat(u.followers, 'followers'); stat(new Date(u.created_at).getFullYear(), 'on GitHub since');
    }).catch(function () { stat('13', 'public repos'); stat('Pull Shark', 'GitHub badge'); });
    document.getElementById('cf').addEventListener('submit', function (e) {
        e.preventDefault(); var f = e.target;
        var body = 'From: ' + f.n.value + ' (' + f.e.value + ')\n\n' + f.m.value;
        location.href = 'mailto:tharunind14@gmail.com?subject=' + encodeURIComponent('Portfolio message from ' + f.n.value) + '&body=' + encodeURIComponent(body);
        toast('Opening your email app…'); f.reset();
    });
    var bar = document.querySelector('#bar i'), ld = document.getElementById('loader'), prog = 0, loaded = false;
    var li = setInterval(function () { prog = Math.min(prog + Math.random() * 25, 90); bar.style.width = prog + '%'; }, 120);
    function hideLoader() { if (loaded) return; loaded = true; clearInterval(li); bar.style.width = '100%'; introStart = clock.getElapsedTime() + .3; setTimeout(function () { ld.classList.add('done'); }, 300); }
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { setTimeout(hideLoader, reduce ? 0 : 600); });
    setTimeout(hideLoader, 4000);

    var clock = new THREE.Clock();
    function frame() {
        var t = reduce ? 10 : clock.getElapsedTime();
        var intro = reduce ? 1 : 1 - Math.pow(1 - Math.min(Math.max(t - introStart, 0) / 2.6, 1), 3);
        pm += (pmT - pm) * .06; am += (amT - am) * .06;
        if (!drag) { vy *= .94; vx *= .94; rotY += vy; rotX += vx; }
        core.rotation.y = t * .2; core.rotation.x = t * .1; inner.rotation.y = -t * .5; inner.rotation.z = t * .3;
        core.scale.setScalar((1 + Math.sin(t * 1.6) * .03) * intro); inner.scale.setScalar(intro);
        world.scale.setScalar(Math.max(.001, 1 - Math.max(pm * .72, am)));
        world.position.x = (aspect > 1.1 ? 3.2 : 0) * (1 - Math.max(pm, am));
        world.rotation.y = rotY + scroll * 6.283; world.rotation.x = rotX * .5 + scroll * .6;
        stars.rotation.y = t * .01 + scroll * .5;
        orbs.forEach(function (o) {
            var d = o.userData, ang = d.a + t * d.speed;
            o.position.set(Math.cos(ang) * d.rad * intro, Math.sin(ang) * d.tilt * d.rad * .4, Math.sin(ang) * d.rad * intro);
            var on = o === selected, hv = o === hoverO; d.h += ((hv ? 1 : 0) - d.h) * .15;
            d.m.scale.setScalar((on ? 1.35 : 1) + d.h * .35); d.m.rotation.y = t; d.halo.material.opacity = on ? .35 : .15 + d.h * .25 + Math.sin(t * 2 + d.a) * .04;
        });
        /* folder */
        var want = (performance.now() < openUntil || pinned) ? 1 : 0; fo += (want - fo) * .12;
        folder.visible = am > .02; folder.scale.setScalar(Math.max(.001, am) * (aspect > 1.1 ? 1 : .8));
        folder.position.set(aspect > 1.1 ? -2.4 : 0, Math.sin(t * 1.2) * .18, 0);
        folder.rotation.y = Math.sin(t * .5) * .25 + mouse.x * .6; folder.rotation.x = mouse.y * .3 - .1;
        flapPivot.rotation.x = fo * 1.15;
        papers.forEach(function (p, i) { p.position.y = fo * (.35 + i * .18); });
        fl.classList.toggle('show', want > 0 && am > .5);
        /* ring */
        ring.visible = pm > .02;
        var base = Math.min(1, Math.max(.45, aspect / 1.4)); ring.scale.setScalar(base * pm);
        ring.rotation.y += (-idx * STEP - ring.rotation.y) * .09;
        panels.forEach(function (p) {
            var front = p.userData.i === cur() ? 1.08 : 1, hv = p.userData.i === hoverP ? 1.1 : 1, s = front * hv;
            p.userData.s += (s - p.userData.s) * .15; p.scale.setScalar(p.userData.s);
            var dz = Math.abs(((p.userData.i - idx) % N + N) % N); p.material.opacity = p.userData.i === cur() ? 1 : .7;
        });
        camera.position.x += ((mouse.x * 2) - camera.position.x) * .05;
        camera.position.y += ((-mouse.y * 2) - camera.position.y) * .05;
        camera.position.z = 12 + (1 - intro) * 22 - Math.sin(scroll * 3.1416) * 2.5 * (1 - pm);
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera); requestAnimationFrame(frame);
    }
    frame();
})();
