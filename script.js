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