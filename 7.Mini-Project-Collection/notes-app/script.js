
const title=document.getElementById('title');const body=document.getElementById('body');const notesEl=document.getElementById('notes');
let notes=JSON.parse(localStorage.getItem('simple_notes')||'[]');
function saveAll(){localStorage.setItem('simple_notes',JSON.stringify(notes));}
function render(){notesEl.innerHTML=notes.length?notes.map((n,i)=>`<div class="note"><h3>${n.title||'Untitled'}</h3><p>${n.body}</p><button class="danger" data-del="${i}">Delete</button></div>`).join(''):'<p class="muted">No notes yet.</p>';}
document.getElementById('save').addEventListener('click',()=>{const t=title.value.trim();const b=body.value.trim();if(!t&&!b)return;notes.unshift({title:t,body:b});title.value='';body.value='';saveAll();render();});
notesEl.addEventListener('click',e=>{const btn=e.target.closest('[data-del]');if(!btn)return;notes.splice(btn.dataset.del,1);saveAll();render();});
render();
