(function(){
var b=document.querySelector('.burger'),m=document.getElementById('menu');
b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
m.addEventListener('click',function(e){if(e.target.tagName==='A'){m.classList.remove('open');b.setAttribute('aria-expanded',false)}});
var bag=[],price={},outs=[document.getElementById('bag'),document.getElementById('bag2')],tot=document.getElementById('tot');
function render(){var t=0,s=bag.length?bag.join(', '):'nothing yet';bag.forEach(function(n){t+=price[n]});outs.forEach(function(o){if(o)o.textContent=s});tot.textContent='$'+t}
function toggle(n,p,btn){var k=bag.indexOf(n);price[n]=p;if(k<0){bag.push(n);if(btn){btn.classList.add('added');btn.textContent='Added'}}else{bag.splice(k,1);if(btn){btn.classList.remove('added');btn.textContent='+ Add'}}render()}
document.querySelectorAll('.add').forEach(function(btn){btn.addEventListener('click',function(){toggle(btn.dataset.item,+btn.dataset.price,btn)})});
var cb=document.querySelector('.cb');
function cbCalc(){var t=0,n=[];cb.querySelectorAll('input:checked').forEach(function(i){t+=+i.value;if(i.dataset.n)n.push(i.dataset.n)});document.getElementById('cb-sum').textContent=n.join(' + ');document.getElementById('cb-tot').textContent='$'+t;return{n:n.join(' + '),t:t}}
cb.addEventListener('change',cbCalc);cbCalc();
document.getElementById('cb-add').addEventListener('click',function(){var c=cbCalc(),k='Combo: '+c.n;if(bag.indexOf(k)<0)toggle(k,c.t,null);var x=this;x.textContent='Added to bag';setTimeout(function(){x.textContent='Add combo to bag'},1500)});
})();
