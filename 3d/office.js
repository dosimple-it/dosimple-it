// முகப்பில் இருக்கிற 3D ஆபீஸ் காட்சி. இங்கே எதுவும் மாத்த வேண்டாம்.
(function () {
  'use strict';
  var root = document.getElementById('cine');
  if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var $ = function (s) { return root.querySelector(s); }, all = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var shot = $('.shot'), view = $('.view'), img = $('.view img'), lap = $('.lap'), low = $('.low'), caps = all('.cap'), cards = all('.gl'), bar = $('.lapnav'), local = $('.local');
  root.classList.add('live');

  var W, H, HS, VW, VH, S, OX, OY, phone, LW, LH, FS, A = 1672 / 941, R4 = [0, 0, 1672, 941];
  var img2 = $('.lapimg2'), img1 = $('.lapimg'), lowTop = 0;
  function size() {
    W = shot.clientWidth; H = shot.clientHeight; phone = W <= 800;
    VW = W; VH = H; view.style.height = H + 'px';
    var a = VW / VH;
    if (phone) { S = a * 941 / 935; OX = (898 - 836) / 941; OY = (470.5 - 8) / 941 - .5 / S; } // சுவர் logo, laptop, போன் மூணும் தெரியும்
    else { S = Math.max(1.045, a / A * 1.045); OX = 0; OY = Math.max(0, .492 - .5 / S) * .62; }
    FS = phone ? W / 905 : Math.max(W / 1560, H / 1000); LW = Math.max(1560, W / FS); LH = Math.max(1000, H / FS + 150); // laptop screen, முழுசா திறக்கும்போது
    lap.style.width = LW + 'px'; lap.style.height = LH + 'px';
    safe();
    if (gl) { var d = Math.min(devicePixelRatio || 1, phone ? 2 : 1.5), cw = Math.round(VW * d), ch = Math.round(VH * d); if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; gl.viewport(0, 0, cw, ch); } }
  }

  /* address bar வரும்போதும் போகும்போதும் உண்மையா தெரியும் உயரம் */
  function safe() { HS = phone ? Math.min(H, innerHeight - 72 - 58) : H; if (phone) low.classList.toggle('tight', HS < 530); lowTop = phone ? HS - low.offsetHeight - 14 : 0; }

  /* படத்தின் ஒரு புள்ளி (x, y, ஆழம்) திரையில் எங்கே வரும் */
  var cam = { x: 0, y: 0, z: 0 };
  function proj(x, y, D) {
    var Z = 1 / (.42 + .58 * D), u = (x - 836) / 941, v = .5 - y / 941, pz = Math.max(.04, Z - cam.z);
    return [VW / 2 + ((u * Z - cam.x) / pz - OX) * S * VH, VH / 2 - ((v * Z - cam.y) / pz - OY) * S * VH, Z / pz];
  }

  /* ---------- WebGL: படம் + ஆழம் = 3D ---------- */
  var gl = null, cv = null, loc = {}, dust, nIdx, glOn = false;
  function prog(v, f) {
    var p = gl.createProgram(); [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(function (s) { var o = gl.createShader(s[0]); gl.shaderSource(o, s[1]); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); });
    gl.linkProgram(p); return p;
  }
  function load(src, cb) { var i = new Image(); i.onload = function () { cb(i); }; i.src = src; }
  function tex(unit, i, mip) {
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
    if (mip) gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  }
  function startGL(pic, dep) {
    cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true');
    gl = cv.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
    if (!gl || !gl.getParameter(gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS)) { gl = null; return; }
    var head = '#version 300 es\nprecision highp float;\n', cmn = 'uniform vec3 cam;uniform vec4 vp;uniform vec4 rc;'; // vp: S, aspect, OX
    loc.p = prog(head + cmn + 'in vec2 q;uniform sampler2D dep;out vec2 uv;void main(){uv=q;float D=textureLod(dep,q,0.).r;float Z=1./(.42+.58*D);vec2 w=rc.xy+q*rc.zw;vec3 p=vec3((w.x-836.)/941.*Z-cam.x,(.5-w.y/941.)*Z-cam.y,Z-cam.z);gl_Position=vec4((p.x-vp.z*p.z)*2.*vp.x/vp.y,(p.y-vp.w*p.z)*2.*vp.x,(p.z*3.05-.3)/2.95,p.z);}',
      head + 'in vec2 uv;uniform sampler2D pic;uniform vec4 fx;uniform float asp;out vec4 o;void main(){vec3 c;if(fx.x<.02)c=texture(pic,uv).rgb;else{c=vec3(0.);float r=fx.x*.0052;for(int i=0;i<14;i++){float a=float(i)*2.39996,d=sqrt((float(i)+.5)/14.);c+=texture(pic,uv+vec2(cos(a),sin(a)*asp)*r*d,fx.x*2.4).rgb;}c/=14.;}'
      + 'float sun=smoothstep(.62,0.,abs(uv.x*.9+uv.y*.42-.42-.05*sin(fx.z*.25)))*.10;c+=vec3(1.,.82,.5)*sun*(1.-fx.y)*step(.1,fx.w);vec2 k=uv-.5;c*=1.-dot(k,k)*fx.w;c=mix(c,c*vec3(.20,.19,.20),fx.y);o=vec4(c,1.);}');
    loc.d = prog(head + cmn + 'in vec4 m;uniform float t;out float a;void main(){vec3 w=vec3(m.x+sin(t*.11+m.w*9.)*.06,m.y+mod(t*.006*(1.+m.w)+m.w,1.)*.9-.45,m.z);vec3 p=vec3(w.x-cam.x,w.y-cam.y,w.z-cam.z);gl_Position=vec4((p.x-vp.z*p.z)*2.*vp.x/vp.y,p.y*2.*vp.x,0.,max(p.z,.01));gl_PointSize=vp.w*(2.+5.*m.w)/max(p.z,.15);a=(.35+.65*abs(sin(t*.5+m.w*30.)))*smoothstep(.1,.35,p.z);}',
      head + 'in float a;uniform float k;out vec4 o;void main(){float d=length(gl_PointCoord-.5);o=vec4(vec3(1.,.9,.7)*smoothstep(.5,0.,d)*a*k,1.);}');
    var ex = phone ? 0 : .12, nx = phone ? 260 : 500, ny = Math.round(nx * R4[3] / R4[2]), v = new Float32Array((nx + 1) * (ny + 1) * 2), id = new Uint32Array(nx * ny * 6), n = 0, x, y;
    for (y = 0; y <= ny; y++) for (x = 0; x <= nx; x++) { v[n++] = x / nx * (1 + 2 * ex) - ex; v[n++] = y / ny * (1 + 2 * ex) - ex; }
    for (n = 0, y = 0; y < ny; y++) for (x = 0; x < nx; x++) { var a = y * (nx + 1) + x, b = a + nx + 1; id[n++] = a; id[n++] = b; id[n++] = a + 1; id[n++] = a + 1; id[n++] = b; id[n++] = b + 1; }
    nIdx = n; loc.v1 = gl.createVertexArray(); gl.bindVertexArray(loc.v1);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW); var q = gl.getAttribLocation(loc.p, 'q'); gl.enableVertexAttribArray(q); gl.vertexAttribPointer(q, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, id, gl.STATIC_DRAW);
    dust = phone ? 30 : 70; var m = new Float32Array(dust * 4); for (n = 0; n < dust; n++) { m[n * 4] = Math.random() * 2 - 1; m[n * 4 + 1] = Math.random() * .3 - .1; m[n * 4 + 2] = .6 + Math.random() * 1.2; m[n * 4 + 3] = Math.random(); }
    loc.v2 = gl.createVertexArray(); gl.bindVertexArray(loc.v2); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, m, gl.STATIC_DRAW); q = gl.getAttribLocation(loc.d, 'm'); gl.enableVertexAttribArray(q); gl.vertexAttribPointer(q, 4, gl.FLOAT, false, 0, 0);
    tex(0, pic, true); tex(1, dep, false); // வேறு இடத்து படம்னா இங்கே நின்னுடும், சாதாரண படம் ஓடும்
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); glOn = false; view.classList.remove('on'); });
    size(); glOn = true; view.appendChild(cv); requestAnimationFrame(function () { view.classList.add('on'); });
  }
  function paint(t, blur, dim) {
    var U = function (p, n) { return gl.getUniformLocation(p, n); }, a = VW / VH, k;
    k = 1 - dim * .8; gl.clearColor(.102 * k, .094 * k, .086 * k, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    gl.useProgram(loc.p); gl.uniform1i(U(loc.p, 'pic'), 0); gl.uniform1i(U(loc.p, 'dep'), 1); gl.uniform3f(U(loc.p, 'cam'), cam.x, cam.y, cam.z); gl.uniform4f(U(loc.p, 'vp'), S, a, OX, OY); gl.uniform4f(U(loc.p, 'fx'), blur, dim, t, phone ? 0 : .42); gl.uniform4f(U(loc.p, 'rc'), R4[0], R4[1], R4[2], R4[3]); gl.uniform1f(U(loc.p, 'asp'), R4[2] / R4[3]);
    gl.bindVertexArray(loc.v1); gl.drawElements(gl.TRIANGLES, nIdx, gl.UNSIGNED_INT, 0);
    gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    gl.useProgram(loc.d); gl.uniform3f(U(loc.d, 'cam'), cam.x, cam.y, cam.z); gl.uniform4f(U(loc.d, 'vp'), S, a, OX, cv.height / 900); gl.uniform1f(U(loc.d, 't'), t); gl.uniform1f(U(loc.d, 'k'), .30 + dim * .45);
    gl.bindVertexArray(loc.v2); gl.drawArrays(gl.POINTS, 0, dust);
  }

  /* laptop screen-ஐ நாலு மூலைக்கு பொருத்துவது */
  function quad(el, w, h, p) {
    var x0 = p[0][0], y0 = p[0][1], x1 = p[1][0], y1 = p[1][1], x2 = p[2][0], y2 = p[2][1], x3 = p[3][0], y3 = p[3][1];
    var dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3, d = dx1 * dy2 - dx2 * dy1;
    var g = (dx3 * dy2 - dx2 * dy3) / d, k = (dx1 * dy3 - dx3 * dy1) / d;
    el.style.transform = 'matrix3d(' + [(x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w, (x3 - x0 + k * x3) / h, (y3 - y0 + k * y3) / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1].join(',') + ')';
  }

  var REST = [[170, 214, 276, 103], [170, 339, 276, 102], [170, 461, 276, 102], [1322, 292, 270, 99], [1322, 410, 272, 98], [1322, 526, 280, 100]];
  var KEY = [[0, 0, 0], [-.20, .035, .42], [.24, .03, .40], [-.1, -.064, .98]], prg = 0, cur = 0, goal = 0, vel = 0, last = 0, mx = 0, my = 0, sx = 0, sy = 0, on = false, raf = 0, t0 = 0;
  function ez(a, b) { var t = Math.min(1, Math.max(0, (cur - a) / (b - a))); return t * t * t * (t * (6 * t - 15) + 10); }
  function out(t) { t = Math.min(1, Math.max(0, t)); return 1 - Math.pow(1 - t, 4); }
  function mix(a, b, t) { return a + (b - a) * t; }
  function scroll() { var r = root.getBoundingClientRect(), top = phone ? 72 : 84; prg = Math.min(1, Math.max(0, (top - r.top) / (r.height - (phone ? HS + 58 : H)))); goal = prg < .14 ? 0 : prg < .44 ? .345 : prg < .74 ? .665 : 1; }

  function frame(ms) {
    raf = on ? requestAnimationFrame(frame) : 0; if (!t0) t0 = ms;
    var t = ms / 1000, age = (ms - t0) / 1000, k, dt; dt = Math.min(.05, Math.max(.001, t - last)); last = t;
    vel += ((goal - cur) * 21 - vel * 9.2) * dt; cur += vel * dt; if (Math.abs(goal - cur) < .0004 && Math.abs(vel) < .002) { cur = goal; vel = 0; }
    sx += (mx - sx) * .04; sy += (my - sy) * .04;
    var c1 = ez(.07, .25), c2 = ez(.41, .60), c3 = ez(.73, .93), in1 = ez(.09, .24), out1 = ez(.40, .50), in2 = ez(.45, .60), out2 = ez(.72, .80), wide = ez(.78, .95), pull = (prg - goal) * .16 * (goal < 1 ? 1 : 0);
    var intro = 1 - out(age / 2.8), dim = Math.max(ez(.08, .2) * (1 - ez(.73, .83)), 0), sway = 1 - c3, soft = phone ? .55 : 1;
    var q = [0, 1, 2].map(function (i) { return mix(mix(mix(KEY[0][i], KEY[1][i], c1), KEY[2][i], c2), KEY[3][i], c3) * (i < 2 ? mix(soft, 1, c3) : 1); });
    cam.x = q[0] + (sx * .045 + Math.sin(t * .21) * .016) * sway * soft + intro * .05; cam.y = q[1] - (sy * .022 + Math.sin(t * .17 + 1) * .008) * sway + intro * .035; cam.z = q[2] + pull + Math.sin(t * .13) * .012 * sway + intro * .20 * (1 - c1);
    var blur = dim * 1.0, fade = mix(1, .25, Math.pow(intro, 2));
    if (glOn) paint(t, blur, dim * .86);
    if (!glOn || age < 4) { // 3D வராத இடத்தில் படத்தையே நகர்த்துவது
      var o = proj(0, 0, .35), e = proj(1672, 941, .35);
      img.style.transform = 'translate(' + o[0] + 'px,' + o[1] + 'px) scale(' + (e[0] - o[0]) / 1672 + ',' + (e[1] - o[1]) / 941 + ')'; img.style.filter = dim > .01 ? 'blur(' + dim * 7 / (phone ? .6 : .9) + 'px) brightness(' + (1 - dim * .7) + ')' : 'none';
    }
    /* laptop screen */
    var c = [[513.6, 313], [1099, 309.5], [1055, 703.6], [449.8, 682]].map(function (p) { return proj(p[0], p[1], .35); }), fw = 1560 * FS, fh = 1000 * FS, fy = -Math.min(150 * FS, LH * FS - H), f = [[0, fy], [fw, fy], [fw, fy + fh], [0, fy + fh]];
    quad(lap, 1560, 1000, c.map(function (p, i) { return [mix(p[0], f[i][0], wide), mix(p[1], f[i][1], wide)]; }));
    var r = 1 - ez(.90, .95); lap.style.clipPath = r > 0 ? 'inset(0 ' + (LW - 1560) * r + 'px ' + (LH - 1000) * r + 'px 0 round 8px)' : 'none';
    k = glOn || age > 4 ? ez(.72, .79) : 0; lap.style.opacity = k; lap.style.visibility = k > .005 ? 'visible' : 'hidden'; if (phone) { img1.style.opacity = 1 - ez(.80, .92); img2.style.opacity = ez(.84, .94); } lap.style.pointerEvents = cur > .9 ? 'auto' : 'none';
    bar.style.opacity = 1 - ez(.84, .93); local.style.opacity = ez(.90, .97);
    /* முதல் வரி, தலைப்புகள் */
    k = Math.min(out((age - .5) / 1.2), 1 - ez(.03, .10)); low.style.opacity = k; low.style.transform = 'translateY(' + (lowTop + (1 - k) * 40) + 'px)'; low.style.pointerEvents = k > .5 ? 'auto' : 'none';
    [[in1, out1], [in2, out2]].forEach(function (s, i) { var v = s[0] * (1 - s[1]); caps[i].style.opacity = v; caps[i].style.transform = 'translateY(' + ((1 - s[0]) * 40 - s[1] * 40) + 'px) scale(' + mix(.94, 1, s[0]) + ')'; });
    /* கண்ணாடி cards */
    var pw = phone ? W - 28 : Math.min(390, (W - 120) / 3.15), gap = phone ? 10 : 26, ctop = phone ? 70 : Math.max(210, H * .36), ph = phone ? Math.max(106, Math.min(140, (HS - ctop - 16) / 3 - gap)) : Math.min(280, H * .4);
    if (phone) ctop += Math.max(0, (HS - ctop - 16 - 3 * (ph + gap)) / 2);
    var lift = phone ? 0 : Math.max(0, proj(0, 628, .5)[1] - (H - 118));
    cards.forEach(function (el, n) {
      var g = n < 3 ? 0 : 1, j = n % 3, side = g ? 1 : -1, a = g ? in2 : in1, b = g ? out2 : out1, R = REST[n], D = .44 + j * .03;
      a = Math.min(1, Math.max(0, a * 1.3 - j * .15)); a = a * a * (3 - 2 * a);
      if (phone) {
        k = a * (1 - b); el.style.visibility = k > .01 ? 'visible' : 'hidden'; el.style.opacity = Math.min(1, k * 1.4); el.style.pointerEvents = k > .6 ? 'auto' : 'none';
        el.style.width = pw + 'px'; el.style.height = ph + 'px';
        el.style.transform = 'translate3d(' + (14 + side * (1 - a) * W * .9) + 'px,' + (ctop + j * (ph + gap) - b * 40) + 'px,' + (b * 260) + 'px) rotateY(' + side * (a - 1) * -55 + 'deg)'; return;
      }
      var p = proj(R[0], R[1], D), w = R[2] / 941 * S * VH * p[2], h = R[3] / 941 * S * VH * p[2], e = out((age - 1 - n * .13) / 1.3), bob = Math.sin(t * .7 + n * 1.3) * 5 * (1 - a);
      var tx = phone ? 14 : (W - 3 * pw - 2 * gap) / 2 + j * (pw + gap), ty = phone ? ctop + j * (ph + gap) : ctop + Math.abs(j - 1) * -8;
      var x = mix(p[0], tx, a), y = mix(p[1] + bob - lift, ty + bob * .4, a), ww = mix(w, pw, a), hh = mix(h, ph, a);
      var ry = mix(-side * 9, phone ? 0 : (1 - j) * 9, a) + sx * 5 + (1 - e) * side * 60, rx = -sy * 4, z = 0, op = Math.min(e, 1) * (phone ? Math.min(1, a * 2) : 1);
      if (!g) op *= 1; else if (!phone) op *= 1 - ez(.09, .17) * (1 - ez(.44, .50));
      x += (1 - e) * side * 200; z = (1 - e) * -500;
      if (b) { z += b * 620; x += b * ((j - 1) * 260 + side * 120); y += b * 160; op *= 1 - Math.pow(b, 1.4) * 1.02; }
      el.style.visibility = op > .01 ? 'visible' : 'hidden'; el.style.opacity = Math.max(0, op);
      el.style.width = ww + 'px'; el.style.height = hh + 'px'; el.style.transform = 'translate3d(' + x + 'px,' + y + 'px,' + z + 'px) rotateY(' + ry + 'deg) rotateX(' + rx + 'deg)';
      el.style.setProperty('--f', mix(h * .205, phone ? 21 : Math.min(30, pw * .078), a) * (n === 5 ? .88 : 1) + 'px'); el.style.setProperty('--a', a); el.classList.toggle('flat', a > .6); el.style.pointerEvents = op > .5 ? 'auto' : 'none';
    });
  }
  addEventListener('resize', function () { size(); scroll(); }); addEventListener('scroll', scroll, { passive: true });
  addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; } });
  function wake() { var r = root.getBoundingClientRect(); on = !document.hidden && r.bottom > 0 && r.top < innerHeight; if (on && !raf) raf = requestAnimationFrame(frame); }
  new IntersectionObserver(wake).observe(root); document.addEventListener('visibilitychange', wake);
  var go = root.querySelector('.lapgo'); if (go) go.addEventListener('focus', function () { scrollTo({ top: root.offsetTop + root.offsetHeight - H - (phone ? 72 : 84) }); });
  size(); scroll(); cur = prg; wake();
  var X = window.OFFICE || {};
  if (location.protocol !== 'file:' || X.pic) { var pic, dep, both = function () { if (pic && dep) try { startGL(pic, dep); } catch (e) { gl = null; glOn = false; } }; if (phone) R4 = [400, -200, 1040, 1500]; load((phone ? X.pic2 : X.pic) || (phone ? 'images/office-tall.webp' : 'images/office.webp'), function (i) { pic = i; both(); }); load((phone ? X.depth2 : X.depth) || (phone ? 'images/office-tall-depth.png' : 'images/office-depth.png'), function (i) { dep = i; both(); }); }
})();
