(function(){
var C=window.CONFIG||{whatsapp:'5353332747',precio:19}, $=function(s){return document.querySelector(s)}, $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var waUrl=function(m){return 'https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(m)};
/* brillo que sigue el puntero */
$$('.card').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true})});
/* showroom 3D */
var ring=$('.ring');
if(ring){
  var a=0, down=null, moved=0, seen=false, step=24;
  var set=function(){ring.style.transform='translateZ(-430px) rotateY('+a+'deg)'; var front=((Math.round(-a/step)%15)+15)%15;
    $$('.rc').forEach(function(c,i){var d=Math.min((i-front+15)%15,(front-i+15)%15); c.style.opacity=d>3?0:1-d*.2; c.style.pointerEvents=d>2?'none':'auto'; c.tabIndex=d>1?-1:0})};
  set();
  $$('[data-ring]').forEach(function(b){b.addEventListener('click',function(){a=Math.round(a/step)*step-step*+b.dataset.ring; set()})});
  var box=$('.ringbox');
  box.addEventListener('pointerdown',function(e){down=e.clientX;moved=0});
  addEventListener('pointermove',function(e){if(down===null)return; var d=e.clientX-down; down=e.clientX; moved+=Math.abs(d); a+=d*.35; set()});
  ['pointerup','pointercancel'].forEach(function(n){addEventListener(n,function(){if(down===null)return; down=null; a=Math.round(a/step)*step; set()})});
  box.addEventListener('click',function(e){if(moved>8){e.preventDefault();e.stopPropagation()}},true);
  box.addEventListener('dragstart',function(e){e.preventDefault()});
  if(!reduce){ new IntersectionObserver(function(x){seen=x[0].isIntersecting}).observe(box); setInterval(function(){if(seen&&down===null&&!window.__paused&&!box.matches(':hover')){a-=step;set()}},3200); }
}
/* comparador */
var cmp=$('.cmp'); if(cmp) cmp.querySelector('input').addEventListener('input',function(){cmp.style.setProperty('--x',this.value+'%')});
/* pestañas por rubro */
$$('[data-tab]').forEach(function(b){b.addEventListener('click',function(){
  $$('[data-tab]').forEach(function(x){x.setAttribute('aria-selected',x===b)});
  $$('[data-panel]').forEach(function(p){p.hidden=p.dataset.panel!==b.dataset.tab});
  if(window.ScrollTrigger) ScrollTrigger.refresh();
})});
/* asistente del catálogo */
$$('[data-rec]').forEach(function(b){b.addEventListener('click',function(){
  var s=b.dataset.rec, n=(window.PLANTILLAS.filter(function(x){return x[0]===s})[0]||[])[1], r=$('#rec');
  r.hidden=false; r.innerHTML='<h3>Te recomendamos '+n+'</h3><div class="row"><a class="btn ghost" data-demo="'+s+'" href="plantillas/'+s+'.html">Explorar en 3D</a><a class="btn" target="_blank" rel="noopener" href="'+waUrl('Hola, quiero la plantilla '+n+' por '+C.precio+' USD.')+'">Pedir '+n+'</a></div>';
})});
/* anatomía que se endereza al pasar */
if(window.gsap&&!reduce&&$('.anat')) gsap.fromTo('.layer',{'--tilt':'55deg',x:function(i){return i%2?26:-26}},{'--tilt':'0deg',x:0,ease:'none',scrollTrigger:{trigger:'.anat',start:'top 90%',end:'center 55%',scrub:true}});
/* calculadora */
var q=$('#cant'); if(q){ var calc=function(){var t=q.value*C.precio; $('#cn').textContent=q.value; $('#total').textContent=t+' USD'; $('#calc-wa').href=waUrl('Hola, quiero '+q.value+' plantilla(s). Total indicado: '+t+' USD.')}; q.addEventListener('input',calc); calc(); }
/* copiar mensajes */
$$('[data-copy]').forEach(function(b){b.addEventListener('click',function(){
  var t=b.dataset.copy, ok=function(){b.textContent='Copiado'; setTimeout(function(){b.textContent='Copiar'},1800)};
  var alt=function(){var x=document.createElement('textarea');x.value=t;document.body.appendChild(x);x.select();document.execCommand('copy');x.remove();ok()};
  navigator.clipboard?navigator.clipboard.writeText(t).then(ok,alt):alt();
})});
})();
