
let items=JSON.parse(localStorage.getItem('wishlist_items')||'[]');const list=document.getElementById('list');
function save(){localStorage.setItem('wishlist_items',JSON.stringify(items));}
function render(){list.innerHTML=items.map((it,i)=>`<li><span>${it.name}</span><div style="display:flex;gap:8px;align-items:center"><strong>$${it.price.toFixed(2)}</strong><button class="danger" data-i="${i}">Remove</button></div></li>`).join('')||'<li><span class="muted">No items yet.</span></li>';document.getElementById('total').textContent='Total: $'+items.reduce((s,i)=>s+i.price,0).toFixed(2);} 
document.getElementById('add').onclick=()=>{const name=document.getElementById('name').value.trim();const price=parseFloat(document.getElementById('price').value);if(!name||isNaN(price))return;items.push({name,price});document.getElementById('name').value='';document.getElementById('price').value='';save();render();};
list.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;items.splice(+b.dataset.i,1);save();render();};render();
