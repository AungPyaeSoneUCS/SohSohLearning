
const menu=[{id:1,name:'Burger',price:5.5},{id:2,name:'Pizza Slice',price:4},{id:3,name:'Fried Rice',price:6},{id:4,name:'Iced Coffee',price:2.5},{id:5,name:'Salad',price:4.5},{id:6,name:'Noodle Soup',price:5}];
const order=[];const menuEl=document.getElementById('menu');const orderEl=document.getElementById('order');const msg=document.getElementById('msg');
function renderMenu(){menuEl.innerHTML=menu.map(m=>`<div class="food"><h3>${m.name}</h3><p class="muted">$${m.price.toFixed(2)}</p><button data-id="${m.id}">Add</button></div>`).join('');}
function renderOrder(){orderEl.innerHTML=order.map((o,i)=>`<li><span>${o.name}</span><div style="display:flex;gap:8px;align-items:center"><strong>$${o.price.toFixed(2)}</strong><button class="danger" data-i="${i}">X</button></div></li>`).join('')||'<li><span class="muted">No items in order.</span></li>';document.getElementById('total').textContent='Total: $'+order.reduce((s,i)=>s+i.price,0).toFixed(2);} 
menuEl.onclick=e=>{const b=e.target.closest('[data-id]');if(!b)return;order.push(menu.find(x=>x.id==b.dataset.id));msg.textContent='';renderOrder();};
orderEl.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;order.splice(+b.dataset.i,1);renderOrder();};
document.getElementById('place').onclick=()=>{if(!order.length){msg.style.color='#dc2626';msg.textContent='Please add at least one item.';return;}msg.style.color='#059669';msg.textContent='Order placed! Total: $'+order.reduce((s,i)=>s+i.price,0).toFixed(2);order.length=0;renderOrder();};
renderMenu();renderOrder();
