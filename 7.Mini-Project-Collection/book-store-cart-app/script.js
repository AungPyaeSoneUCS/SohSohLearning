
const books=[{id:1,title:'HTML Basics',price:15},{id:2,title:'CSS Mastery',price:18},{id:3,title:'JavaScript Guide',price:22},{id:4,title:'Web Projects',price:25}];
const cart=[];const booksEl=document.getElementById('books');const cartEl=document.getElementById('cart');
function renderBooks(){booksEl.innerHTML=books.map(b=>`<div class="book"><h3>${b.title}</h3><p class="muted">$${b.price.toFixed(2)}</p><button data-id="${b.id}">Add to Cart</button></div>`).join('');}
function renderCart(){cartEl.innerHTML=cart.map((c,i)=>`<li><span>${c.title}</span><div style="display:flex;gap:8px;align-items:center"><strong>$${c.price.toFixed(2)}</strong><button class="danger" data-r="${i}">Remove</button></div></li>`).join('')||'<li><span class="muted">Cart is empty.</span></li>';document.getElementById('total').textContent='Total: $'+cart.reduce((s,i)=>s+i.price,0).toFixed(2);}
booksEl.onclick=e=>{const b=e.target.closest('[data-id]');if(!b)return;const book=books.find(x=>x.id==b.dataset.id);cart.push(book);renderCart();};
cartEl.onclick=e=>{const b=e.target.closest('[data-r]');if(!b)return;cart.splice(+b.dataset.r,1);renderCart();};
renderBooks();renderCart();
