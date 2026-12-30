// ذخیره‌سازی مرکزی — محصولات و سفارش‌ها در localStorage مرورگر نگه داشته می‌شوند
const KEY = 'myShopProducts-v1';
const ORD_KEY = 'myShopOrders-v1';
const seed = [
  {id:1,name:'گوشی موبایل سامسونگ Galaxy A55',price:18500000,oldPrice:21000000,category:'موبایل',stock:12,img:'https://picsum.photos/seed/phone/600/400',desc:'گوشی میان‌رده با دوربین عالی و باتری قوی'},
  {id:2,name:'هدفون بی‌سیم بلوتوثی',price:1450000,oldPrice:1900000,category:'صوتی',stock:40,img:'https://picsum.photos/seed/headphone/600/400',desc:'صدای شفاف، نویزگیر و باتری ۳۰ ساعته'},
  {id:3,name:'لپ‌تاپ ۱۵ اینچی',price:42000000,oldPrice:0,category:'لپ‌تاپ',stock:5,img:'https://picsum.photos/seed/laptop/600/400',desc:'مناسب برنامه‌نویسی و کارهای روزمره'},
  {id:4,name:'ساعت هوشمند',price:3200000,oldPrice:3900000,category:'پوشیدنی',stock:25,img:'https://picsum.photos/seed/watch/600/400',desc:'پایش سلامت، تماس و اعلان‌ها'},
  {id:5,name:'کفش ورزشی رانینگ',price:2800000,oldPrice:0,category:'پوشاک',stock:18,img:'https://picsum.photos/seed/shoes/600/400',desc:'سبک و راحت برای دویدن روزانه'},
  {id:6,name:'قهوه‌ساز خانگی',price:5600000,oldPrice:6400000,category:'خانه',stock:9,img:'https://picsum.photos/seed/coffee/600/400',desc:'اسپرسو و لاته با بخار شیر'},
];
function loadProducts(){
  try{ const p=JSON.parse(localStorage.getItem(KEY)); if(Array.isArray(p)) return p; }catch(e){}
  localStorage.setItem(KEY,JSON.stringify(seed)); return [...seed];
}
function saveProducts(p){ localStorage.setItem(KEY,JSON.stringify(p)); }
function loadOrders(){ try{return JSON.parse(localStorage.getItem(ORD_KEY))||[]}catch(e){return[]} }
function saveOrders(o){ localStorage.setItem(ORD_KEY,JSON.stringify(o)); }
function fmt(n){ return Number(n).toLocaleString('fa-IR')+' تومان'; }
function esc(s){ return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
