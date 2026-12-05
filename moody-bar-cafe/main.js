(function(){
  var d=document,nav=d.getElementById('nav'),b=d.getElementById('burger'),l=d.getElementById('links');
  b.addEventListener('click',function(){var o=l.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  l.addEventListener('click',function(e){if(e.target.tagName==='A'){l.classList.remove('open');b.setAttribute('aria-expanded',false)}});
  function s(){nav.classList.toggle('solid',scrollY>40)}s();addEventListener('scroll',s,{passive:true});
  var r=d.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    r.forEach(function(x,i){x.style.transitionDelay=(i%3)*90+'ms';io.observe(x)});
  }else r.forEach(function(x){x.classList.add('in')});
  // signature: candlelight that follows the cursor
  var g=d.querySelector('.glow');
  if(g&&matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
    addEventListener('pointermove',function(e){g.classList.add('on');g.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'},{passive:true});
    d.addEventListener('mouseleave',function(){g.classList.remove('on')});
  }
})();
