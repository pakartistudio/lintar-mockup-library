(function(){
var b=document.querySelector('.burger'),m=document.getElementById('menu');
b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
m.addEventListener('click',function(e){if(e.target.tagName==='A'){m.classList.remove('open');b.setAttribute('aria-expanded',false)}});
var els=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}else els.forEach(function(e){e.classList.add('in')});
var bag=[],out=document.getElementById('bag');
document.querySelectorAll('.add').forEach(function(btn){btn.addEventListener('click',function(){var i=btn.dataset.item,k=bag.indexOf(i);if(k<0){bag.push(i);btn.classList.add('added');btn.textContent='Added'}else{bag.splice(k,1);btn.classList.remove('added');btn.textContent='+ Add'}out.textContent=bag.length?bag.join(', '):'nothing yet'})});
})();
