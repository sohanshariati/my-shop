let cart = JSON.parse(localStorage.getItem('myShopCart')||'[]');
const $ = id => document.getElementById(id);
const productsEl=$('products'), emptyEl=$('empty');

function categories(){
  const cats=[...new Set(loadProducts().map(p=>p.category).filter(Boolean))];
  $('categoryFilter').innerHTML='<option value="">همه دسته‌ها</option>'+cats.map(c=>`<option>${esc(c)}</option>`).join('');
}
function render(){
  const q=$('search').value.trim(), cat=$('categoryFilter').value;
  const list=loadProducts().filter(p=>(!cat||p.category===cat)&&(!q||p.name.includes(q)||(p.desc||'').includes(q)));
  productsEl.innerHTML=list.map(p=>`
    <article class="card">
      <img src="${esc(p.img)||'https://picsum.photos/seed/p'+p.id+'/600/400'}" alt="${esc(p.name)}" onerror="this.src='https://picsum.photos/seed/p${p.id}/600/400'">
      <div class="body">
        <h3>${esc(p.name)}</h3><p>${esc(p.desc||'')}</p>
        <p><span class="price">${fmt(p.price)}</span>${p.oldPrice?`<span class="old">${fmt(p.oldPrice)}</span>`:''}</p>
        <p>${p.stock>0?`موجود: ${p.stock}`:'<span class="error">ناموجود</span>'}</p>
        <button class="btn" ${p.stock<=0?'disabled':''} onclick="addToCart(${p.id})">افزودن به سبد 🛒</button>
      </div>
    </article>`).join('');
  emptyEl.hidden=list.length>0;
}
function saveCart(){ localStorage.setItem('myShopCart',JSON.stringify(cart)); }
function addToCart(id){
  const p=loadProducts().find(x=>x.id===id), item=cart.find(x=>x.id===id);
  if(item){ if(item.qty>=p.stock) return alert('موجودی کافی نیست'); item.qty++; } else cart.push({id,qty:1});
  saveCart(); renderCart();
}
function changeQty(id,d){
  const item=cart.find(x=>x.id===id); if(!item) return;
  item.qty+=d; if(item.qty<=0) cart=cart.filter(x=>x.id!==id); saveCart(); renderCart();
}
function renderCart(){
  const products=loadProducts();
  $('cartCount').textContent=cart.reduce((s,i)=>s+i.qty,0);
  $('cartEmpty').style.display=cart.length?'none':'block';
  let total=0;
  $('cartItems').innerHTML=cart.map(i=>{
    const p=products.find(x=>x.id===i.id); if(!p) return '';
    total+=p.price*i.qty;
    return `<div class="item"><span>${esc(p.name)}<br><small>${fmt(p.price)} × ${i.qty}</small></span>
      <span><button onclick="changeQty(${i.id},1)">＋</button> <button onclick="changeQty(${i.id},-1)">－</button></span></div>`;
  }).join('');
  $('cartTotal').textContent=fmt(total);
}
function checkout(){
  if(!cart.length) return alert('سبد خرید خالی است');
  const name=prompt('نام شما:'), phone=prompt('شماره تماس:');
  if(!name||!phone) return;
  const products=loadProducts(); let total=0;
  cart.forEach(i=>{ const p=products.find(x=>x.id===i.id); p.stock=Math.max(0,p.stock-i.qty); total+=p.price*i.qty; });
  saveProducts(products);
  const orders=loadOrders(); orders.push({id:Date.now(),name,phone,items:JSON.parse(JSON.stringify(cart)),total,date:new Date().toLocaleString('fa-IR')}); saveOrders(orders);
  cart=[]; saveCart(); render(); renderCart(); $('cartDrawer').hidden=true;
  alert('✅ سفارش شما ثبت شد. ممنون از خریدتان!');
}
$('search').addEventListener('input',render);
$('categoryFilter').addEventListener('change',render);
$('cartBtn').onclick=()=>$('cartDrawer').hidden=false;
$('closeCart').onclick=()=>$('cartDrawer').hidden=true;
$('checkoutBtn').onclick=checkout;
categories(); render(); renderCart();
