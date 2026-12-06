
// غيّر الرقم ده لرقم الواتساب بتاعك بالصيغة الدولية من غير + (مثال الشكل: 20XXXXXXXXXX)
const WHATSAPP = "201090578646";

// الصور من Unsplash وهي أمثلة. بدّلها بصور منتجاتك: img:"images/watch1.jpg"
// الأسعار والأسماء كمان أمثلة
const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=75`;
const products = [
  ["Classic Steel","men",1500,"1629581678313-36cf745a9af9"],
  ["Heritage","men",1400,"1524592094714-0f0654e20314"],
  ["Duo Tone","men",1650,"1623998021661-dc7555b2213d"],
  ["Royal Blue","men",1800,"1619134778706-7015533a6150"],
  ["Black Leather","men",1200,"1616928231359-fc8b7e244c3b"],
  ["Gold Night","men",1750,"1623998021450-85c29c644e0d"],
  ["Pearl Gold","women",1350,"1604242692760-2f7b0c26856d"],
  ["Golden Hour","women",1300,"1451290337906-ac938fc89bce"],
  ["Rose Charm","women",1450,"1751437774882-deeea4352018"],
  ["Crystal","women",1900,"1751437761644-460ae92e34c9"],
  ["Mix Elegance","women",1250,"1590736969955-71cc94801759"],
  ["Gold Link","women",1380,"1451477334999-a9321157a431"],
  ["LED Black","sport",650,"1575311373937-040b8e1fd5b6"],
  ["Retro Digital","sport",750,"1761284976242-d55d1e339805"],
  ["Dark Face","sport",990,"1660844817855-3ecc7ef21f12"]
].map(([name,cat,price,photo],i)=>({id:i+1,name,cat,price,img:U(photo)}));
const catNames={men:"رجالي",women:"حريمي",sport:"رياضي"};

// صورة بديلة لو الصورة ما حملتش
const FALLBACK="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#23252b"/><text x="50" y="54" text-anchor="middle" font-size="12" fill="#c9a24b">TIMEORA</text></svg>');
document.addEventListener("error",e=>{ if(e.target.tagName==="IMG" && e.target.src!==FALLBACK) e.target.src=FALLBACK; },true);

const $ = id => document.getElementById(id);

// الترجمة: النص العربي هو المفتاح، وقدامه الإنجليزي
const EN = {
"TIMEORA | ساعات":"TIMEORA | Watches","الرئيسية":"Home","الساعات":"Watches","مميزاتنا":"Why us","الأسئلة":"FAQ","تواصل معنا":"Contact us",
"السلة (":"Cart (","وقتك له":"Your time has","قيمة":"value","البسه بشياكة":"Wear it in style",
"ساعات TIMEORA بتصميمات أنيقة تناسب الشغل والخروج والرياضة.":"TIMEORA watches: elegant designs for work, going out and sport.",
"تسوق دلوقتي":"Shop now","الأقسام":"Categories","تشكيلة الساعات":"Our collection","الكل":"All","رجالي":"Men","حريمي":"Women","رياضي":"Sport","المفضلة ♥":"Favorites ♥",
"دور على ساعة...":"Search for a watch...","الترتيب الافتراضي":"Default order","السعر: من الأقل":"Price: low to high","السعر: من الأعلى":"Price: high to low",
"تصميم أنيق":"Elegant design","موديلات متنوعة تليق على كل ستايل.":"A variety of models to match every style.",
"طلب سهل":"Easy ordering","اختار ساعتك وابعت الطلب على واتساب.":"Pick your watch and send the order on WhatsApp.",
"خدمة عملاء":"Customer service","ابعتلنا أي سؤال وإحنا معاك.":"Send us any question, we're here for you.",
"أسئلة شائعة":"Frequently asked questions","إزاي أطلب؟":"How do I order?",
"ضيف الساعة للسلة، اكتب بياناتك، وابعت الطلب على واتساب.":"Add the watch to your cart, enter your details and send the order on WhatsApp.",
"الشحن بياخد قد إيه وبكام؟":"How long does shipping take and what does it cost?",
"بنأكدلك مدة الشحن وتكلفته على واتساب حسب محافظتك.":"We confirm shipping time and cost on WhatsApp based on your governorate.",
"ينفع أستبدل الساعة؟":"Can I exchange a watch?","ابعتلنا قبل الطلب وهنوضحلك سياسة الاستبدال.":"Message us before ordering and we'll explain the exchange policy.",
"اسمك":"Your name","رسالتك":"Your message","إرسال على واتساب":"Send on WhatsApp","— كل الحقوق محفوظة":"— All rights reserved","TIMEORA — كل الحقوق محفوظة":"TIMEORA — All rights reserved",
"سلة المشتريات":"Shopping cart","إغلاق":"Close","الإجمالي:":"Total:","ج.م":"EGP","الاسم":"Name","رقم الموبايل":"Mobile number","العنوان":"Address",
"إتمام الطلب على واتساب":"Checkout on WhatsApp","أضف للسلة":"Add to cart","تفاصيل":"Details","المفضلة":"Favorite","القسم:":"Category:",
"مفيش ساعات هنا لسه":"No watches here yet","السلة فاضية":"Your cart is empty","اكتب الاسم والموبايل والعنوان":"Please enter your name, mobile and address",
"ضيف رقم الواتساب في الكود الأول (متغير WHATSAPP)":"Add your WhatsApp number in the code first (WHATSAPP variable)",
"طلب جديد من TIMEORA:":"New order from TIMEORA:","الموبايل":"Mobile","أنا":"I am","☀️ نهاري":"☀️ Light","🌙 ليلي":"🌙 Dark",
"ساعة على قماش أسود":"Watch on black cloth","بحث":"Search","ترتيب":"Sort"
};
let lang="ar";
try { lang = localStorage.getItem("timeoraLang")||"ar"; } catch(e) {}
const tr = a => lang==="en" ? (EN[a]||a) : a;

// النصوص الثابتة في الصفحة (بتتجمع قبل ما الجافاسكريبت يضيف أي حاجة)
const staticText=[], staticAttr=[];
const walker=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT);
while(walker.nextNode()){ const n=walker.currentNode, k=n.nodeValue.trim(); if(EN[k]) staticText.push([n,n.nodeValue,k]); }
document.querySelectorAll("[placeholder],[aria-label],[alt]").forEach(el=>["placeholder","aria-label","alt"].forEach(a=>{ const v=el.getAttribute(a); if(v&&EN[v]) staticAttr.push([el,a,v]); }));

function setLang(l){
  lang=l;
  document.documentElement.lang=l;
  document.documentElement.dir = l==="ar" ? "rtl" : "ltr";
  staticText.forEach(([n,raw,k])=>n.nodeValue=raw.replace(k,tr(k)));
  staticAttr.forEach(([el,a,v])=>el.setAttribute(a,tr(v)));
  $("lang").textContent = l==="ar" ? "English" : "عربي";
  $("details").close();
  setTheme(document.documentElement.dataset.theme||"dark");
  renderCats(); render(); updateCart();
  try { localStorage.setItem("timeoraLang",l); } catch(e) {}
}

function renderCats(){
  $("cats").innerHTML=[1,7,14].map(i=>{const p=products[i-1]; return `<button class="cat" data-cat="${p.cat}"><img src="${p.img}" alt=""><span>${tr(catNames[p.cat])}</span></button>`}).join("");
}
let cart = {};
try { cart = JSON.parse(localStorage.getItem("tim0raCart")) || {}; } catch(e) {}

let favs=[], currentCat="all";
try { favs = JSON.parse(localStorage.getItem("tim0raFav")) || []; } catch(e) {}

function render(){
  const q=$("search").value.trim().toLowerCase(), sort=$("sort").value;
  const list=products.filter(p=>(currentCat==="all"||(currentCat==="fav"?favs.includes(p.id):p.cat===currentCat))
    && (p.name.toLowerCase().includes(q)||catNames[p.cat].includes(q)||EN[catNames[p.cat]].toLowerCase()===q));
  if(sort) list.sort((a,b)=>sort==="low"?a.price-b.price:b.price-a.price);
  $("grid").innerHTML = list.map(p=>`
    <article class="card">
      <img class="photo" src="${p.img}" alt="${p.name}" loading="eager" data-view="${p.id}">
      <button class="fav ${favs.includes(p.id)?"on":""}" data-fav="${p.id}" aria-label="${tr("المفضلة")}">♥</button>
      <h3 dir="ltr">${p.name}</h3>
      <p class="price">${p.price} ${tr("ج.م")}</p>
      <button class="btn" data-add="${p.id}">${tr("أضف للسلة")}</button><button class="ghost" data-view="${p.id}">${tr("تفاصيل")}</button>
    </article>`).join("") || `<p>${tr("مفيش ساعات هنا لسه")}</p>`;
}

function showDetails(p){
  $("details").innerHTML=`<button class="close" data-x="1" aria-label="${tr("إغلاق")}">✕</button>
    <img src="${p.img}" alt="${p.name}"><h3 dir="ltr">${p.name}</h3>
    <p>${tr("القسم:")} ${tr(catNames[p.cat])}</p><p class="price">${p.price} ${tr("ج.م")}</p>
    <button class="btn" data-add="${p.id}">${tr("أضف للسلة")}</button>`;
  $("details").showModal();
}

function setTheme(t){
  document.documentElement.dataset.theme=t;
  $("theme").textContent = tr(t==="dark" ? "☀️ نهاري" : "🌙 ليلي");
  try { localStorage.setItem("tim0raTheme",t); } catch(e) {}
}

function updateCart(){
  let count=0, total=0, html="";
  for(const p of products){
    const q = cart[p.id]; if(!q) continue;
    count+=q; total+=q*p.price;
    html+=`<div class="row"><span>${p.name}<br><small>${p.price} ${tr("ج.م")}</small></span>
      <span><button data-qty="${p.id}" data-d="1">+</button> ${q} <button data-qty="${p.id}" data-d="-1">−</button></span></div>`;
  }
  $("items").innerHTML = html || `<p style="padding:20px 0">${tr("السلة فاضية")}</p>`;
  $("count").textContent=count; $("total").textContent=total;
  try { localStorage.setItem("tim0raCart",JSON.stringify(cart)); } catch(e) {}
}

function sendWhatsApp(text){
  window.location.assign(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`);
}

document.addEventListener("click",e=>{
  const t=e.target;
  if(t.dataset.view) showDetails(products[t.dataset.view-1]);
  if(t.dataset.x) $("details").close();
  if(t.dataset.fav){ const id=Number(t.dataset.fav); favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id]; try{localStorage.setItem("tim0raFav",JSON.stringify(favs))}catch(e){} render(); }
  if(t.dataset.add){ $("details").close(); cart[t.dataset.add]=(cart[t.dataset.add]||0)+1; updateCart(); $("overlay").classList.add("open"); }
  if(t.dataset.qty){ const id=t.dataset.qty; cart[id]+=Number(t.dataset.d); if(cart[id]<=0) delete cart[id]; updateCart(); }
  if(t.dataset.cat){
    currentCat=t.dataset.cat;
    document.querySelectorAll(".filters button").forEach(b=>b.classList.toggle("active",b.dataset.cat===currentCat));
    render(); if(t.classList.contains("cat")) $("shop").scrollIntoView();
  }
  if(t.id==="openCart"||t.closest("#openCart")) $("overlay").classList.add("open");
  if(t.id==="closeCart"||t.id==="overlay") $("overlay").classList.remove("open");
});

$("checkout").onclick=()=>{
  const lines=products.filter(p=>cart[p.id]).map(p=>`${p.name} × ${cart[p.id]}`);
  if(!lines.length){ alert(tr("السلة فاضية")); return; }
  const [n,ph,ad]=["cName","cPhone","cAddr"].map(i=>$(i).value.trim());
  if(!n||!ph||!ad){ alert(tr("اكتب الاسم والموبايل والعنوان")); return; }
  sendWhatsApp(`${tr("طلب جديد من TIMEORA:")}\n${lines.join("\n")}\n${tr("الإجمالي:")} ${$("total").textContent} ${tr("ج.م")}\n${tr("الاسم")}: ${n}\n${tr("الموبايل")}: ${ph}\n${tr("العنوان")}: ${ad}`);
};

$("contactForm").onsubmit=e=>{ e.preventDefault(); sendWhatsApp(`${tr("أنا")} ${$("name").value}\n${$("msg").value}`); };

$("heroImg").src=U("1695345272166-4efd76dd7a21");
$("lang").onclick=()=>setLang(lang==="ar"?"en":"ar");
$("search").oninput=render; $("sort").onchange=render;
$("theme").onclick=()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark");
let saved="dark"; try { saved=localStorage.getItem("tim0raTheme")||"dark"; } catch(e) {}
document.documentElement.dataset.theme=saved;
$("year").textContent=new Date().getFullYear();
setLang(lang);
