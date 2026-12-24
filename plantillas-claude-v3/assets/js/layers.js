/* Capas SVG en CSS 3D: parallax con dedo o ratón y pausa fuera de pantalla */
(function(){
var els=[].slice.call(document.querySelectorAll('.i3d'));
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('vis',e.isIntersecting)})});els.forEach(function(e){io.observe(e)})}
else els.forEach(function(e){e.classList.add('vis')});
if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
var x=0,y=0,pending=false;
function apply(){pending=false;els.forEach(function(e){if(e.classList.contains('vis')){e.style.setProperty('--px',x.toFixed(2));e.style.setProperty('--py',y.toFixed(2))}})}
function move(cx,cy){x=cx/innerWidth*2-1;y=cy/innerHeight*2-1;if(!pending){pending=true;requestAnimationFrame(apply)}}
addEventListener('pointermove',function(e){move(e.clientX,e.clientY)},{passive:true});
addEventListener('touchmove',function(e){var t=e.touches[0];move(t.clientX,t.clientY)},{passive:true});
})();
