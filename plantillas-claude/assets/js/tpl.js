(function(){
'use strict';
var C = window.CONFIG || {whatsapp:'5353332747',precio:19};
var $$ = function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
if(window.self !== window.top) document.body.classList.add('embedded');
$$('[data-precio]').forEach(function(e){e.textContent = C.precio + ' USD'});
$$('[data-wa]').forEach(function(a){a.href='https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(a.getAttribute('data-wa').replace(/19 USD/g,C.precio+' USD'))});
var cd = document.querySelector('.count');
if(cd){
  var tick = function(){
    var s = Math.max(0, Math.floor((new Date(cd.dataset.fecha) - Date.now())/1000));
    var v = [[Math.floor(s/86400),'días'],[Math.floor(s%86400/3600),'horas'],[Math.floor(s%3600/60),'min'],[s%60,'seg']];
    cd.innerHTML = v.map(function(x){return '<div><b>'+x[0]+'</b>'+x[1]+'</div>'}).join('');
  }; tick(); setInterval(tick,1000);
}
if(matchMedia('(prefers-reduced-motion: reduce)').matches || !window.gsap) return;
gsap.registerPlugin(ScrollTrigger);
gsap.from('.th-tx > *',{y:30,opacity:0,duration:.8,stagger:.1});
var k = document.body.className;
var from = /t-(raster|motor|filo)/.test(k) ? {x:-40} : /t-(aura|promesa|vital|brisa)/.test(k) ? {scale:.9} : /t-(imposible|vitrina|catedra|mercado)/.test(k) ? {rotationX:28,y:40,transformPerspective:800} : {y:50};
gsap.set('.rv', Object.assign({opacity:0}, from));
ScrollTrigger.batch('.rv',{start:'top 92%',once:true,onEnter:function(els){
  gsap.to(els,{opacity:1,x:0,y:0,scale:1,rotationX:0,duration:.8,stagger:.1,ease:'power3.out',overwrite:true,clearProps:'transform'});
}});
$$('.par img').forEach(function(i){gsap.fromTo(i,{yPercent:-14},{yPercent:0,ease:'none',scrollTrigger:{trigger:i.parentNode,start:'top bottom',end:'bottom top',scrub:true}})});
$$('.bg').forEach(function(i){gsap.fromTo(i,{yPercent:-4},{yPercent:6,ease:'none',scrollTrigger:{trigger:i.parentNode,start:'top bottom',end:'bottom top',scrub:true}})});
/* tilt 3D con ratón y con el dedo */
$$('.tilt').forEach(function(c){
  function move(e){var r=c.getBoundingClientRect();gsap.to(c,{rotationY:((e.clientX-r.left)/r.width-.5)*12,rotationX:-((e.clientY-r.top)/r.height-.5)*12,transformPerspective:900,duration:.35})}
  function out(){gsap.to(c,{rotationX:0,rotationY:0,duration:.6})}
  c.addEventListener('pointermove',move);c.addEventListener('pointerdown',move);
  ['pointerleave','pointerup','pointercancel'].forEach(function(n){c.addEventListener(n,out)});
});
})();
