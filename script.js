// IMPORTANT: Add your store WhatsApp number below before accepting real orders.
// Use country code + number with digits only, e.g. 923001234567 (no +, spaces or dashes).
const STORE_WHATSAPP_NUMBER = "923157198047";

const products = [
  {id:9,name:"Striped Zip-Collar Polo",category:"men",price:0,tag:"MEN",image:"assets/striped-zip-polo.webp"},
  {id:1,name:"The Essential Blazer",category:"men",price:8490,tag:"MEN",image:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80"},
  {id:2,name:"The Modern Classic",category:"women",price:6990,tag:"WOMEN",image:"https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=700&q=80"},
  {id:3,name:"Everyday Structure",category:"men",price:5290,tag:"MEN",image:"https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=700&q=80"},
  {id:4,name:"The Evening Edit",category:"women",price:9290,tag:"WOMEN",image:"https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=80"},
  {id:5,name:"Refined Essentials",category:"men",price:4590,tag:"MEN",image:"https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=700&q=80"},
  {id:6,name:"Soft Tailoring",category:"women",price:7890,tag:"WOMEN",image:"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=80"},
  {id:7,name:"The Signature Shirt",category:"men",price:3990,tag:"MEN",image:"https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=700&q=80"},
  {id:8,name:"Modern Minimal",category:"women",price:6490,tag:"WOMEN",image:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=700&q=80"}
];
let cart = JSON.parse(localStorage.getItem("amaanCart") || "[]");
const money = n => "Rs. " + Number(n).toLocaleString("en-PK");
const productGrid = document.getElementById("productGrid");

function renderProducts(filter="all"){
  productGrid.innerHTML = products.filter(p=>filter==="all"||p.category===filter).map(p=>`
    <article class="product-card">
      <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
      <div class="product-info"><div class="product-meta"><strong>${p.name}</strong><span>${money(p.price)}</span></div>
      <div class="product-category">${p.tag} · SAMPLE PRODUCT</div>
      <button class="add-button" onclick="addToCart(${p.id})">ADD TO BAG +</button></div>
    </article>`).join("");
}
function saveCart(){localStorage.setItem("amaanCart",JSON.stringify(cart));renderCart();}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();openCart();}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();}
function removeItem(id){cart=cart.filter(x=>x.id!==id);saveCart();}
function total(){return cart.reduce((sum,x)=>sum+products.find(p=>p.id===x.id).price*x.qty,0);}
function renderCart(){
  document.getElementById("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
  document.getElementById("subtotal").textContent=money(total());
  document.getElementById("checkoutTotal").textContent=money(total());
  const target=document.getElementById("cartItems");
  if(!cart.length){target.innerHTML='<p class="empty">Your bag is currently empty.</p>';return;}
  target.innerHTML=cart.map(x=>{const p=products.find(z=>z.id===x.id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><strong>${p.name}</strong><small>${money(p.price)}</small><div class="qty"><button onclick="changeQty(${p.id},-1)">−</button><span>${x.qty}</span><button onclick="changeQty(${p.id},1)">+</button></div></div><button class="remove" onclick="removeItem(${p.id})">REMOVE</button></div>`}).join("");
}
function openCart(){document.getElementById("cartDrawer").classList.add("show");document.getElementById("overlay").classList.add("show");}
function closeCart(){document.getElementById("cartDrawer").classList.remove("show");document.getElementById("overlay").classList.remove("show");}
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");renderProducts(btn.dataset.filter);}));
document.getElementById("cartOpen").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closeCart);
document.getElementById("overlay").addEventListener("click",closeCart);
document.getElementById("checkoutOpen").addEventListener("click",()=>{
  if(!cart.length){alert("Your shopping bag is empty.");return;}
  closeCart();document.getElementById("checkoutModal").classList.add("show");
});
document.getElementById("checkoutClose").addEventListener("click",()=>document.getElementById("checkoutModal").classList.remove("show"));
document.getElementById("checkoutForm").addEventListener("submit",e=>{
  e.preventDefault();
  if(!cart.length){alert("Your shopping bag is empty.");return;}
  const data=new FormData(e.target);
  const lines=cart.map(x=>{const p=products.find(z=>z.id===x.id);return `• ${p.name} x ${x.qty} — ${money(p.price*x.qty)}`;}).join("\n");
  const message=`NEW ORDER — AMAAN COLLECTION\n\n${lines}\n\nTOTAL: ${money(total())}\n\nCUSTOMER: ${data.get("name")}\nPHONE: ${data.get("phone")}\nADDRESS: ${data.get("address")}\nNOTE: ${data.get("note")||"None"}`;
  const output=document.getElementById("checkoutMessage");
  if(STORE_WHATSAPP_NUMBER){
    const url=`https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    output.innerHTML=`Your order summary is ready. <a href="${url}" target="_blank" rel="noopener">Continue to WhatsApp to send your order ↗</a>`;
  }else{
    output.textContent="Your order summary is ready, but the store WhatsApp number has not been set yet. The store owner must add STORE_WHATSAPP_NUMBER in script.js before customers can send orders.";
  }
});
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
