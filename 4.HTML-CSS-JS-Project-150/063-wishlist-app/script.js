const products=[{id:1,name:'T-Shirt',price:15},{id:2,name:'Jeans',price:35},{id:3,name:'Shoes',price:50},{id:4,name:'Hat',price:12}];
let cart=[];
const productsEl=document.getElementById('products');
const cartList=document.getElementById('cartList');
const totalEl=document.getElementById('total');
function renderProducts(){productsEl.innerHTML=products.map(p=>`<div class="panel"><h3>${p.name}</h3><p class="muted">$ ${p.price.toFixed(2)}</p><button onclick="addToCart(${p.id})">Add to Cart</button></div>`).join('');}
function addToCart(id){const p=products.find(x=>x.id===id);const item=cart.find(x=>x.id===id); if(item){item.qty++;} else {cart.push({...p,qty:1});} renderCart();}
function removeItem(id){cart=cart.filter(x=>x.id!==id); renderCart();}
function renderCart(){cartList.innerHTML=cart.length?cart.map(i=>`<li><span>${i.name} x ${i.qty} - $${(i.price*i.qty).toFixed(2)}</span><button class="danger" onclick="removeItem(${i.id})">Remove</button></li>`).join(''):'<li class="muted">Cart is empty</li>'; const total=cart.reduce((s,i)=>s+i.price*i.qty,0); totalEl.textContent=total.toFixed(2);}
document.getElementById('clearCart').onclick=()=>{cart=[];renderCart();};
renderProducts(); renderCart();