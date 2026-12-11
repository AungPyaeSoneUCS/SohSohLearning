let books=[{title:'The Alchemist',author:'Paulo Coelho',status:'done'},{title:'Clean Code',author:'Robert C. Martin',status:'reading'}];
const title=document.getElementById('title'); const author=document.getElementById('author'); const status=document.getElementById('status'); const list=document.getElementById('books');
function render(){list.innerHTML=books.length?books.map((b,i)=>`<li><span><strong>${b.title}</strong> <span class="muted">by ${b.author}</span> <span class="badge">${b.status}</span></span><button class="danger" onclick="removeBook(${i})">Remove</button></li>`).join(''):'<li class="muted">No books yet.</li>';}
function removeBook(i){books.splice(i,1); render();}
document.getElementById('addBtn').onclick=()=>{ if(!title.value.trim()||!author.value.trim()) return; books.push({title:title.value.trim(),author:author.value.trim(),status:status.value}); title.value=''; author.value=''; render(); };
render();