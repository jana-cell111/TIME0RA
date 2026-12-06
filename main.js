
// إعدادات التواصل: غيّر الرقم إلى رقم واتساب المتجر بالصيغة الدولية من غير علامة +.
// غيّر الرقم ده لرقم الواتساب بتاعك بالصيغة الدولية من غير + (مثال الشكل: 20XXXXXXXXXX)
const WHATSAPP = "201090578646";

// قائمة الساعات الأساسية؛ كل عنصر بالترتيب: الاسم، القسم، السعر، ومعرّف الصورة.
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
  ["Dark Face","sport",990,"1660844817855-3ecc7ef21f12"],
  ["Vintage Chronograph","men",1950,"1524805444758-089113d48a6d"],
  ["Golden Dial","men",2100,"1525740664269-1bb17f251737"],
  ["Olive Heritage","men",2250,"1793982141726-53a997414eed"],
  ["Celeste Steel","women",1750,"1533139502658-0198f920d8e8"],
  ["Leather Reserve","men",1600,"1511370235399-1802cae1d32f"],
  ["Atlas Silver","men",2400,"1522312346375-d1a52e2b99b3"],
  ["Chrono Noir","sport",2050,"1589391943533-d6856910b7a8"],
  ["Rosefield","women",1550,"1508685096489-7aacd43bd3b1"]
].map(([name,cat,price,photo],i)=>({
  id:i+1,name,cat,price,img:U(photo),
  soldOut:i<10,
  bestSeller:[10,12,15,17,20].includes(i)
}));
// إضافة 23 ساعة أخرى؛ كل عنصر يتضمن بيانات المنتج ورابط الصورة واسم المصور والترخيص والمصدر.
products.push(...[
  ["Elegant Golden","women",1650,"https://upload.wikimedia.org/wikipedia/commons/c/ca/Elegant_Golden_Wristwatch_%E2%8C%9A%E2%9C%A8.jpg","Abinaya Vijayan","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Elegant_Golden_Wristwatch_%E2%8C%9A%E2%9C%A8.jpg","https://creativecommons.org/licenses/by-sa/4.0"],
  ["Huawei Smart","sport",1850,"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Huawei_Watch_2.jpg/960px-Huawei_Watch_2.jpg","Kārlis Dambrāns","CC BY 2.0","https://commons.wikimedia.org/wiki/File:Huawei_Watch_2.jpg","https://creativecommons.org/licenses/by/2.0"],
  ["Manual Wind Classic","men",1700,"https://upload.wikimedia.org/wikipedia/commons/e/e2/Manual-winding_wristwatch.jpg","David M. 1963","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Manual-winding_wristwatch.jpg","https://creativecommons.org/licenses/by-sa/4.0"],
  ["Retro LED","sport",1100,"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Retro-Style_LED_Watch_by_Connect%2C_Reproduction_of_a_1970s-Style_LED_Watch_%288663500233%29.jpg/960px-Retro-Style_LED_Watch_by_Connect%2C_Reproduction_of_a_1970s-Style_LED_Watch_%288663500233%29.jpg","Joe Haupt from USA","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Retro-Style_LED_Watch_by_Connect,_Reproduction_of_a_1970s-Style_LED_Watch_(8663500233).jpg","https://creativecommons.org/licenses/by-sa/2.0"],
  ["Galaxy Watch","sport",2200,"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Samsung_Galaxy_Watch_series.jpeg/960px-Samsung_Galaxy_Watch_series.jpeg","Ka Kit Pang","CC BY 3.0","https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_Watch_series.jpeg","https://creativecommons.org/licenses/by/3.0"],
  ["Seiko Classic","men",1650,"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Seiko_wristwatch.jpg/960px-Seiko_wristwatch.jpg","Freekhou5","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Seiko_wristwatch.jpg","https://creativecommons.org/licenses/by-sa/4.0"],
  ["Arnex Chronograph","sport",1250,"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Vintage_Arnex_Men%27s_LED_Wrist_Watch%2C_Made_in_U.S.A.%2C_Has_a_Stop_Watch_Function%2C_Circa_1970s_%2811088541804%29.jpg/960px-Vintage_Arnex_Men%27s_LED_Wrist_Watch%2C_Made_in_U.S.A.%2C_Has_a_Stop_Watch_Function%2C_Circa_1970s_%2811088541804%29.jpg","Joe Haupt from USA","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Vintage_Arnex_Men%27s_LED_Wrist_Watch,_Made_in_U.S.A.,_Has_a_Stop_Watch_Function,_Circa_1970s_(11088541804).jpg","https://creativecommons.org/licenses/by-sa/2.0"],
  ["Benrus Red LED","men",1400,"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Vintage_Benrus_Men%27s_Goldtone_Electronic_Red_LED_Watch%2C_Rear_Setting_%2813035065843%29.jpg/960px-Vintage_Benrus_Men%27s_Goldtone_Electronic_Red_LED_Watch%2C_Rear_Setting_%2813035065843%29.jpg","Joe Haupt from USA","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Vintage_Benrus_Men%27s_Goldtone_Electronic_Red_LED_Watch,_Rear_Setting_(13035065843).jpg","https://creativecommons.org/licenses/by-sa/2.0"],
  ["Bulova Red LED","men",1600,"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Vintage_Bulova_Men%27s_Red_LED_Wrist_Watch%2C_Circa_1970s_%2816507114963%29.jpg/960px-Vintage_Bulova_Men%27s_Red_LED_Wrist_Watch%2C_Circa_1970s_%2816507114963%29.jpg","Joe Haupt from USA","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Vintage_Bulova_Men%27s_Red_LED_Wrist_Watch,_Circa_1970s_(16507114963).jpg","https://creativecommons.org/licenses/by-sa/2.0"],
  ["Caravelle Silver LED","men",1500,"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Vintage_Caravelle_Men%27s_LED_Silvertone_Watch_by_Bulova_Watch_Co.%2C_Made_in_Hong_Kong%2C_Original_Band%2C_Circa_1970s_%289629483479%29.jpg/960px-Vintage_Caravelle_Men%27s_LED_Silvertone_Watch_by_Bulova_Watch_Co.%2C_Made_in_Hong_Kong%2C_Original_Band%2C_Circa_1970s_%289629483479%29.jpg","Joe Haupt from USA","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Vintage_Caravelle_Men%27s_LED_Silvertone_Watch_by_Bulova_Watch_Co.,_Made_in_Hong_Kong,_Original_Band,_Circa_1970s_(9629483479).jpg","https://creativecommons.org/licenses/by-sa/2.0"],
  ["ChronoSonic Gold","sport",1750,"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Vintage_ChronoSonic_100_Men%27s_LED_Goldtone_Watch%2C_%22The_Computer_Watch%22%2C_Circa_1970s%2C_Case_Made_in_Japan%2C_Nice_Octagonal_Shape_%288952372956%29.jpg/960px-Vintage_ChronoSonic_100_Men%27s_LED_Goldtone_Watch%2C_%22The_Computer_Watch%22%2C_Circa_1970s%2C_Case_Made_in_Japan%2C_Nice_Octagonal_Shape_%288952372956%29.jpg","Joe Haupt from USA","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Vintage_ChronoSonic_100_Men%27s_LED_Goldtone_Watch,_%22The_Computer_Watch%22,_Circa_1970s,_Case_Made_in_Japan,_Nice_Octagonal_Shape_(8952372956).jpg","https://creativecommons.org/licenses/by-sa/2.0"],
  ["Digitime LED","sport",1150,"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Vintage_Digitime_LED_Watch%2C_Circa_1970s_%288664174654%29.jpg/960px-Vintage_Digitime_LED_Watch%2C_Circa_1970s_%288664174654%29.jpg","Joe Haupt from USA","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Vintage_Digitime_LED_Watch,_Circa_1970s_(8664174654).jpg","https://creativecommons.org/licenses/by-sa/2.0"],
  ["Elgin Manual Wind","men",1900,"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Vintage_Elgin_Manual-Wind_Watch_%2810268408645%29.jpg/960px-Vintage_Elgin_Manual-Wind_Watch_%2810268408645%29.jpg","Joe Haupt from USA","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Vintage_Elgin_Manual-Wind_Watch_(10268408645).jpg","https://creativecommons.org/licenses/by-sa/2.0"],
  ["Hamilton Automatic","men",2500,"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Vintage_Hamilton_Automatic_%28Self-Winding%29_Watch_with_Exhibition_Back_%289672729524%29.jpg/960px-Vintage_Hamilton_Automatic_%28Self-Winding%29_Watch_with_Exhibition_Back_%289672729524%29.jpg","Joe Haupt from USA","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Vintage_Hamilton_Automatic_(Self-Winding)_Watch_with_Exhibition_Back_(9672729524).jpg","https://creativecommons.org/licenses/by-sa/2.0"],
  ["Hamilton Red LED","sport",1350,"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Vintage_Hamilton_Red_LED_Wrist_Watch%2C_Circa_1976_%2815112297273%29.jpg/960px-Vintage_Hamilton_Red_LED_Wrist_Watch%2C_Circa_1976_%2815112297273%29.jpg","Joe Haupt from USA","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Vintage_Hamilton_Red_LED_Wrist_Watch,_Circa_1976_(15112297273).jpg","https://creativecommons.org/licenses/by-sa/2.0"],
  ["Bulova Diamond Lady","women",2300,"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Vintage_Ladies_Bulova_Wristwatch%2C_23_Jewel_5_BD_Mechanical_Wind-Up_Movement%2C_10K_RGP_Case_With_Diamonds_%2826992891391%29.jpg/960px-Vintage_Ladies_Bulova_Wristwatch%2C_23_Jewel_5_BD_Mechanical_Wind-Up_Movement%2C_10K_RGP_Case_With_Diamonds_%2826992891391%29.jpg","Joe Haupt from USA","CC BY 2.0","https://commons.wikimedia.org/wiki/File:Vintage_Ladies_Bulova_Wristwatch,_23_Jewel_5_BD_Mechanical_Wind-Up_Movement,_10K_RGP_Case_With_Diamonds_(26992891391).jpg","https://creativecommons.org/licenses/by/2.0"],
  ["Longines Gold Heritage","men",2800,"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Vintage_Longines_%22Grand_Prize%22_Automatic_Man%27s_Wristwatch%2C_10_kt._Gold_Case%2C_Dates_to_1960s_%288451238649%29.jpg/960px-Vintage_Longines_%22Grand_Prize%22_Automatic_Man%27s_Wristwatch%2C_10_kt._Gold_Case%2C_Dates_to_1960s_%288451238649%29.jpg","Joe Haupt from USA","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Vintage_Longines_%22Grand_Prize%22_Automatic_Man%27s_Wristwatch,_10_kt._Gold_Case,_Dates_to_1960s_(8451238649).jpg","https://creativecommons.org/licenses/by-sa/2.0"],
  ["TriLite LCD","sport",1300,"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Vintage_Sensor_TriLite_LCD_Watch%2C_Basic_6_Digit_LCD_Watch_With_Tritium_Backlight%2C_Circa_1980_%2815542465969%29.jpg/960px-Vintage_Sensor_TriLite_LCD_Watch%2C_Basic_6_Digit_LCD_Watch_With_Tritium_Backlight%2C_Circa_1980_%2815542465969%29.jpg","Joe Haupt from USA","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Vintage_Sensor_TriLite_LCD_Watch,_Basic_6_Digit_LCD_Watch_With_Tritium_Backlight,_Circa_1980_(15542465969).jpg","https://creativecommons.org/licenses/by-sa/2.0"],
  ["Silver LED Vintage","men",1550,"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Vintage_Silvertone_LED_Watch%2C_Circa_1970s_%288663086379%29.jpg/960px-Vintage_Silvertone_LED_Watch%2C_Circa_1970s_%288663086379%29.jpg","Joe Haupt from USA","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Vintage_Silvertone_LED_Watch,_Circa_1970s_(8663086379).jpg","https://creativecommons.org/licenses/by-sa/2.0"],
  ["Hilton Triangle Gold","men",2100,"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Vintage_Watch_Collection-_Hilton_Men%27s_Manual-Wind_Goldtone_Watch%2C_17_Jewels%2C_Very_Unusual_Triangle_Shape%2C_Great_Mid-Century_Design_%288584283658%29.jpg/960px-Vintage_Watch_Collection-_Hilton_Men%27s_Manual-Wind_Goldtone_Watch%2C_17_Jewels%2C_Very_Unusual_Triangle_Shape%2C_Great_Mid-Century_Design_%288584283658%29.jpg","Joe Haupt from USA","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Vintage_Watch_Collection-_Hilton_Men%27s_Manual-Wind_Goldtone_Watch,_17_Jewels,_Very_Unusual_Triangle_Shape,_Great_Mid-Century_Design_(8584283658).jpg","https://creativecommons.org/licenses/by-sa/2.0"],
  ["Corum Coin Watch","men",2400,"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Corum_Coin_Watch-P5200012-black.jpg/960px-Corum_Coin_Watch-P5200012-black.jpg","Rama","CC BY-SA 3.0 fr","https://commons.wikimedia.org/wiki/File:Corum_Coin_Watch-P5200012-black.jpg","https://creativecommons.org/licenses/by-sa/3.0/fr"],
  ["Wittnauer Polara","sport",1800,"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Vintage_Wittnauer_Polara_LED_125_Men%27s_Watch%2C_Circa_1975-1977_%288516327773%29.jpg/960px-Vintage_Wittnauer_Polara_LED_125_Men%27s_Watch%2C_Circa_1975-1977_%288516327773%29.jpg","Joe Haupt from USA","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Vintage_Wittnauer_Polara_LED_125_Men%27s_Watch,_Circa_1975-1977_(8516327773).jpg","https://creativecommons.org/licenses/by-sa/2.0"],
  ["Viridis Wooden","men",1600,"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Wooden_Watch_Viridis_by_Gentcreate.jpg/960px-Wooden_Watch_Viridis_by_Gentcreate.jpg","Luggage and fashion","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Wooden_Watch_Viridis_by_Gentcreate.jpg","https://creativecommons.org/licenses/by-sa/4.0"]
].map(([name,cat,price,img,imageCredit,imageLicense,imageSource,licenseUrl],i)=>({
  id:products.length+i+1,name,cat,price,img,imageCredit,imageLicense,imageSource,licenseUrl,soldOut:false,bestSeller:false
})));
// أسماء الأقسام بالعربية؛ تُستخدم في الفلاتر والبطاقات والترجمة.
const catNames={men:"رجالي",women:"حريمي",sport:"رياضي"};

// صورة بديلة تظهر تلقائيًا إذا تعذر تحميل صورة ساعة.
const FALLBACK="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#23252b"/><text x="50" y="54" text-anchor="middle" font-size="12" fill="#c9a24b">TIMEORA</text></svg>');
document.addEventListener("error",e=>{ if(e.target.tagName==="IMG" && e.target.src!==FALLBACK) e.target.src=FALLBACK; },true);

// اختصار للوصول إلى عناصر الصفحة باستخدام معرّف العنصر.
const $ = id => document.getElementById(id);

// قاموس الترجمة: كل عبارة عربية تقابلها عبارتها الإنجليزية.
const EN = {
"TIMEORA | ساعات":"TIMEORA | Watches","الرئيسية":"Home","الساعات":"Watches","مميزاتنا":"Why us","الأسئلة":"FAQ","تواصل معنا":"Contact us",
"السلة (":"Cart (","وقتك له":"Your time has","قيمة":"value","البسه بشياكة":"Wear it in style",
"ساعات TIMEORA بتصميمات أنيقة تناسب الشغل والخروج والرياضة.":"TIMEORA watches: elegant designs for work, going out and sport.",
"تسوق دلوقتي":"Shop now","الأقسام":"Categories","تشكيلة الساعات":"Our collection","الكل":"All","رجالي":"Men","حريمي":"Women","رياضي":"Sport","المفضلة ♥":"Favorites ♥",
"دور على ساعة...":"Search for a watch...","أقل سعر":"Min price","أعلى سعر":"Max price","مسح الفلاتر":"Clear filters","النتائج:":"Results:",
"الترتيب الافتراضي":"Default order","السعر: من الأقل":"Price: low to high","السعر: من الأعلى":"Price: high to low",
"التقييمات والآراء":"Ratings & reviews","التقييمات":"Reviews","لا توجد تقييمات بعد":"No ratings yet","تقييم":"rating","مشاركة":"submission",
"مصدر الصورة":"Image credit",
"لا يمكن إتمام الطلب لوجود منتجات نفدت كميتها في السلة.":"Remove sold-out items from the cart before checkout.",
"تقييمك بالنجوم":"Your star rating","اختياري":"optional","نجوم":"stars","رأيك المكتوب":"Your written review",
"اكتبي رأيك هنا...":"Write your review here...","يمكنك إرسال النجوم أو الرأي أو الاثنين معًا.":"You can submit stars, a written review, or both.",
"إرسال التقييم":"Submit review","اكتبي تقييمًا بالنجوم أو رأيًا كتابيًا.":"Choose a star rating or write a review.",
"تعذر حفظ تقييمك على هذا الجهاز.":"Could not save your review on this device.","رأي مكتوب":"Written review",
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
// اللغة الحالية، ودوال استبدال النصوص عند التبديل بين العربية والإنجليزية.
let lang="ar";
try { lang = localStorage.getItem("timeoraLang")||"ar"; } catch(e) {}
const tr = a => lang==="en" ? (EN[a]||a) : a;

// حفظ النصوص والخصائص الموجودة في HTML قبل ترجمتها، لتبديلها لاحقًا.
const staticText=[], staticAttr=[];
const walker=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT);
while(walker.nextNode()){ const n=walker.currentNode, k=n.nodeValue.trim(); if(EN[k]) staticText.push([n,n.nodeValue,k]); }
document.querySelectorAll("[placeholder],[aria-label],[alt]").forEach(el=>["placeholder","aria-label","alt"].forEach(a=>{ const v=el.getAttribute(a); if(v&&EN[v]) staticAttr.push([el,a,v]); }));

// تحديث اتجاه الصفحة وترجمة النصوص وإعادة رسم المنتجات والسلة.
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

// إنشاء بطاقات الأقسام من بيانات المنتجات.
function renderCats(){
  $("cats").innerHTML=[1,7,14].map(i=>{const p=products[i-1]; return `<button class="cat" data-cat="${p.cat}"><img src="${p.img}" alt=""><span>${tr(catNames[p.cat])}</span></button>`}).join("");
}
// تحميل محتويات السلة المحفوظة في المتصفح.
let cart = {};
try { cart = JSON.parse(localStorage.getItem("tim0raCart")) || {}; } catch(e) {}

// تحميل المفضلة وتحديد القسم المعروض حاليًا.
let favs=[], currentCat="all";
try { favs = JSON.parse(localStorage.getItem("tim0raFav")) || []; } catch(e) {}

// تحميل تقييمات المنتجات المحفوظة على هذا الجهاز.
let reviews={};
try {
  const savedReviews=localStorage.getItem("timeoraReviews");
  if(savedReviews){
    const parsedReviews=JSON.parse(savedReviews);
    if(parsedReviews&&typeof parsedReviews==="object"&&!Array.isArray(parsedReviews)) reviews=parsedReviews;
  }
} catch(error) {
  console.error("Unable to load saved product reviews.",error);
}

// أدوات مساعدة لقراءة التقييمات والتحقق من النجوم وحماية النصوص المعروضة.
const productReviews=id=>Array.isArray(reviews[id])?reviews[id].filter(review=>review&&typeof review==="object"):[];
const validRating=rating=>Number.isInteger(rating)&&rating>=1&&rating<=5;
const starText=rating=>"★".repeat(Math.round(rating))+"☆".repeat(5-Math.round(rating));
const escapeHtml=value=>String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));

// تصفية المنتجات حسب القسم والبحث والسعر، ثم ترتيبها وعرضها.
function render(){
  const q=$("search").value.trim().toLowerCase(), sort=$("sort").value;
  const minRaw=$("minPrice").value, maxRaw=$("maxPrice").value;
  const minPrice=minRaw===""?0:Number(minRaw), maxPrice=maxRaw===""?Infinity:Number(maxRaw);
  const list=products.filter(p=>(currentCat==="all"||(currentCat==="fav"?favs.includes(p.id):p.cat===currentCat))
    && (p.name.toLowerCase().includes(q)||catNames[p.cat].includes(q)||EN[catNames[p.cat]].toLowerCase()===q)
    && p.price>=minPrice && p.price<=maxPrice);
  if(sort) list.sort((a,b)=>sort==="low"?a.price-b.price:b.price-a.price);
  $("resultsCount").textContent=`${tr("النتائج:")} ${list.length}`;
  $("grid").innerHTML = list.map(p=>`
    <article class="card">
      <img class="photo" src="${p.img}" alt="${p.name}" loading="lazy" data-view="${p.id}">
      <button class="fav ${favs.includes(p.id)?"on":""}" data-fav="${p.id}" aria-label="${tr("المفضلة")}">♥</button>
      <div class="product-badges">
        <span class="stock-badge ${p.soldOut?"sold-out":"in-stock"}">${p.soldOut?"SOLD OUT":"IN STOCK"}</span>
        ${p.bestSeller?'<span class="stock-badge best-seller">BEST SELLER</span>':""}
      </div>
      <h3 dir="ltr">${p.name}</h3>
      ${ratingSummary(p.id)}
      <p class="price">${p.price} ${tr("ج.م")}</p>
      ${p.soldOut?'<button class="btn" type="button" disabled>SOLD OUT</button>':`<button class="btn" data-add="${p.id}">${tr("أضف للسلة")}</button>`}
      <button class="ghost" data-view="${p.id}">${tr("التقييمات")}</button>
    </article>`).join("") || `<p>${tr("مفيش ساعات هنا لسه")}</p>`;
}

// حساب وعرض ملخص تقييمات المنتج داخل بطاقة الكتالوج.
function ratingSummary(productId){
  const entries=productReviews(productId);
  const ratings=entries.map(review=>review.rating).filter(validRating);
  const average=ratings.length?ratings.reduce((sum,rating)=>sum+rating,0)/ratings.length:null;
  return `<p class="rating-summary">
    <span class="stars" aria-label="${tr("التقييمات والآراء")}">${average===null?"☆☆☆☆☆":starText(average)}</span>
    <span>${average===null?tr("لا توجد تقييمات بعد"):`${average.toFixed(1)} (${ratings.length} ${tr("تقييم")})`}</span>
    ${entries.length?`<span class="review-count">${entries.length} ${tr("مشاركة")}</span>`:""}
  </p>`;
}

// تجهيز قائمة آراء المستخدمين ونموذج إضافة تقييم للمنتج.
function reviewSection(p){
  const entries=productReviews(p.id);
  const ratings=entries.map(review=>review.rating).filter(validRating);
  const average=ratings.length?ratings.reduce((sum,rating)=>sum+rating,0)/ratings.length:null;
  const reviewsMarkup=entries.slice().reverse().map(review=>{
    const rating=validRating(review.rating)?review.rating:null;
    const text=typeof review.text==="string"?review.text.trim():"";
    const date=new Date(review.createdAt);
    const dateText=Number.isNaN(date.getTime())?"":date.toLocaleDateString(lang==="ar"?"ar-EG":"en-US");
    return `<article class="review-entry">
      <div class="review-entry-head">
        ${rating===null?`<span>${tr("رأي مكتوب")}</span>`:`<span class="stars" aria-label="${rating} ${tr("نجوم")}">${starText(rating)}</span>`}
        ${dateText?`<time>${dateText}</time>`:""}
      </div>
      ${text?`<p>${escapeHtml(text)}</p>`:""}
    </article>`;
  }).join("");
  return `<section class="review-section">
    <h4>${tr("التقييمات والآراء")}</h4>
    ${average===null?(entries.length?`<p class="review-overview">${entries.length} ${tr("مشاركة")}</p>`:""):`<p class="review-overview"><span class="stars">${starText(average)}</span> ${average.toFixed(1)} (${ratings.length} ${tr("تقييم")})</p>`}
    <div class="review-list">${reviewsMarkup||`<p class="empty-reviews">${tr("لا توجد تقييمات بعد")}</p>`}</div>
    <form class="review-form" id="reviewForm" data-product="${p.id}">
      <fieldset class="rating-picker">
        <legend>${tr("تقييمك بالنجوم")} (${tr("اختياري")})</legend>
        <div class="star-options" dir="ltr">
          ${[1,2,3,4,5].map(rating=>`<label class="star-option">
            <input class="sr-only" type="radio" name="reviewRating" value="${rating}">
            <span class="star" aria-hidden="true">★</span>
            <span class="sr-only">${rating} ${tr("نجوم")}</span>
          </label>`).join("")}
        </div>
      </fieldset>
      <label for="reviewText">${tr("رأيك المكتوب")} (${tr("اختياري")})</label>
      <textarea id="reviewText" maxlength="500" rows="3" placeholder="${tr("اكتبي رأيك هنا...")}"></textarea>
      <p class="review-hint">${tr("يمكنك إرسال النجوم أو الرأي أو الاثنين معًا.")}</p>
      <button class="btn" type="submit">${tr("إرسال التقييم")}</button>
    </form>
  </section>`;
}

// فتح نافذة تفاصيل المنتج ومعلومات الصورة والتقييمات.
function showDetails(p){
  $("details").innerHTML=`<button class="close" data-x="1" aria-label="${tr("إغلاق")}">✕</button>
    <img src="${p.img}" alt="${p.name}">${p.imageSource?`<p class="image-credit">${tr("مصدر الصورة")}: <a href="${p.imageSource}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.imageCredit)}</a> · <a href="${p.licenseUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.imageLicense)}</a></p>`:""}<h3 dir="ltr">${p.name}</h3>
    <p>${tr("القسم:")} ${tr(catNames[p.cat])}</p><p class="price">${p.price} ${tr("ج.م")}</p>
    <p><span class="stock-badge ${p.soldOut?"sold-out":"in-stock"}">${p.soldOut?"SOLD OUT":"IN STOCK"}</span> ${p.bestSeller?'<span class="stock-badge best-seller">BEST SELLER</span>':""}</p>
    ${p.soldOut?'<button class="btn" type="button" disabled>SOLD OUT</button>':`<button class="btn" data-add="${p.id}">${tr("أضف للسلة")}</button>`}
    ${reviewSection(p)}`;
  $("details").showModal();
}

// تطبيق الثيم الفاتح أو الداكن وحفظ الاختيار في المتصفح.
function setTheme(t){
  document.documentElement.dataset.theme=t;
  $("theme").textContent = tr(t==="dark" ? "☀️ نهاري" : "🌙 ليلي");
  try { localStorage.setItem("tim0raTheme",t); } catch(e) {}
}

// تحديث عناصر السلة والإجمالي والعداد، ثم حفظ السلة.
function updateCart(){
  let count=0, total=0, html="";
  for(const p of products){
    const q = cart[p.id]; if(!q) continue;
    count+=q; total+=q*p.price;
    const quantityControls=p.soldOut
      ? `<span class="stock-badge sold-out">SOLD OUT</span> <button data-qty="${p.id}" data-d="-1">−</button>`
      : `<button data-qty="${p.id}" data-d="1">+</button> ${q} <button data-qty="${p.id}" data-d="-1">−</button>`;
    html+=`<div class="row"><span>${p.name}<br><small>${p.price} ${tr("ج.م")}</small></span>
      <span>${quantityControls}</span></div>`;
  }
  $("items").innerHTML = html || `<p style="padding:20px 0">${tr("السلة فاضية")}</p>`;
  $("count").textContent=count; $("total").textContent=total;
  try { localStorage.setItem("tim0raCart",JSON.stringify(cart)); } catch(e) {}
}

// فتح واتساب برسالة جاهزة إلى رقم المتجر.
function sendWhatsApp(text){
  window.location.assign(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`);
}

// التعامل مع النقرات على المنتجات والمفضلة والسلة وفلاتر الأقسام.
document.addEventListener("click",e=>{
  const t=e.target;
  if(t.dataset.view) showDetails(products[t.dataset.view-1]);
  if(t.dataset.x) $("details").close();
  if(t.dataset.fav){ const id=Number(t.dataset.fav); favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id]; try{localStorage.setItem("tim0raFav",JSON.stringify(favs))}catch(e){} render(); }
  if(t.dataset.add){
    const product=products[Number(t.dataset.add)-1];
    if(product.soldOut) return;
    $("details").close(); cart[t.dataset.add]=(cart[t.dataset.add]||0)+1; updateCart(); $("overlay").classList.add("open");
  }
  if(t.dataset.qty){
    const id=t.dataset.qty, change=Number(t.dataset.d);
    if(change>0&&products[Number(id)-1].soldOut) return;
    cart[id]+=change; if(cart[id]<=0) delete cart[id]; updateCart();
  }
  if(t.dataset.cat){
    currentCat=t.dataset.cat;
    document.querySelectorAll(".filters button").forEach(b=>b.classList.toggle("active",b.dataset.cat===currentCat));
    render(); if(t.classList.contains("cat")) $("shop").scrollIntoView();
  }
  if(t.id==="openCart"||t.closest("#openCart")) $("overlay").classList.add("open");
  if(t.id==="closeCart"||t.id==="overlay") $("overlay").classList.remove("open");
});

// تلوين النجوم المختارة في نموذج التقييم.
document.addEventListener("change",e=>{
  if(e.target.matches('input[name="reviewRating"]')){
    const selected=Number(e.target.value);
    e.target.closest(".star-options").querySelectorAll(".star-option").forEach((option,index)=>option.classList.toggle("selected",index<selected));
  }
});

// التحقق من تقييم المستخدم وحفظه ثم تحديث تفاصيل المنتج.
document.addEventListener("submit",e=>{
  if(e.target.id!=="reviewForm") return;
  e.preventDefault();
  const form=e.target, productId=Number(form.dataset.product);
  const selectedRating=form.querySelector('input[name="reviewRating"]:checked');
  const rating=selectedRating?Number(selectedRating.value):null;
  const text=form.querySelector("#reviewText").value.trim();
  if((rating===null&&!text)||(rating!==null&&!validRating(rating))){
    alert(tr("اكتبي تقييمًا بالنجوم أو رأيًا كتابيًا."));
    return;
  }
  const updatedReviews={...reviews,[productId]:[...productReviews(productId),{rating,text,createdAt:new Date().toISOString()}]};
  try {
    localStorage.setItem("timeoraReviews",JSON.stringify(updatedReviews));
  } catch(error) {
    console.error("Unable to save product review.",error);
    alert(tr("تعذر حفظ تقييمك على هذا الجهاز."));
    return;
  }
  reviews=updatedReviews;
  render();
  $("details").close();
  showDetails(products[productId-1]);
});

// التحقق من السلة وبيانات العميل ثم إرسال الطلب عبر واتساب.
$("checkout").onclick=()=>{
  if(products.some(p=>p.soldOut&&cart[p.id])){ alert(tr("لا يمكن إتمام الطلب لوجود منتجات نفدت كميتها في السلة.")); return; }
  const lines=products.filter(p=>cart[p.id]).map(p=>`${p.name} × ${cart[p.id]}`);
  if(!lines.length){ alert(tr("السلة فاضية")); return; }
  const [n,ph,ad]=["cName","cPhone","cAddr"].map(i=>$(i).value.trim());
  if(!n||!ph||!ad){ alert(tr("اكتب الاسم والموبايل والعنوان")); return; }
  sendWhatsApp(`${tr("طلب جديد من TIMEORA:")}\n${lines.join("\n")}\n${tr("الإجمالي:")} ${$("total").textContent} ${tr("ج.م")}\n${tr("الاسم")}: ${n}\n${tr("الموبايل")}: ${ph}\n${tr("العنوان")}: ${ad}`);
};

// إرسال نموذج التواصل إلى رقم واتساب المتجر.
$("contactForm").onsubmit=e=>{ e.preventDefault(); sendWhatsApp(`${tr("أنا")} ${$("name").value}\n${$("msg").value}`); };

// تهيئة الصور والأزرار والفلاتر والثيم عند فتح الموقع.
$("heroImg").src=U("1695345272166-4efd76dd7a21");
$("lang").onclick=()=>setLang(lang==="ar"?"en":"ar");
$("search").oninput=render;
$("minPrice").oninput=render; $("maxPrice").oninput=render;
$("sort").onchange=render;
$("clearFilters").onclick=()=>{
  currentCat="all";
  $("search").value=""; $("minPrice").value=""; $("maxPrice").value=""; $("sort").value="";
  document.querySelectorAll(".filters button").forEach(b=>b.classList.toggle("active",b.dataset.cat==="all"));
  render();
};
$("theme").onclick=()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark");
let saved="dark"; try { saved=localStorage.getItem("tim0raTheme")||"dark"; } catch(e) {}
document.documentElement.dataset.theme=saved;
$("year").textContent=new Date().getFullYear();
setLang(lang);
