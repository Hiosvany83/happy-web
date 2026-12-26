/* HaPpy Plantillas v4: aurora WebGL ligera + parallax del escenario.
   Sin librerías. Respeta prefers-reduced-motion y ahorro de datos. */
(function () {
  var calm = (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) ||
             !!(navigator.connection && navigator.connection.saveData);
  var hero = document.querySelector('.hero');
  var stage = document.querySelector('.hero-stage');

  if (hero && stage && !calm && window.matchMedia('(pointer:fine)').matches) {
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      stage.style.setProperty('--px', ((e.clientX - r.left) / r.width - .5).toFixed(3));
      stage.style.setProperty('--py', ((e.clientY - r.top) / r.height - .5).toFixed(3));
    }, { passive: true });
  }

  var cv = document.getElementById('aurora');
  if (!cv) return;
  var gl = cv.getContext('webgl', { antialias: false, alpha: true, powerPreference: 'low-power' });
  if (!gl) return; /* queda el degradado CSS */

  var vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var fs = [
    'precision mediump float;',
    'uniform vec2 r;uniform float t;',
    'float n(vec2 q){return sin(q.x)*sin(q.y);}',
    'void main(){vec2 u=(gl_FragCoord.xy*2.-r)/min(r.x,r.y);',
    'float w=n(u*1.6+vec2(t*.07,-t*.05))+n(u*2.7-vec2(t*.05,t*.04))*.6;',
    'float band=smoothstep(1.15,.1,abs(u.y+.25*sin(u.x*1.4+t*.12)-.15));',
    'vec3 vio=vec3(.42,.20,.85),cyn=vec3(.05,.65,.82),bg=vec3(.027,.027,.051);',
    'vec3 col=mix(bg,vio,band*(.34+.22*w));',
    'col=mix(col,cyn,smoothstep(.55,1.25,w)*band*.42);',
    'float vig=smoothstep(1.9,.35,length(u));',
    'gl_FragColor=vec4(col*vig,1.);}'
  ].join('');
  function sh(type, src) {
    var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  }
  var prog = gl.createProgram();
  var a = sh(gl.VERTEX_SHADER, vs), b = sh(gl.FRAGMENT_SHADER, fs);
  if (!a || !b) return;
  gl.attachShader(prog, a); gl.attachShader(prog, b); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  var buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  var uR = gl.getUniformLocation(prog, 'r'), uT = gl.getUniformLocation(prog, 't');

  function size() {
    var dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    cv.width = Math.round(cv.clientWidth * dpr);
    cv.height = Math.round(cv.clientHeight * dpr);
    gl.viewport(0, 0, cv.width, cv.height);
  }
  var running = false, raf = 0, inView = true, t0 = performance.now();
  function frame(now) {
    gl.uniform2f(uR, cv.width, cv.height);
    gl.uniform1f(uT, (now - t0) / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (running && !calm) raf = requestAnimationFrame(frame);
  }
  function start() {
    if (calm || running || document.hidden || !inView) return;
    running = true; raf = requestAnimationFrame(frame);
  }
  function stop() { running = false; cancelAnimationFrame(raf); }

  size();
  window.addEventListener('resize', function () {
    size();
    if (calm) frame(t0 + 4000); /* redibuja el fotograma estático */
  }, { passive: true });

  if (calm) { frame(t0 + 4000); return; } /* un solo fotograma estático */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      inView = es[0].isIntersecting;
      if (inView) start(); else stop();
    }).observe(cv);
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop(); else start(); /* reanuda al volver */
  });
  start();
})();
