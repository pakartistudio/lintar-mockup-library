(function(){
var d=document,r=d.documentElement;r.classList.add('js');
var nav=d.getElementById('nav'),b=d.getElementById('burger'),dr=d.getElementById('drawer');
function sc(){nav.classList.toggle('solid',scrollY>40)}sc();addEventListener('scroll',sc,{passive:true});
function tog(o){b.setAttribute('aria-expanded',o);dr.hidden=!o;d.body.style.overflow=o?'hidden':'';b.setAttribute('aria-label',o?'Close menu':'Open menu')}
b.addEventListener('click',function(){tog(b.getAttribute('aria-expanded')!=='true')});
dr.addEventListener('click',function(e){if(e.target.tagName==='A')tog(false)});
addEventListener('keydown',function(e){if(e.key==='Escape')tog(false)});
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var rv=d.querySelectorAll('.reveal');
if(!('IntersectionObserver' in window)||rm){rv.forEach(function(e){e.classList.add('in')})}
else{var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});rv.forEach(function(e){io.observe(e)})}
// candle glow following the pointer
var g=d.querySelector('.glow');
if(!rm&&matchMedia('(hover:hover)').matches){var t=0;addEventListener('pointermove',function(e){g.classList.add('on');if(t)return;t=requestAnimationFrame(function(){g.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0)';t=0})},{passive:true})}
})();
