let items=[{title:'GitHub Profile Finder UI Item 1',desc:'This is a sample item.'},{title:'GitHub Profile Finder UI Item 2',desc:'You can search and add more.'},{title:'GitHub Profile Finder UI Item 3',desc:'Built with HTML, CSS, and JS.'}];
const itemsEl=document.getElementById('items'); const search=document.getElementById('search');
function render(){ const q=search.value.toLowerCase(); const filtered=items.filter(i=>i.title.toLowerCase().includes(q)||i.desc.toLowerCase().includes(q)); itemsEl.innerHTML=filtered.map((i,idx)=>`<div class="panel"><h3>${i.title}</h3><p class="muted">${i.desc}</p><button class="danger" onclick="removeItem(${idx})">Remove</button></div>`).join('') || '<p class="muted">No items found.</p>'; }
function removeItem(idx){ items.splice(idx,1); render(); }
document.getElementById('addBtn').onclick=()=>{ items.push({title:'GitHub Profile Finder UI Item '+(items.length+1), desc:'Newly added item.'}); render(); };
search.oninput=render; render();