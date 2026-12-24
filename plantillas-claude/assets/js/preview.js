/* Visor integrado: abre cualquier plantilla dentro de la web */
(function(){
var L = window.PLANTILLAS || [], box, frame, title, buy, cur = 0, opener;
function make(){
  box = document.createElement('div'); box.className = 'viewer'; box.hidden = true;
  box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true'); box.setAttribute('aria-label','Vista de la plantilla');
  box.innerHTML = '<div class="v-head"><button type="button" data-v="prev" aria-label="Plantilla anterior">‹</button><strong></strong><button type="button" data-v="next" aria-label="Plantilla siguiente">›</button><button type="button" data-v="close" aria-label="Cerrar vista">✕</button></div><div class="v-body"></div><div class="v-foot"><a class="btn" target="_blank" rel="noopener"></a></div>';
  document.body.appendChild(box);
  title = box.querySelector('strong'); buy = box.querySelector('.btn');
  box.addEventListener('click',function(e){
    var a = e.target.getAttribute('data-v');
    if(a==='close') close(); if(a==='prev') show(cur-1); if(a==='next') show(cur+1);
  });
  document.addEventListener('keydown',function(e){ if(!box.hidden && e.key==='Escape') close(); });
}
function show(i){
  cur = (i + L.length) % L.length;
  var slug = L[cur][0], name = L[cur][1], C = window.CONFIG;
  frame = document.createElement('iframe'); frame.title = 'Plantilla ' + name; frame.src = 'plantillas/' + slug + '.html';
  box.querySelector('.v-body').replaceChildren(frame);
  title.textContent = name + ' · ' + (cur+1) + '/' + L.length;
  buy.textContent = 'Comprar ' + name + ' · ' + C.precio + ' USD';
  buy.href = 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent('Hola, quiero la plantilla ' + name + ' por ' + C.precio + ' USD. ¿Cómo la compro?');
}
function close(){
  box.hidden = true; box.querySelector('.v-body').replaceChildren();
  document.documentElement.style.overflow = ''; window.__paused = false; if(opener) opener.focus();
}
document.addEventListener('click',function(e){
  var a = e.target.closest('[data-demo]'); if(!a || e.ctrlKey || e.metaKey) return;
  e.preventDefault(); if(!box) make(); opener = a;
  box.hidden = false; document.documentElement.style.overflow = 'hidden'; window.__paused = true;
  show(L.findIndex(function(x){return x[0]===a.getAttribute('data-demo')}));
  box.querySelector('[data-v=close]').focus();
});
})();
