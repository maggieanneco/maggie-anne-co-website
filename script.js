const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();

const params=new URLSearchParams(window.location.search);
const category=params.get("category")||"all";
const categoryDetails={
  all:{title:"Shop all designs.",heading:"All the little things.",description:"Thoughtful digital designs for celebrations, big days, and all the happy little moments in between."},
  birthday:{title:"Birthdays.",heading:"Birthday designs.",description:"Invitations and details for another trip around the sun."},
  bridal:{title:"Bridal & bachelorette.",heading:"For the celebrations before “I do.”",description:"Pretty details for showers, bachelorettes, and all the festivities leading up to the big day."},
  baby:{title:"Baby showers.",heading:"A little something for baby.",description:"Sweet invitations and little details for celebrating a brand-new arrival."},
  wedding:{title:"Weddings & stationery.",heading:"The big day.",description:"Thoughtful paper details for weddings, celebrations, and everything in between."},
  holiday:{title:"Holiday & seasonal.",heading:"A little seasonal magic.",description:"Festive invitations and printables for the seasons and traditions you look forward to."},
  everyday:{title:"Everyday.",heading:"For the everyday.",description:"Planners, printables, and thoughtful tools for real life."},
  custom:{title:"Custom designs.",heading:"Made just for you.",description:"Have something specific in mind? Let’s create a design around your idea."}
};
const listing=document.querySelector(".product-listing-page");
if(listing){
  const details=categoryDetails[category]||categoryDetails.all;
  const title=document.querySelector("#listing-title");
  const desc=document.querySelector("#listing-description");
  const heading=document.querySelector("#results-heading");
  const count=document.querySelector("#results-count");
  const empty=document.querySelector("#no-products");
  if(title)title.innerHTML=category==="all"?'Shop <span class="script-accent">all designs.</span>':'Shop <span class="script-accent">'+details.title+'</span>';
  if(desc)desc.textContent=details.description;
  if(heading)heading.textContent=details.heading;
  document.querySelectorAll("[data-filter]").forEach(link=>{
    const active=link.dataset.filter===category||(!categoryDetails[category]&&link.dataset.filter==="all");
    if(active)link.setAttribute("aria-current","page");else link.removeAttribute("aria-current");
  });
  const cards=[...document.querySelectorAll("[data-category]")];
  let visible=0;
  cards.forEach(card=>{const show=category==="all"||card.dataset.category===category;card.hidden=!show;if(show)visible++;});
  if(count)count.textContent=visible+" "+(visible===1?"design":"designs");
  if(empty)empty.hidden=visible!==0;
}

const CART_KEY="maggieAnneCoCart";
const catalog={
  "two-groovy":{
    id:"two-groovy",
    name:"Two Groovy – 2nd Birthday Invitation",
    category:"Birthdays",
    price:4,
    image:"assets/Two%20Groovy.png",
    checkoutUrl:"https://square.link/u/FM2YT6lg"
  }
};
function readCart(){
  try{
    const saved=JSON.parse(localStorage.getItem(CART_KEY)||"[]");
    return Array.isArray(saved)?saved.filter(item=>catalog[item.id]&&Number.isInteger(item.quantity)&&item.quantity>0):[];
  }catch(error){return [];}
}
function writeCart(cart){
  localStorage.setItem(CART_KEY,JSON.stringify(cart));
  updateCartCounts();
}
function updateCartCounts(){
  const count=readCart().reduce((sum,item)=>sum+item.quantity,0);
  document.querySelectorAll(".cart-count").forEach(el=>el.textContent=String(count));
}
function money(value){return new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(value);}
document.querySelectorAll("[data-add-to-cart]").forEach(button=>{
  button.addEventListener("click",()=>{
    const id=button.dataset.addToCart;
    if(!catalog[id])return;
    const cart=readCart();
    const existing=cart.find(item=>item.id===id);
    if(existing)existing.quantity+=1;else cart.push({id,quantity:1});
    writeCart(cart);
    const original=button.textContent;
    button.textContent="Added to Cart ✓";
    button.classList.add("added-to-cart");
    window.setTimeout(()=>{button.textContent=original;button.classList.remove("added-to-cart");},1600);
  });
});
updateCartCounts();

const cartItems=document.querySelector("#cart-items");
if(cartItems){
  const empty=document.querySelector("#cart-empty");
  const summary=document.querySelector("#cart-summary");
  const subtotal=document.querySelector("#cart-subtotal");
  const checkout=document.querySelector("#cart-checkout");
  function renderCart(){
    const cart=readCart();
    cartItems.innerHTML="";
    const total=cart.reduce((sum,item)=>sum+catalog[item.id].price*item.quantity,0);
    if(empty)empty.hidden=cart.length>0;
    if(summary)summary.hidden=cart.length===0;
    if(subtotal)subtotal.textContent=money(total);
    cart.forEach(item=>{
      const product=catalog[item.id];
      const row=document.createElement("article");
      row.className="cart-line-item";
      const image=document.createElement("img");
      image.src=product.image;image.alt=product.name;
      const copy=document.createElement("div");copy.className="cart-line-copy";
      const category=document.createElement("p");category.className="eyebrow";category.textContent=product.category;
      const name=document.createElement("h2");name.textContent=product.name;
      const price=document.createElement("p");price.className="cart-line-price";price.textContent=money(product.price)+" each";
      const quantity=document.createElement("p");quantity.className="cart-line-quantity";quantity.textContent="Quantity: "+item.quantity;
      const remove=document.createElement("button");remove.type="button";remove.className="cart-remove-button";remove.textContent="Remove";
      remove.addEventListener("click",()=>{writeCart(readCart().filter(entry=>entry.id!==item.id));renderCart();});
      copy.append(category,name,price,quantity,remove);row.append(image,copy);cartItems.append(row);
    });
    if(checkout){
      checkout.href=cart.length===1&&cart[0].id==="two-groovy"&&cart[0].quantity===1?catalog["two-groovy"].checkoutUrl:"https://square.link/u/FM2YT6lg";
      checkout.setAttribute("aria-disabled",cart.length!==1||cart[0].quantity!==1?"true":"false");
      checkout.classList.toggle("checkout-not-ready",cart.length!==1||cart[0].quantity!==1);
      checkout.textContent=cart.length===1&&cart[0].quantity===1?"Continue to Checkout":"Checkout setup needed";
    }
  }
  renderCart();
  if(checkout)checkout.addEventListener("click",event=>{
    const cart=readCart();
    if(cart.length!==1||cart[0].quantity!==1){
      event.preventDefault();
      alert("This Square payment link currently supports one copy of this product per checkout. Multi-item checkout is coming with the full store checkout setup.");
    }
  });
}
