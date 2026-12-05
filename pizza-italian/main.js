(function(){
  var d=document,r=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var nav=d.getElementById('nav'),b=d.getElementById('burger'),l=d.getElementById('links');
  b.addEventListener('click',function(){var o=l.classList.toggle('open');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu');});
  l.addEventListener('click',function(e){if(e.target.tagName==='A'){l.classList.remove('open');b.setAttribute('aria-expanded','false');}});
  d.documentElement.classList.add('js');
  var els=d.querySelectorAll('.reveal');
  if(r||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});}
  else{var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});els.forEach(function(e){io.observe(e)});}
  var sp=d.querySelector('.spinner'),hi=d.querySelector('.hero-img'),t=false;
  function tick(){t=false;var y=scrollY;nav.classList.toggle('solid',y>40);
    if(r)return;
    if(sp){var rc=sp.getBoundingClientRect(),h=innerHeight;if(rc.bottom>0&&rc.top<h){sp.style.transform='rotate('+((rc.top/h)*-300)+'deg)';}}
    if(hi&&y<innerHeight)hi.style.transform='scale('+(1.06+y/6000)+') translateY('+(y*.08)+'px)';}
  addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(tick);}},{passive:true});tick();
})();
