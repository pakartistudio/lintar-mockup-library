(function(){
  var d=document,r=d.documentElement;r.classList.add('js');
  var b=d.getElementById('burger'),l=d.getElementById('links');
  function t(o){l.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu')}
  b.addEventListener('click',function(){t(!l.classList.contains('open'))});
  l.addEventListener('click',function(e){if(e.target.tagName==='A')t(false)});
  var els=d.querySelectorAll('.reveal,.weave');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    els.forEach(function(e){io.observe(e)});
  }else els.forEach(function(e){e.classList.add('in')});
  d.querySelectorAll('[data-set]').forEach(function(s){s.addEventListener('click',function(){r.setAttribute('data-palette',s.getAttribute('data-set'))})});
})();
