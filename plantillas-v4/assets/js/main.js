(function(){
'use strict';
var C = window.CONFIG || {whatsapp:'5353332747',precio:19,testimonios:[]};
var $ = function(s,c){return (c||document).querySelector(s)};
var $$ = function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

/* precio y WhatsApp desde config.js */
$$('[data-precio]').forEach(function(e){e.textContent = C.precio + ' USD'});
$$('[data-wa]').forEach(function(a){
  var m = a.getAttribute('data-wa').replace(/19 USD/g, C.precio + ' USD');
  a.href = 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(m);
});
var y = $('[data-year]'); if(y) y.textContent = new Date().getFullYear();

/* testimonios reales */
var t = $('#testimonios');
if(t){
  if(!C.testimonios.length){ t.innerHTML = '<h3>Sé de los primeros en opinar</h3>'; }
  C.testimonios.forEach(function(o){
    var q = document.createElement('blockquote'), p = document.createElement('p'), s = document.createElement('strong');
    p.textContent = o.texto; s.textContent = o.nombre + ' · ' + o.negocio; q.append(p,s); t.append(q);
  });
}

/* menú */
var b = $('.burger'), n = $('#menu');
function menu(open){ n.classList.toggle('open',open); b.setAttribute('aria-expanded',open); b.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú') }
b.addEventListener('click',function(){menu(!n.classList.contains('open'))});
document.addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
$$('a',n).forEach(function(a){a.addEventListener('click',function(){menu(false)})});

/* barra de progreso */
var bar = $('.progress');
addEventListener('scroll',function(){
  var h = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = 'scaleX(' + (h>0 ? scrollY/h : 0) + ')';
},{passive:true});

/* filtros del catálogo */
var items = $$('.item'), q = $('#q'), active = 'Todas';
function filter(){
  var norm = function(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')};
  var term = norm(q.value.trim()), k = 0;
  items.forEach(function(i){
    var ok = (active==='Todas' || i.dataset.cat===active) && norm(i.dataset.name).indexOf(term)>-1;
    i.hidden = !ok; if(ok) k++;
  });
  $('#count').textContent = k ? k + (k===1?' plantilla':' plantillas') : 'No hay coincidencias. Prueba otra palabra.';
  if(window.ScrollTrigger) ScrollTrigger.refresh();
}
if(q){
  q.addEventListener('input',filter);
  $$('.filters button[data-f]').forEach(function(btn){btn.addEventListener('click',function(){
    active = btn.dataset.f;
    $$('.filters button[data-f]').forEach(function(x){x.setAttribute('aria-pressed',x===btn)});
    filter();
  })});
  filter();
}

/* formulario de pedido */
var f = $('#pedido');
if(f){
  var pre = new URLSearchParams(location.search).get('plantilla');
  if(pre) f.plantilla.value = pre;
  var msg = function(){
    return 'Hola, quiero hacer un pedido.\nNombre: ' + f.nombre.value.trim() + '\nNegocio: ' + f.negocio.value.trim() +
      '\nPlantilla: ' + f.plantilla.value + ' (' + C.precio + ' USD)' + (f.detalle.value.trim() ? '\nDetalle: ' + f.detalle.value.trim() : '');
  };
  var valid = function(){
    var bad = $$('[required]',f).filter(function(e){return !e.value.trim()});
    $$('[required]',f).forEach(function(e){e.setAttribute('aria-invalid',bad.indexOf(e)>-1)});
    $('#error').textContent = bad.length ? 'Completa nombre, negocio y plantilla.' : '';
    if(bad.length) bad[0].focus();
    return !bad.length;
  };
  f.addEventListener('submit',function(e){
    e.preventDefault(); if(!valid()) return;
    location.href = 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(msg());
  });
  $('#copiar').addEventListener('click',function(){
    if(!valid()) return; var btn = this, text = msg();
    var done = function(){btn.textContent='Mensaje copiado'; setTimeout(function(){btn.textContent='Copiar mensaje'},2000)};
    var fallback = function(){var a=document.createElement('textarea');a.value=text;document.body.append(a);a.select();document.execCommand('copy');a.remove();done()};
    navigator.clipboard ? navigator.clipboard.writeText(text).then(done,fallback) : fallback();
  });
}

/* animaciones */
if(reduce || !window.gsap) return;
gsap.registerPlugin(ScrollTrigger); gsap.ticker.lagSmoothing(0);
gsap.from('.hero .wrap > *, .phead .wrap > *',{y:36,opacity:0,duration:.9,stagger:.12,ease:'power3.out',clearProps:'transform,opacity'});
gsap.set('.reveal',{y:28});
ScrollTrigger.batch('.reveal',{start:'top 92%',once:true,onEnter:function(els){
  gsap.to(els,{y:0,duration:.8,stagger:.1,ease:'power3.out',overwrite:true});
}});
$$('.hero-bg').forEach(function(i){
  gsap.to(i,{yPercent:8,ease:'none',scrollTrigger:{trigger:i.parentNode,start:'top top',end:'bottom top',scrub:true}});
});
$$('.photo').forEach(function(i){
  gsap.fromTo(i,{scale:.94},{scale:1,ease:'none',scrollTrigger:{trigger:i,start:'top bottom',end:'center center',scrub:true}});
});
$$('[data-count]').forEach(function(e){
  var o={v:0}, end=+e.dataset.count; if(end===19) end=C.precio;
  gsap.to(o,{v:end,duration:1.4,scrollTrigger:{trigger:e,start:'top 90%',once:true},onUpdate:function(){e.textContent=Math.round(o.v)}});
});

/* tilt 3D e imanes: solo con ratón */
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
  $$('.tilt').forEach(function(c){
    c.addEventListener('pointermove',function(e){
      var r=c.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, yy=(e.clientY-r.top)/r.height-.5;
      gsap.to(c,{rotationY:x*9,rotationX:-yy*9,transformPerspective:900,duration:.4});
    });
    c.addEventListener('pointerleave',function(){gsap.to(c,{rotationX:0,rotationY:0,duration:.6})});
  });
  $$('.magnet').forEach(function(m){
    m.addEventListener('pointermove',function(e){
      var r=m.getBoundingClientRect();
      gsap.to(m,{x:(e.clientX-r.left-r.width/2)*.18,y:(e.clientY-r.top-r.height/2)*.25,duration:.3});
    });
    m.addEventListener('pointerleave',function(){gsap.to(m,{x:0,y:0,duration:.5,ease:'elastic.out(1,.4)'})});
  });
}
})();
