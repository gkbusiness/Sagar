/* Sagar Restaurant — frontend interactions.
   Set RESTAURANT_WHATSAPP below to the restaurant's WhatsApp number
   with country code, digits only (example format: 91XXXXXXXXXX). */
const RESTAURANT_WHATSAPP = "";

const dishes = [
 {id:1,name:"Paneer Butter Masala",category:"north",price:220,veg:true,tag:"HOUSE FAVOURITE",desc:"Soft paneer in a rich, creamy tomato gravy.",image:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=85"},
 {id:2,name:"Dal Makhani",category:"north",price:190,veg:true,tag:"SLOW COOKED",desc:"A comforting classic with a buttery finish.",image:"https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85"},
 {id:3,name:"Veg Biryani",category:"north",price:180,veg:true,tag:"AROMATIC",desc:"Fragrant rice layered with garden-fresh vegetables.",image:"https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=900&q=85"},
 {id:4,name:"Chilli Paneer",category:"chinese",price:210,veg:true,tag:"FULL OF FLAVOUR",desc:"Crisp paneer tossed in a lively Indo-Chinese sauce.",image:"https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=900&q=85"},
 {id:5,name:"Veg Hakka Noodles",category:"chinese",price:160,veg:true,tag:"WOK TOSSED",desc:"Noodles, crunchy vegetables and a savoury wok sauce.",image:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=85"},
 {id:6,name:"Crispy Spring Rolls",category:"snacks",price:130,veg:true,tag:"CRUNCHY",desc:"Golden rolls with a fresh vegetable filling.",image:"https://images.unsplash.com/photo-1548507200-4b7c7f5a6f50?auto=format&fit=crop&w=900&q=85"},
 {id:7,name:"Masala Fries",category:"snacks",price:100,veg:true,tag:"QUICK BITE",desc:"Crispy fries with a lively Indian spice mix.",image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85"},
 {id:8,name:"Fresh Lime Soda",category:"drinks",price:70,veg:true,tag:"REFRESHING",desc:"A bright, bubbly refresher served chilled.",image:"https://images.unsplash.com/photo-1513558161293-cafd765edfd4?auto=format&fit=crop&w=900&q=85"},
 {id:9,name:"Cold Coffee",category:"drinks",price:110,veg:true,tag:"COOL CLASSIC",desc:"Smooth chilled coffee for a little pick-me-up.",image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85"}
];
const heroSlides=[
 {image:"https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=2000&q=90",caption:"A favourite for every kind of day"},
 {image:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=2000&q=90",caption:"Slow moments. Beautiful flavours."},
 {image:"https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=2000&q=90",caption:"Gather around something delicious"}
];
let activeCategory="all",cart={};

const $=s=>document.querySelector(s);
const menuGrid=$("#menuGrid");
const money=n=>"₹"+n.toLocaleString("en-IN");
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2600)}
function renderMenu(){
 const vegOnly=$("#vegOnly").checked;
 const visible=dishes.filter(d=>(activeCategory==="all"||d.category===activeCategory)&&(!vegOnly||d.veg));
 menuGrid.innerHTML=visible.map(d=>`<article class="menu-card" data-id="${d.id}"><div class="dish-image"><img src="${d.image}" alt="${d.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80'"><span class="veg-dot ${d.veg?"":"nonveg"}" title="${d.veg?"Vegetarian":"Non-vegetarian"}"></span></div><div class="dish-info"><div class="dish-meta"><span>${d.tag}</span><span>${d.veg?"VEG":"NON-VEG"}</span></div><h3 class="dish-title">${d.name}</h3><p class="dish-desc">${d.desc}</p><div class="dish-bottom"><strong class="dish-price">${money(d.price)}</strong><button class="add-btn" data-add="${d.id}">＋ Add</button></div></div></article>`).join("")||'<p class="empty-cart">No dishes match this filter.</p>';
}
function updateCart(){
 const entries=Object.entries(cart).filter(([,q])=>q>0);
 const count=entries.reduce((sum,[,q])=>sum+q,0);
 const total=entries.reduce((sum,[id,q])=>sum+dishes.find(d=>d.id===Number(id)).price*q,0);
 $("#cartCount").textContent=count;$("#cartTotal").textContent=money(total);
 $("#cartItems").innerHTML=entries.length?entries.map(([id,q])=>{const d=dishes.find(x=>x.id===Number(id));return `<div class="cart-row"><div><strong>${d.name}</strong><small>${money(d.price)} each · ${money(d.price*q)}</small></div><div class="qty-controls"><button data-qty="${id}" data-change="-1" aria-label="Remove one">−</button><span>${q}</span><button data-qty="${id}" data-change="1" aria-label="Add one">+</button></div></div>`}).join(""):'<div class="empty-cart">Your bag is waiting for something delicious.</div>';
}
function openCart(){ $("#overlay").classList.add("show");$("#cartDrawer").classList.add("open");$("#cartDrawer").setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeCart(){ $("#overlay").classList.remove("show");$("#cartDrawer").classList.remove("open");$("#cartDrawer").setAttribute("aria-hidden","true");document.body.style.overflow=""}
function whatsappUrl(message){
 if(!RESTAURANT_WHATSAPP){toast("WhatsApp number setup pending. Please contact the restaurant directly.");return null}
 return "https://wa.me/"+RESTAURANT_WHATSAPP+"?text="+encodeURIComponent(message);
}
function sendWhatsApp(message){const url=whatsappUrl(message);if(url)window.open(url,"_blank","noopener,noreferrer")}

menuGrid.addEventListener("click",e=>{const btn=e.target.closest("[data-add]");if(!btn)return;const id=Number(btn.dataset.add);cart[id]=(cart[id]||0)+1;updateCart();toast(dishes.find(d=>d.id===id).name+" added to your bag")});
$("#categoryTabs").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;$("#categoryTabs").querySelectorAll("button").forEach(x=>x.classList.toggle("active",x===b));renderMenu()});
$("#vegOnly").addEventListener("change",renderMenu);
$("#cartFab").addEventListener("click",openCart);$("#closeCart").addEventListener("click",closeCart);$("#overlay").addEventListener("click",closeCart);
$("#cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-qty]");if(!b)return;const id=Number(b.dataset.qty);cart[id]=Math.max(0,(cart[id]||0)+Number(b.dataset.change));if(!cart[id])delete cart[id];updateCart()});
$("#sendOrder").addEventListener("click",()=>{const entries=Object.entries(cart).filter(([,q])=>q>0);if(!entries.length){toast("Add something delicious to your bag first.");return}const lines=entries.map(([id,q])=>{const d=dishes.find(x=>x.id===Number(id));return d.name+" × "+q+" — "+money(d.price*q)});const total=entries.reduce((sum,[id,q])=>sum+dishes.find(d=>d.id===Number(id)).price*q,0);sendWhatsApp("Hello Sagar Restaurant! I'd like to enquire about this order:\n\n"+lines.join("\n")+"\n\nEstimated total: "+money(total)+"\n\nPlease confirm availability and pickup details.");});
$("#bookTable").addEventListener("click",()=>$("#bookingDialog").showModal());$("#closeBooking").addEventListener("click",()=>$("#bookingDialog").close());
$("#bookingForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.currentTarget);const message="Hello Sagar Restaurant! I'd like to request a table booking.\n\nName: "+f.get("name")+"\nPhone: "+f.get("phone")+"\nGuests: "+f.get("guests")+"\nDate: "+f.get("date")+"\nTime: "+f.get("time")+"\nNotes: "+(f.get("notes")||"None")+"\n\nPlease confirm my reservation.";const url=whatsappUrl(message);if(url){window.open(url,"_blank","noopener,noreferrer");$("#bookingDialog").close();e.currentTarget.reset()}});
const nav=$("#mainNav");$("#menuToggle").addEventListener("click",()=>{const open=nav.classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(open))});nav.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("open");$("#menuToggle").setAttribute("aria-expanded","false")}});
let slide=0;function showSlide(n){slide=(n+heroSlides.length)%heroSlides.length;const s=heroSlides[slide];$("#heroBg").style.backgroundImage="url('"+s.image+"')";$("#slideCaption").textContent=s.caption;$("#slideCount").textContent=String(slide+1).padStart(2,"0")+" / 0"+heroSlides.length}
$("#heroPrev").addEventListener("click",()=>showSlide(slide-1));$("#heroNext").addEventListener("click",()=>showSlide(slide+1));let slideTimer=setInterval(()=>showSlide(slide+1),6500);$(".hero").addEventListener("mouseenter",()=>clearInterval(slideTimer));$(".hero").addEventListener("mouseleave",()=>{clearInterval(slideTimer);slideTimer=setInterval(()=>showSlide(slide+1),6500)});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
$("#year").textContent=new Date().getFullYear();
renderMenu();updateCart();showSlide(0);
