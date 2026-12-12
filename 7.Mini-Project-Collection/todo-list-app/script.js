
const input=document.getElementById('taskInput');const list=document.getElementById('taskList');const badge=document.getElementById('countBadge');
let tasks=JSON.parse(localStorage.getItem('todo_tasks')||'[]');
function save(){localStorage.setItem('todo_tasks',JSON.stringify(tasks));}
function render(){list.innerHTML=tasks.map((t,i)=>`<li class="${t.done?'done':''}"><span>${t.text}</span><div class="actions"><button class="secondary" data-toggle="${i}">${t.done?'Undo':'Done'}</button><button class="danger" data-del="${i}">Delete</button></div></li>`).join('');badge.textContent=tasks.length+' task'+(tasks.length===1?'':'s');}
function add(){const text=input.value.trim();if(!text)return;tasks.push({text,done:false});input.value='';save();render();}
document.getElementById('addBtn').addEventListener('click',add);
input.addEventListener('keydown',e=>{if(e.key==='Enter')add();});
list.addEventListener('click',e=>{const t=e.target.closest('[data-toggle]');const d=e.target.closest('[data-del]');if(t){tasks[t.dataset.toggle].done=!tasks[t.dataset.toggle].done;save();render();}if(d){tasks.splice(d.dataset.del,1);save();render();}});
render();
