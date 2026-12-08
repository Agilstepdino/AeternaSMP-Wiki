// AeternaSMP — shared interactions
// WebGL fog background · copy server address · mobile nav · scroll reveal

(function () {
  'use strict';

  var reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------
     Shader background
     A low-resolution voxel fog field rendered on a fixed canvas.
     Falls back to CSS gradients when WebGL is unavailable.
     ------------------------------------------------------------------ */
  (function background() {
    var canvas = document.getElementById('bg');
    if (!canvas) return;

    var gl = null;
    try {
      gl = canvas.getContext('webgl', {
        antialias: false,
        alpha: false,
        depth: false,
        stencil: false,
        powerPreference: 'low-power'
      });
    } catch (err) {
      gl = null;
    }

    function fallback() {
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
      document.documentElement.classList.add('no-gl');
    }

    if (!gl) { fallback(); return; }

    var VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

    var HEAD = [
      '#ifdef GL_FRAGMENT_PRECISION_HIGH',
      'precision highp float;',
      '#else',
      'precision mediump float;',
      '#endif',
      'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
      'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);',
      'return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}',
      'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+vec2(11.7,5.3);a*=.5;}return v;}'
    ].join('\n');

    var FS = HEAD + [
      '',
      'uniform vec2 uRes;uniform float uT;uniform vec2 uM;uniform float uS;',
      'float blob(vec2 uv,vec2 c,float r){float d=length((uv-c)*vec2(uRes.x/uRes.y,1.));return exp(-d*d/(r*r));}',
      'void main(){',
      ' float cell=4.;vec2 g=floor(gl_FragCoord.xy/cell)*cell;vec2 uv=g/uRes;vec2 p=g/uRes.y;',
      ' p+=uM*.06;p.y+=uS*.00035;float t=uT*.035;',
      ' float a=fbm(p*2.4+vec2(t,-t*.7));float b=fbm(p*4.+vec2(-t*1.3,t)+a*1.6);',
      ' vec3 ink=vec3(.03,.05,.065),teal=vec3(.04,.30,.31),plum=vec3(.22,.10,.36),amber=vec3(1.,.62,.22);',
      ' vec3 col=mix(ink,teal,smoothstep(.38,.8,a));col=mix(col,plum,smoothstep(.52,.9,b)*.6);',
      ' col+=teal*1.1*blob(uv,vec2(.2+.08*sin(uT*.07),.75),.28)*.55;',
      ' col+=plum*1.4*blob(uv,vec2(.82,.3+.07*cos(uT*.05)),.32)*.6;',
      ' col+=amber*blob(uv,vec2(.55+.1*sin(uT*.04),.05),.22)*.28;',
      ' col=floor(col*9.+.5)/9.;',
      ' vec2 q=vec2(floor(p.x*80.),floor(p.y*80.-uT*2.5));col+=amber*step(.9935,h(q))*.7;',
      ' float v=smoothstep(1.15,.25,length(gl_FragCoord.xy/uRes-.5));col*=mix(.5,1.,v);',
      ' gl_FragColor=vec4(col,1.);}'
    ].join('\n');

    function compile(type, src) {
      var sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    }

    var vs = compile(gl.VERTEX_SHADER, VS);
    var fs = compile(gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) { fallback(); return; }

    var program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { fallback(); return; }
    gl.useProgram(program);

    var buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    var uRes = gl.getUniformLocation(program, 'uRes');
    var uT = gl.getUniformLocation(program, 'uT');
    var uM = gl.getUniformLocation(program, 'uM');
    var uS = gl.getUniformLocation(program, 'uS');

    var mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    var raf = 0;
    var started = 0;

    function resize() {
      var scale = window.innerWidth < 720 ? 0.32 : 0.44;
      var w = Math.max(2, Math.round(window.innerWidth * scale));
      var h = Math.max(2, Math.round(window.innerHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    }

    function render(seconds) {
      gl.useProgram(program);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uT, seconds);
      gl.uniform2f(uM, mouse.x, mouse.y);
      gl.uniform1f(uS, window.scrollY || window.pageYOffset || 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    function loop(now) {
      if (!started) started = now;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      render((now - started) / 1000);
      raf = window.requestAnimationFrame(loop);
    }

    function start() {
      if (raf) return;
      if (reduceQuery.matches) { render(0); return; }
      raf = window.requestAnimationFrame(loop);
    }

    function stop() {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    }

    resize();
    window.addEventListener('resize', function () {
      resize();
      if (reduceQuery.matches) render(0);
    }, { passive: true });

    window.addEventListener('pointermove', function (e) {
      mouse.tx = e.clientX / window.innerWidth - 0.5;
      mouse.ty = 0.5 - e.clientY / window.innerHeight;
    }, { passive: true });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });

    canvas.addEventListener('webglcontextlost', function (e) {
      e.preventDefault();
      stop();
      fallback();
    }, false);

    if (typeof reduceQuery.addEventListener === 'function') {
      reduceQuery.addEventListener('change', function () {
        stop();
        start();
      });
    }

    start();
  })();

  /* ------------------------------------------------------------------
     Copy server address
     ------------------------------------------------------------------ */
  var IP = 'play.aeternasmp.com';

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  function copyText(text) {
    return new Promise(function (resolve, reject) {
      var fallback = function () {
        if (legacyCopy(text)) resolve(); else reject(new Error('copy failed'));
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(resolve, fallback);
      } else {
        fallback();
      }
    });
  }

  function statusFor(btn) {
    var scope = btn.closest('.ip-line');
    return (scope && scope.querySelector('.ip-status')) || document.querySelector('.ip-status');
  }

  function flashCopy(btn) {
    var label = btn.querySelector('.copy-label');
    var status = statusFor(btn);
    var original = btn.getAttribute('data-label') || (label ? label.textContent : 'Copy');
    btn.setAttribute('data-label', original);

    btn.classList.add('copied');
    btn.setAttribute('aria-label', 'Server address copied');
    if (label) label.textContent = 'Copied';
    if (status) status.textContent = 'Server address copied to clipboard.';

    if (btn._copyTimer) window.clearTimeout(btn._copyTimer);
    btn._copyTimer = window.setTimeout(function () {
      btn.classList.remove('copied');
      btn.setAttribute('aria-label', 'Copy the server address to the clipboard');
      if (label) label.textContent = original || 'Copy';
      if (status) status.textContent = '';
    }, 2200);
  }

  function failCopy(btn) {
    var status = statusFor(btn);
    if (status) status.textContent = 'Copy failed — select the address and copy it manually.';
  }

  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-ip') || IP;
      copyText(value).then(function () { flashCopy(btn); }, function () { failCopy(btn); });
    });
  });

  /* ------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------ */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('siteNav');

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
  }

  /* ------------------------------------------------------------------
     Header state
     ------------------------------------------------------------------ */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('scrolled', (window.scrollY || 0) > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ------------------------------------------------------------------
     Reduced motion: freeze feature GIFs on their poster frame
     ------------------------------------------------------------------ */
  if (reduceQuery.matches) {
    document.querySelectorAll('img[data-poster]').forEach(function (img) {
      img.src = img.getAttribute('data-poster');
    });
  }

  /* ------------------------------------------------------------------
     Scroll reveal
     ------------------------------------------------------------------ */
  var reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  if ('IntersectionObserver' in window) {
    if (reduceQuery.matches) {
      reveals.forEach(function (el) { el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      reveals.forEach(function (el) { io.observe(el); });
    }
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }
})();

/* ------------------------------------------------------------------
   Light / dark theme
   ------------------------------------------------------------------ */
(function () {
  'use strict';
  var root = document.documentElement;
  var STORE = 'aeterna-theme';
  var saved = null;
  try { saved = localStorage.getItem(STORE); } catch (e) {}
  var initial = saved || (window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  root.setAttribute('data-theme', initial);

  var sun = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var moon = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.6 6.6 0 0 0 9.8 9.8Z"/></svg>';

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'theme-toggle';
  function update() {
    var light = root.getAttribute('data-theme') === 'light';
    btn.innerHTML = light ? moon : sun;
    btn.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    btn.setAttribute('title', light ? 'Dark mode' : 'Light mode');
  }
  btn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem(STORE, next); } catch (e) {}
    update();
  });
  update();

  var header = document.querySelector('.header-inner');
  if (header) header.insertBefore(btn, header.querySelector('.nav-toggle') || header.querySelector('.site-nav') || null);
})();

/* ------------------------------------------------------------------
   Wiki compatibility: keep the original .md links usable on an HTML site,
   and fall back to the local claim examples when old Discord images expire.
   ------------------------------------------------------------------ */
(function () {
  'use strict';
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href || !/\.md(?=#|$)/.test(href)) return;
    a.setAttribute('href', href.replace(/\.md(?=#|$)/, '.html'));
  });

  document.querySelectorAll('img[src*="cdn.discordapp.com/attachments/"]').forEach(function (img) {
    img.addEventListener('error', function () {
      img.onerror = null;
      var fallback = /1574819607620096141/.test(img.src)
        ? '../assets/claims/valid-claim.svg'
        : '../assets/claims/invalid-claim.svg';
      img.src = fallback;
    });
  });
})();

/* ------------------------------------------------------------------
   Wiki utilities: copy templates and remember checklist progress
   ------------------------------------------------------------------ */
(function () {
  'use strict';
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(area);
      ok ? resolve() : reject(new Error('copy failed'));
    });
  }
  document.querySelectorAll('.highlight').forEach(function (block) {
    var code = block.querySelector('code');
    if (!code) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-code';
    btn.textContent = 'Copy';
    btn.setAttribute('aria-label', 'Copy template to clipboard');
    btn.addEventListener('click', function () {
      copyText(code.textContent).then(function () {
        btn.textContent = 'Copied';
        btn.classList.add('copied');
        window.setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 1800);
      }, function () {
        btn.textContent = 'Selected — press Ctrl+C';
        var range = document.createRange();
        range.selectNodeContents(code);
        var sel = window.getSelection();
        if (sel) { sel.removeAllRanges(); sel.addRange(range); }
        window.setTimeout(function () { btn.textContent = 'Copy'; }, 2200);
      });
    });
    block.appendChild(btn);
  });
})();

(function () {
  'use strict';
  var KEY = 'aeterna-wiki-checks';
  var state = {};
  try { state = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
  document.querySelectorAll('input.check-input[data-check]').forEach(function (el) {
    var id = el.getAttribute('data-check');
    if (state[id]) el.checked = true;
    el.addEventListener('change', function () {
      state[id] = el.checked;
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    });
  });
})();
