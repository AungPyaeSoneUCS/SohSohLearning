const menu=[{id:1,name:'Burger',price:5},{id:2,name:'Pizza',price:8},{id:3,name:'Fries',price:3},{id:4,name:'Coffee',price:2.5},{id:5,name:'Tea',price:1.5},{id:6,name:'Cake',price:4}];
let order=[];
const menuEl=document.getElementById('menu'); const body=document.getElementById('orderBody'); const totalEl=document.getElementById('total'); const receipt=document.getElementById('receipt');
function renderMenu(){menuEl.innerHTML=menu.map(m=>`<div class="panel"><h3>${m.name}</h3><p>$${m.price.toFixed(2)}</p><button onclick="add(${m.id})">Add</button></div>`).join('');}
function add(id){const m=menu.find(x=>x.id===id); const it=order.find(x=>x.id===id); if(it) it.qty++; else order.push({...m,qty:1}); renderOrder();}
function removeItem(id){order=order.filter(x=>x.id!==id); renderOrder();}
function renderOrder(){body.innerHTML=order.length?order.map(i=>`<tr><td>${i.name}</td><td>${i.qty}</td><td>$${(i.price*i.qty).toFixed(2)}</td><td><button class="danger" onclick="removeItem(${i.id})">X</button></td></tr>`).join(''):'<tr><td colspan="4" class="muted">No items</td></tr>'; totalEl.textContent=order.reduce((s,i)=>s+i.price*i.qty,0).toFixed(2);} 
document.getElementById('payBtn').onclick=()=>{ if(!order.length){receipt.textContent='No order to pay.';return;} let t=order.reduce((s,i)=>s+i.price*i.qty,0); receipt.textContent='RECEIPT\n-------------------\n'+order.map(i=>`${i.name} x${i.qty}  $${(i.price*i.qty).toFixed(2)}`).join('\n')+'\n-------------------\nTOTAL: $'+t.toFixed(2)+'\nThank you!'; order=[]; renderOrder();};
document.getElementById('clearBtn').onclick=()=>{order=[];receipt.textContent='';renderOrder();};
renderMenu(); renderOrder();