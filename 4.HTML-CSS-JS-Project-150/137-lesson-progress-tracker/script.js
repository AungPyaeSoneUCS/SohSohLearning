let items=['Sample item 1','Sample item 2']; const input=document.getElementById('itemInput'); const list=document.getElementById('list');
function render(){list.innerHTML=items.length?items.map((item,i)=>`<li><span>${item}</span><button class="danger" onclick="removeItem(${i})">Delete</button></li>`).join(''):'<li class="muted">No items yet.</li>';}
function removeItem(i){items.splice(i,1); render();}
document.getElementById('addBtn').onclick=()=>{const v=input.value.trim(); if(!v) return; items.push(v); input.value=''; render();};
input.addEventListener('keydown',e=>{if(e.key==='Enter') document.getElementById('addBtn').click();});
render();