
let items=JSON.parse(localStorage.getItem('expenses')||'[]');
const list=document.getElementById('list');
function save(){localStorage.setItem('expenses',JSON.stringify(items));}
function render(){list.innerHTML=items.map((it,idx)=>`<li><span>${it.desc}</span><div class="actions" style="display:flex;gap:8px;align-items:center"><strong style="color:${it.amount>=0?'#059669':'#dc2626'}">${it.amount>=0?'+':''}$${Math.abs(it.amount).toFixed(2)}</strong><button class="danger" data-del="${idx}">X</button></div></li>`).join('');const income=items.filter(i=>i.amount>0).reduce((s,i)=>s+i.amount,0);const expense=items.filter(i=>i.amount<0).reduce((s,i)=>s+i.amount,0);document.getElementById('income').textContent='$'+income.toFixed(2);document.getElementById('expense').textContent='$'+Math.abs(expense).toFixed(2);document.getElementById('balance').textContent='$'+(income+expense).toFixed(2);}
document.getElementById('add').addEventListener('click',()=>{const desc=document.getElementById('desc').value.trim();const amount=parseFloat(document.getElementById('amount').value);if(!desc||isNaN(amount)||amount===0)return;items.unshift({desc,amount});document.getElementById('desc').value='';document.getElementById('amount').value='';save();render();});
list.addEventListener('click',e=>{const b=e.target.closest('[data-del]');if(!b)return;items.splice(b.dataset.del,1);save();render();});
render();
