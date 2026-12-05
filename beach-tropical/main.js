(function(){
  var d=document,nav=d.getElementById('nav'),b=d.getElementById('burger'),l=d.getElementById('links');
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function s(){nav.classList.toggle('solid',scrollY>40)}
  s();addEventListener('scroll',s,{passive:true});
  b.addEventListener('click',function(){var o=l.classList.toggle('open');b.setAttribute('aria-expanded',o);nav.classList.toggle('solid',o||scrollY>40)});
  l.addEventListener('click',function(e){if(e.target.tagName==='A'){l.classList.remove('open');b.setAttribute('aria-expanded',false)}});
  var r=d.querySelectorAll('.reveal');
  if(reduce||!('IntersectionObserver' in window)){r.forEach(function(e){e.classList.add('in')});}
  else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});r.forEach(function(e){io.observe(e)})}
  /* signature: hero drifts slower than the page while the tide keeps rolling */
  var h=d.querySelector('.hero-img');
  if(h&&!reduce){var t=0;addEventListener('scroll',function(){if(t)return;t=requestAnimationFrame(function(){t=0;if(scrollY<innerHeight)h.style.transform='translateY('+(scrollY*.18)+'px)'})},{passive:true})}
})();
