
const orders=[{id:'#1001',name:'Aung Aung',status:'Delivered'},{id:'#1002',name:'Su Su',status:'Pending'},{id:'#1003',name:'Min Min',status:'Shipped'},{id:'#1004',name:'Hla Hla',status:'Delivered'}];
document.getElementById('orders').innerHTML=orders.map(o=>`<li><span>${o.id} - ${o.name}</span><span class="badge">${o.status}</span></li>`).join('');
let tasks=['Review orders','Update products','Reply to messages'];
const tasksEl=document.getElementById('tasks');
function render(){tasksEl.innerHTML=tasks.map((t,i)=>`<li><span>${t}</span><button class="danger" data-i="${i}">Done</button></li>`).join('')||'<li><span class="muted">No tasks.</span></li>';}
document.getElementById('add').onclick=()=>{const v=document.getElementById('task').value.trim();if(!v)return;tasks.push(v);document.getElementById('task').value='';render();};
tasksEl.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;tasks.splice(+b.dataset.i,1);render();};render();
