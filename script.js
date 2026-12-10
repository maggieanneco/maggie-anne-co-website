const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();

/* Lightweight storefront bag. Checkout remains on the individual Square product links until multi-item Square checkout is connected. */
(()=>{
  const toggle=document.querySelector(".shop-cart-toggle");
  const cart=document.querySelector("#shop-cart");
  if(!toggle||!cart)return;
  const count=document.querySelector("#cart-count");
  const items=document.querySelector("#cart-items");
  const subtotal=document.querySelector("#cart-subtotal");
  const close=document.querySelector("#cart-close");
  const bag=new Map();
  const money=value=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(value);
  const render=()=>{
    let quantity=0,total=0;
    items.innerHTML="";
    if(!bag.size){items.innerHTML='<p class="cart-empty">Your bag is waiting for something lovely.</p>';}
    bag.forEach((item,id)=>{
      quantity+=item.quantity;total+=item.price*item.quantity;
      const row=document.createElement("div");row.className="cart-line";
      const label=document.createElement("span");label.textContent=item.name+" × "+item.quantity;
      const right=document.createElement("span");right.textContent=money(item.price*item.quantity);
      const remove=document.createElement("button");remove.type="button";remove.textContent="Remove";remove.setAttribute("aria-label","Remove "+item.name+" from bag");
      remove.addEventListener("click",()=>{bag.delete(id);render();});
      right.append(" ",remove);row.append(label,right);items.append(row);
    });
    count.textContent=quantity;subtotal.textContent=money(total);
  };
  const open=()=>{cart.hidden=false;toggle.setAttribute("aria-expanded","true");};
  const shut=()=>{cart.hidden=true;toggle.setAttribute("aria-expanded","false");};
  toggle.addEventListener("click",()=>cart.hidden?open():shut());
  close.addEventListener("click",shut);
  document.querySelectorAll(".add-to-cart").forEach(button=>button.addEventListener("click",()=>{
    const id=button.dataset.productId;
    const item=bag.get(id)||{name:button.dataset.name,price:Number(button.dataset.price),quantity:0};
    item.quantity+=1;bag.set(id,item);render();open();
  }));
  document.querySelectorAll(".shop-category").forEach(link=>link.addEventListener("click",()=>shut()));
  render();
})();