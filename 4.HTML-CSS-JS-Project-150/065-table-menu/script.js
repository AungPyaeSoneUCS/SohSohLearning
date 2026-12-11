const menu=[{id:1,name:'Fried Rice',price:4.5},{id:2,name:'Noodle Soup',price:3.5},{id:3,name:'Chicken Curry',price:5.5},{id:4,name:'Salad',price:2.5},{id:5,name:'Iced Tea',price:1.5},{id:6,name:'Coffee',price:2}];
let order=[];
const menuEl=document.getElementById('menu'); const orderEl=document.getElementById('order'); const totalEl=document.getElementById('total'); const msg=document.getElementById('msg');
function renderMenu(){menuEl.innerHTML=menu.map(m=>`<div class="panel"><h3>${m.name}</h3><p>$${m.price.toFixed(2)}</p><button onclick="add(${m.id})">Add</button></div>`).join('');}
function add(id){const m=menu.find(x=>x.id===id); const it=order.find(x=>x.id===id); if(it) it.qty++; else order.push({...m,qty:1}); render();}
function removeItem(id){order=order.filter(x=>x.id!==id); render();}
function render(){orderEl.innerHTML=order.length?order.map(i=>`<li><span>${i.name} x ${i.qty}</span><span>$${(i.price*i.qty).toFixed(2)} <button class="danger" onclick="removeItem(${i.id})">X</button></span></li>`).join(''):'<li class="muted">No items selected</li>'; totalEl.textContent=order.reduce((s,i)=>s+i.price*i.qty,0).toFixed(2);} 
document.getElementById('submitOrder').onclick=()=>{const t=document.getElementById('tableNo').value; if(!order.length){msg.textContent='Please add items first.';return;} msg.textContent='Order submitted for Table '+t+' ('+order.length+' items).'; order=[]; render();};
document.getElementById('clearOrder').onclick=()=>{order=[]; msg.textContent=''; render();};
renderMenu(); render();