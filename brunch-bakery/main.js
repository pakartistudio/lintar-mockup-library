(function(){
var d=document,r=d.documentElement;r.classList.add('js');
var b=d.getElementById('burger'),l=d.getElementById('links');
b.addEventListener('click',function(){var o=l.classList.toggle('open');b.setAttribute('aria-expanded',o)});
l.addEventListener('click',function(e){if(e.target.tagName==='A'){l.classList.remove('open');b.setAttribute('aria-expanded',false)}});
var els=[].slice.call(d.querySelectorAll('.reveal'));
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}else els.forEach(function(e){e.classList.add('in')});
var tabs=[].slice.call(d.querySelectorAll('.clock button')),slots=[].slice.call(d.querySelectorAll('.slot'));
tabs.forEach(function(t){t.addEventListener('click',function(){tabs.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-selected',false)});t.classList.add('on');t.setAttribute('aria-selected',true);slots.forEach(function(s){s.classList.toggle('show',s.dataset.s===t.dataset.t)})})});
var f=d.getElementById('bookForm');f.addEventListener('submit',function(e){e.preventDefault();d.getElementById('ok').hidden=false});
})();
