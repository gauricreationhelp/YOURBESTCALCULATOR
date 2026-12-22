(function(){
var CUR=[
"INR|₹|Indian Rupee|India","USD|$|US Dollar|United States, Ecuador, El Salvador, Puerto Rico","EUR|€|Euro|Germany, France, Italy, Spain, Netherlands, Ireland, Portugal, Austria, Belgium, Finland, Greece, Croatia","GBP|£|Pound Sterling|United Kingdom, England, Scotland, Wales","AED|AED |UAE Dirham|United Arab Emirates, Dubai, Abu Dhabi",
"AFN|؋|Afghan Afghani|Afghanistan","ALL|ALL |Albanian Lek|Albania","AMD|֏|Armenian Dram|Armenia","ANG|ƒ|Netherlands Antillean Guilder|Curaçao, Sint Maarten","AOA|Kz|Angolan Kwanza|Angola","ARS|AR$|Argentine Peso|Argentina","AUD|A$|Australian Dollar|Australia","AWG|ƒ|Aruban Florin|Aruba","AZN|₼|Azerbaijani Manat|Azerbaijan",
"BAM|KM|Convertible Mark|Bosnia and Herzegovina","BBD|Bds$|Barbadian Dollar|Barbados","BDT|৳|Bangladeshi Taka|Bangladesh","BGN|лв|Bulgarian Lev|Bulgaria","BHD|BHD |Bahraini Dinar|Bahrain","BIF|FBu|Burundian Franc|Burundi","BMD|BD$|Bermudian Dollar|Bermuda","BND|B$|Brunei Dollar|Brunei","BOB|Bs|Bolivian Boliviano|Bolivia","BRL|R$|Brazilian Real|Brazil","BSD|B$|Bahamian Dollar|Bahamas","BTN|Nu.|Bhutanese Ngultrum|Bhutan","BWP|P|Botswana Pula|Botswana","BYN|Br|Belarusian Ruble|Belarus","BZD|BZ$|Belize Dollar|Belize",
"CAD|C$|Canadian Dollar|Canada","CDF|FC|Congolese Franc|DR Congo, Democratic Republic of the Congo","CHF|CHF |Swiss Franc|Switzerland, Liechtenstein","CLP|CL$|Chilean Peso|Chile","CNY|CN¥|Chinese Yuan|China","COP|CO$|Colombian Peso|Colombia","CRC|₡|Costa Rican Colón|Costa Rica","CUP|CUP |Cuban Peso|Cuba","CVE|CVE |Cape Verdean Escudo|Cape Verde","CZK|Kč|Czech Koruna|Czech Republic, Czechia",
"DJF|Fdj|Djiboutian Franc|Djibouti","DKK|kr|Danish Krone|Denmark, Greenland, Faroe Islands","DOP|RD$|Dominican Peso|Dominican Republic","DZD|DA|Algerian Dinar|Algeria","EGP|E£|Egyptian Pound|Egypt","ERN|Nfk|Eritrean Nakfa|Eritrea","ETB|Br|Ethiopian Birr|Ethiopia","FJD|FJ$|Fijian Dollar|Fiji",
"GEL|₾|Georgian Lari|Georgia","GHS|GH₵|Ghanaian Cedi|Ghana","GIP|£|Gibraltar Pound|Gibraltar","GMD|D|Gambian Dalasi|Gambia","GNF|FG|Guinean Franc|Guinea","GTQ|Q|Guatemalan Quetzal|Guatemala","GYD|G$|Guyanese Dollar|Guyana",
"HKD|HK$|Hong Kong Dollar|Hong Kong","HNL|L|Honduran Lempira|Honduras","HTG|G|Haitian Gourde|Haiti","HUF|Ft|Hungarian Forint|Hungary","IDR|Rp|Indonesian Rupiah|Indonesia","ILS|₪|Israeli New Shekel|Israel","IQD|IQD |Iraqi Dinar|Iraq","IRR|IRR |Iranian Rial|Iran","ISK|kr|Icelandic Króna|Iceland",
"JMD|J$|Jamaican Dollar|Jamaica","JOD|JOD |Jordanian Dinar|Jordan","JPY|¥|Japanese Yen|Japan","KES|KSh|Kenyan Shilling|Kenya","KGS|⃀|Kyrgyzstani Som|Kyrgyzstan","KHR|៛|Cambodian Riel|Cambodia","KMF|CF|Comorian Franc|Comoros","KRW|₩|South Korean Won|South Korea, Korea","KWD|KWD |Kuwaiti Dinar|Kuwait","KYD|CI$|Cayman Islands Dollar|Cayman Islands","KZT|₸|Kazakhstani Tenge|Kazakhstan",
"LAK|₭|Lao Kip|Laos","LBP|LBP |Lebanese Pound|Lebanon","LKR|Rs|Sri Lankan Rupee|Sri Lanka","LRD|L$|Liberian Dollar|Liberia","LSL|L|Lesotho Loti|Lesotho","LYD|LYD |Libyan Dinar|Libya",
"MAD|MAD |Moroccan Dirham|Morocco","MDL|L|Moldovan Leu|Moldova","MGA|Ar|Malagasy Ariary|Madagascar","MKD|ден|Macedonian Denar|North Macedonia","MMK|K|Myanmar Kyat|Myanmar, Burma","MNT|₮|Mongolian Tögrög|Mongolia","MOP|MOP$|Macanese Pataca|Macau","MRU|UM|Mauritanian Ouguiya|Mauritania","MUR|Rs|Mauritian Rupee|Mauritius","MVR|Rf|Maldivian Rufiyaa|Maldives","MWK|MK|Malawian Kwacha|Malawi","MXN|MX$|Mexican Peso|Mexico","MYR|RM|Malaysian Ringgit|Malaysia","MZN|MT|Mozambican Metical|Mozambique",
"NAD|N$|Namibian Dollar|Namibia","NGN|₦|Nigerian Naira|Nigeria","NIO|C$|Nicaraguan Córdoba|Nicaragua","NOK|kr|Norwegian Krone|Norway","NPR|Rs|Nepalese Rupee|Nepal","NZD|NZ$|New Zealand Dollar|New Zealand","OMR|OMR |Omani Rial|Oman",
"PAB|B/.|Panamanian Balboa|Panama","PEN|S/|Peruvian Sol|Peru","PGK|K|Papua New Guinean Kina|Papua New Guinea","PHP|₱|Philippine Peso|Philippines","PKR|Rs|Pakistani Rupee|Pakistan","PLN|zł|Polish Złoty|Poland","PYG|₲|Paraguayan Guaraní|Paraguay",
"QAR|QAR |Qatari Riyal|Qatar","RON|lei|Romanian Leu|Romania","RSD|din|Serbian Dinar|Serbia","RUB|₽|Russian Ruble|Russia","RWF|FRw|Rwandan Franc|Rwanda",
"SAR|SAR |Saudi Riyal|Saudi Arabia","SBD|SI$|Solomon Islands Dollar|Solomon Islands","SCR|SCR |Seychellois Rupee|Seychelles","SDG|SDG |Sudanese Pound|Sudan","SEK|kr|Swedish Krona|Sweden","SGD|S$|Singapore Dollar|Singapore","SLE|Le|Sierra Leonean Leone|Sierra Leone","SOS|Sh|Somali Shilling|Somalia","SRD|Sr$|Surinamese Dollar|Suriname","SYP|SYP |Syrian Pound|Syria","SZL|E|Swazi Lilangeni|Eswatini, Swaziland",
"THB|฿|Thai Baht|Thailand","TJS|SM|Tajikistani Somoni|Tajikistan","TMT|m|Turkmenistan Manat|Turkmenistan","TND|TND |Tunisian Dinar|Tunisia","TOP|T$|Tongan Paʻanga|Tonga","TRY|₺|Turkish Lira|Turkey, Türkiye","TTD|TT$|Trinidad and Tobago Dollar|Trinidad and Tobago","TWD|NT$|New Taiwan Dollar|Taiwan","TZS|TSh|Tanzanian Shilling|Tanzania",
"UAH|₴|Ukrainian Hryvnia|Ukraine","UGX|USh|Ugandan Shilling|Uganda","UYU|$U|Uruguayan Peso|Uruguay","UZS|soʻm|Uzbekistani Som|Uzbekistan","VES|Bs.S|Venezuelan Bolívar|Venezuela","VND|₫|Vietnamese Dong|Vietnam","VUV|VT|Vanuatu Vatu|Vanuatu","WST|WS$|Samoan Tala|Samoa",
"XAF|FCFA|Central African CFA Franc|Cameroon, Gabon, Chad, Congo, Central African Republic, Equatorial Guinea","XCD|EC$|East Caribbean Dollar|Antigua, Dominica, Grenada, Saint Lucia, Saint Kitts, Saint Vincent","XOF|CFA|West African CFA Franc|Senegal, Ivory Coast, Mali, Burkina Faso, Benin, Togo, Niger, Guinea-Bissau","XPF|₣|CFP Franc|French Polynesia, New Caledonia, Tahiti",
"YER|YER |Yemeni Rial|Yemen","ZAR|R|South African Rand|South Africa","ZMW|ZK|Zambian Kwacha|Zambia","ZWL|ZWL |Zimbabwean Dollar|Zimbabwe"
].map(function(s){var a=s.split('|');return {code:a[0],sym:a[1],name:a[2],where:a[3]}});
window.CH_CURRENCIES=CUR;

})();
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function closeMenus(all){$$('.navitem.open').forEach(function(i){i.classList.remove('open');var b=$('.nb',i);if(b)b.setAttribute('aria-expanded','false')});if(all){document.body.classList.remove('nav-open');var bg=$('#burger');if(bg)bg.setAttribute('aria-expanded','false')}}
function place(it){var d=$('.drop',it);if(!d)return;d.style.transform='';requestAnimationFrame(function(){var r=d.getBoundingClientRect();if(r.width&&r.right>innerWidth-12)d.style.transform='translateX('+Math.round(innerWidth-12-r.right)+'px)'})}
document.addEventListener('click',function(e){
  var nb=e.target.closest('#nav button.nb');
  if(nb){var it=nb.parentElement,was=it.classList.contains('open');closeMenus();if(!was){it.classList.add('open');nb.setAttribute('aria-expanded','true');place(it)}return}
  if(e.target.closest('#nav a')){closeMenus(true);return}
  if(e.target.closest('#burger')){var o=document.body.classList.toggle('nav-open');$('#burger').setAttribute('aria-expanded',o?'true':'false');return}
  if(!e.target.closest('#nav'))closeMenus();
});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenus(true)});
var nav=$('#nav');
if(nav)nav.addEventListener('mouseover',function(e){var it=e.target.closest('.navitem');if(!it)return;$$('.navitem.open').forEach(function(o){if(o!==it){o.classList.remove('open');var b=$('.nb',o);if(b)b.setAttribute('aria-expanded','false')}});place(it)});
/* currency picker */
var CURS=window.CH_CURRENCIES||[];
var POPULAR=['INR','USD','EUR','GBP','AED','SAR','CAD','AUD','SGD','JPY','CNY','PKR','BDT','NPR','LKR','ZAR'];
var code='INR';try{code=localStorage.getItem('ch-code')||'INR'}catch(e){}
function byCode(c){for(var i=0;i<CURS.length;i++)if(CURS[i].code===c)return CURS[i];return CURS[0]}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var cb=$('#curbtn'),pop=$('#curpop'),sr=$('#cursearch'),lst=$('#curlist');
function setBtn(){var c=byCode(code);if(!c||!cb)return;$('#cursym').textContent=c.sym.trim();$('#curcode').textContent=c.code}
function item(c){return '<button type="button" class="cur-item'+(c.code===code?' on':'')+'" data-code="'+c.code+'"><span class="cs">'+esc(c.sym.trim())+'</span><span class="ct"><b>'+esc(c.name)+'</b><small>'+c.code+' \u00b7 '+esc(c.where.split(', ').slice(0,3).join(', '))+'</small></span></button>'}
function fill(q){
  q=(q||'').toLowerCase().trim();var h='';
  if(!q){h='<div class="cur-h">Popular</div>'+POPULAR.map(function(p){return item(byCode(p))}).join('')+'<div class="cur-h">All currencies (A to Z)</div>'+CURS.slice().sort(function(a,b){return a.name<b.name?-1:1}).map(item).join('')}
  else{var w=q.split(/\s+/),r=CURS.filter(function(c){var s=(c.code+' '+c.name+' '+c.where+' '+c.sym).toLowerCase();return w.every(function(x){return s.indexOf(x)>-1})});h=r.length?r.map(item).join(''):'<p class="cur-none">No currency found. Try a country name such as &ldquo;Japan&rdquo; or a code such as &ldquo;CHF&rdquo;.</p>'}
  lst.innerHTML=h;
}
function closePop(){if(pop&&!pop.hidden){pop.hidden=true;cb.setAttribute('aria-expanded','false')}}
function openPop(){sr.value='';fill('');pop.hidden=false;cb.setAttribute('aria-expanded','true');var r=cb.getBoundingClientRect(),w=pop.offsetWidth;pop.style.top=Math.round(r.bottom+8)+'px';pop.style.right=Math.max(12,Math.min(Math.round(innerWidth-r.right),innerWidth-12-w))+'px';sr.focus();lst.scrollTop=0}
function choose(c){code=c;try{localStorage.setItem('ch-code',c)}catch(e){}setBtn();closePop();window.dispatchEvent(new Event('ch-currency'))}
if(cb&&pop&&CURS.length){
  setBtn();
  cb.addEventListener('click',function(e){e.stopPropagation();if(pop.hidden)openPop();else closePop()});
  sr.addEventListener('input',function(){fill(sr.value)});
  sr.addEventListener('keydown',function(e){if(e.key==='Enter'){var f=$('.cur-item',lst);if(f)choose(f.dataset.code)}});
  lst.addEventListener('click',function(e){var b=e.target.closest('.cur-item');if(b)choose(b.dataset.code)});
  document.addEventListener('click',function(e){if(!e.target.closest('#curpop'))closePop()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closePop()});
}
/* theme */
var th=$('#theme');
if(th)th.addEventListener('click',function(){var r=document.documentElement,dark=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.theme=dark?'light':'dark';try{localStorage.setItem('ch-theme',r.dataset.theme)}catch(e){}});
/* home: filter cards */
var grid=$('#grid'),pills=$('#pills');
if(grid&&pills&&pills.dataset.mode==='filter'){
  var fil='all',qs='',q=$('#q');
  var cards=$$('.card',grid),cnt=$('#cnt'),none=$('#none');
  var render=function(){
    var w=qs.toLowerCase().split(/\s+/).filter(Boolean),n=0;
    cards.forEach(function(c){var ok=(fil==='all'||c.dataset.cat===fil)&&w.every(function(x){return c.dataset.s.indexOf(x)>-1});c.hidden=!ok;if(ok)n++});
    if(cnt)cnt.textContent=n+(n===1?' calculator':' calculators')+(qs?' for \u201c'+qs+'\u201d':'');
    if(none)none.hidden=n>0;
    $$('.pill',pills).forEach(function(b){var on=b.dataset.f===fil;b.classList.toggle('on',on);b.setAttribute('aria-selected',on?'true':'false')});
  };
  pills.addEventListener('click',function(e){var b=e.target.closest('.pill');if(!b)return;fil=b.dataset.f;render()});
  if(q){q.addEventListener('input',function(){qs=q.value.trim();render()});
    if(location.hash==='#search'){q.focus();q.scrollIntoView({block:'center'})}}
  render();
}

/* header fit: switch to the menu button when translated labels do not fit */
(function(){
  var h=document.documentElement,tm=0;
  function fit(){
    var nav=document.getElementById('nav'),bar=document.querySelector('.wrap.bar');if(!nav||!bar)return;
    h.classList.remove('nav-compact');
    if(window.innerWidth<820)return;
    if(nav.scrollWidth>nav.clientWidth+1||bar.scrollWidth>bar.clientWidth+1)h.classList.add('nav-compact');
  }
  function later(){clearTimeout(tm);tm=setTimeout(fit,60)}
  fit();
  window.addEventListener('resize',later);window.addEventListener('load',function(){fit();setTimeout(fit,800);setTimeout(fit,2500)});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
  var nav=document.getElementById('nav');
  if(nav&&window.MutationObserver){new MutationObserver(later).observe(nav,{childList:true,subtree:true,characterData:true})}
  new MutationObserver(later).observe(h,{attributes:true,attributeFilter:['lang']});
  window.chFitNav=fit;
})();
})();

(function(){
'use strict';
/* Built-in interface translations (work without any internet service).
   Order of keys: see E. The full page content is translated by the browser-side translator when available. */
var E=["Finance","Business","Math","Converters","Unit Converters","Health","Date & Time","Everyday","All calculators","All","View all","calculators",
"Every calculator you need, in one place","{n} free, fast and accurate calculators for money, business, math, units, health and dates. Nothing to install, and nothing you type leaves your device.",
"Search calculators, e.g. EMI, GST, BMI","No calculator found. Try a shorter word such as \u201cloan\u201d, \u201ctax\u201d, \u201carea\u201d or \u201cweight\u201d.",
"Free online calculators for finance, business, math, units, health and dates. Fast, accurate and private. Your numbers stay in your browser.",
"Popular tools","Calculators","Company","Legal","About us","Contact us","How we calculate","Sitemap","Privacy Policy","Terms and Conditions","Disclaimer","Cookie Policy","All rights reserved.",
"Results are estimates for information only and are not financial, tax, legal or medical advice.","Copy result","Reset","Home","Skip to content","Enter details","Result","Worked example","Formula and method","How to use this calculator","Related calculators","Frequently asked questions","Inputs"];
var D={
hi:["वित्त","बिज़नेस","गणित","कन्वर्टर","यूनिट कन्वर्टर","स्वास्थ्य","तारीख और समय","रोज़मर्रा","सभी कैलकुलेटर","सभी","सभी देखें","कैलकुलेटर",
"आपकी ज़रूरत का हर कैलकुलेटर, एक ही जगह","{n} मुफ़्त, तेज़ और सटीक कैलकुलेटर: पैसा, बिज़नेस, गणित, यूनिट, स्वास्थ्य और तारीख़ों के लिए। कुछ इंस्टॉल नहीं करना, और आप जो टाइप करते हैं वह आपके डिवाइस से बाहर नहीं जाता।",
"कैलकुलेटर खोजें, जैसे EMI, GST, BMI","कोई कैलकुलेटर नहीं मिला। \u201cloan\u201d, \u201ctax\u201d, \u201carea\u201d या \u201cweight\u201d जैसा छोटा शब्द आज़माएँ।",
"वित्त, बिज़नेस, गणित, यूनिट, स्वास्थ्य और तारीख़ों के लिए मुफ़्त ऑनलाइन कैलकुलेटर। तेज़, सटीक और निजी। आपके नंबर आपके ब्राउज़र में ही रहते हैं।",
"लोकप्रिय टूल","कैलकुलेटर","कंपनी","कानूनी","हमारे बारे में","संपर्क करें","हम गणना कैसे करते हैं","साइटमैप","गोपनीयता नीति","नियम और शर्तें","अस्वीकरण","कुकी नीति","सर्वाधिकार सुरक्षित।",
"नतीजे केवल जानकारी के लिए अनुमान हैं, वित्तीय, कर, कानूनी या चिकित्सा सलाह नहीं।","नतीजा कॉपी करें","रीसेट","होम","मुख्य सामग्री पर जाएँ","विवरण भरें","नतीजा","हल किया हुआ उदाहरण","फ़ॉर्मूला और तरीका","इस कैलकुलेटर का उपयोग कैसे करें","संबंधित कैलकुलेटर","अक्सर पूछे जाने वाले प्रश्न","इनपुट"],
bn:["অর্থ","ব্যবসা","গণিত","কনভার্টার","ইউনিট কনভার্টার","স্বাস্থ্য","তারিখ ও সময়","দৈনন্দিন","সব ক্যালকুলেটর","সব","সব দেখুন","ক্যালকুলেটর",
"আপনার দরকারি সব ক্যালকুলেটর, এক জায়গায়","{n}টি বিনামূল্যে, দ্রুত ও নির্ভুল ক্যালকুলেটর: টাকা, ব্যবসা, গণিত, ইউনিট, স্বাস্থ্য ও তারিখের জন্য। কিছু ইনস্টল করতে হয় না, আর আপনি যা টাইপ করেন তা আপনার ডিভাইসের বাইরে যায় না।",
"ক্যালকুলেটর খুঁজুন, যেমন EMI, GST, BMI","কোনো ক্যালকুলেটর পাওয়া যায়নি। \u201cloan\u201d, \u201ctax\u201d, \u201carea\u201d বা \u201cweight\u201d-এর মতো ছোট শব্দ চেষ্টা করুন।",
"অর্থ, ব্যবসা, গণিত, ইউনিট, স্বাস্থ্য ও তারিখের জন্য বিনামূল্যে অনলাইন ক্যালকুলেটর। দ্রুত, নির্ভুল ও ব্যক্তিগত। আপনার সংখ্যা আপনার ব্রাউজারেই থাকে।",
"জনপ্রিয় টুল","ক্যালকুলেটর","কোম্পানি","আইনি","আমাদের সম্পর্কে","যোগাযোগ","আমরা কীভাবে হিসাব করি","সাইটম্যাপ","গোপনীয়তা নীতি","শর্তাবলী","দাবিত্যাগ","কুকি নীতি","সর্বস্বত্ব সংরক্ষিত।",
"ফলাফল শুধু তথ্যের জন্য অনুমান, আর্থিক, কর, আইনি বা চিকিৎসা পরামর্শ নয়।","ফলাফল কপি করুন","রিসেট","হোম","মূল বিষয়বস্তুতে যান","বিবরণ দিন","ফলাফল","সমাধান করা উদাহরণ","সূত্র ও পদ্ধতি","এই ক্যালকুলেটর কীভাবে ব্যবহার করবেন","সম্পর্কিত ক্যালকুলেটর","সাধারণ প্রশ্ন","ইনপুট"],
mr:["वित्त","व्यवसाय","गणित","कन्व्हर्टर","युनिट कन्व्हर्टर","आरोग्य","तारीख आणि वेळ","रोजचे","सर्व कॅल्क्युलेटर","सर्व","सर्व पहा","कॅल्क्युलेटर",
"तुम्हाला हवे ते प्रत्येक कॅल्क्युलेटर, एकाच ठिकाणी","{n} मोफत, जलद आणि अचूक कॅल्क्युलेटर: पैसा, व्यवसाय, गणित, युनिट, आरोग्य आणि तारखांसाठी. काही इन्स्टॉल करायचे नाही, आणि तुम्ही टाइप केलेले तुमच्या डिव्हाइसबाहेर जात नाही.",
"कॅल्क्युलेटर शोधा, उदा. EMI, GST, BMI","कॅल्क्युलेटर सापडले नाही. \u201cloan\u201d, \u201ctax\u201d, \u201carea\u201d किंवा \u201cweight\u201d सारखा छोटा शब्द वापरून पहा.",
"वित्त, व्यवसाय, गणित, युनिट, आरोग्य आणि तारखांसाठी मोफत ऑनलाइन कॅल्क्युलेटर. जलद, अचूक आणि खाजगी. तुमचे आकडे तुमच्या ब्राउझरमध्येच राहतात.",
"लोकप्रिय टूल्स","कॅल्क्युलेटर","कंपनी","कायदेशीर","आमच्याबद्दल","संपर्क","आम्ही गणना कशी करतो","साइटमॅप","गोपनीयता धोरण","अटी व शर्ती","अस्वीकरण","कुकी धोरण","सर्व हक्क राखीव.",
"निकाल फक्त माहितीसाठी अंदाज आहेत, आर्थिक, कर, कायदेशीर किंवा वैद्यकीय सल्ला नाहीत.","निकाल कॉपी करा","रीसेट","मुख्यपृष्ठ","मुख्य मजकुराकडे जा","तपशील भरा","निकाल","सोडवलेले उदाहरण","सूत्र आणि पद्धत","हे कॅल्क्युलेटर कसे वापरावे","संबंधित कॅल्क्युलेटर","नेहमी विचारले जाणारे प्रश्न","इनपुट"],
gu:["નાણાં","વ્યવસાય","ગણિત","કન્વર્ટર","યુનિટ કન્વર્ટર","આરોગ્ય","તારીખ અને સમય","રોજિંદા","બધા કેલ્ક્યુલેટર","બધા","બધા જુઓ","કેલ્ક્યુલેટર",
"તમને જોઈતા દરેક કેલ્ક્યુલેટર, એક જ જગ્યાએ","{n} મફત, ઝડપી અને ચોક્કસ કેલ્ક્યુલેટર: પૈસા, વ્યવસાય, ગણિત, યુનિટ, આરોગ્ય અને તારીખો માટે. કંઈ ઇન્સ્ટોલ કરવાનું નથી, અને તમે જે ટાઇપ કરો છો તે તમારા ડિવાઇસની બહાર જતું નથી.",
"કેલ્ક્યુલેટર શોધો, જેમ કે EMI, GST, BMI","કોઈ કેલ્ક્યુલેટર મળ્યું નથી. \u201cloan\u201d, \u201ctax\u201d, \u201carea\u201d અથવા \u201cweight\u201d જેવો ટૂંકો શબ્દ અજમાવો.",
"નાણાં, વ્યવસાય, ગણિત, યુનિટ, આરોગ્ય અને તારીખો માટે મફત ઓનલાઇન કેલ્ક્યુલેટર. ઝડપી, ચોક્કસ અને ખાનગી. તમારા આંકડા તમારા બ્રાઉઝરમાં જ રહે છે.",
"લોકપ્રિય ટૂલ્સ","કેલ્ક્યુલેટર","કંપની","કાનૂની","અમારા વિશે","સંપર્ક કરો","અમે ગણતરી કેવી રીતે કરીએ છીએ","સાઇટમેપ","ગોપનીયતા નીતિ","નિયમો અને શરતો","અસ્વીકરણ","કૂકી નીતિ","સર્વાધિકાર સુરક્ષિત.",
"પરિણામો માત્ર માહિતી માટેના અંદાજ છે, નાણાકીય, કર, કાનૂની કે તબીબી સલાહ નથી.","પરિણામ કોપી કરો","રીસેટ","હોમ","મુખ્ય સામગ્રી પર જાઓ","વિગતો ભરો","પરિણામ","ઉકેલેલું ઉદાહરણ","સૂત્ર અને પદ્ધતિ","આ કેલ્ક્યુલેટર કેવી રીતે વાપરવું","સંબંધિત કેલ્ક્યુલેટર","વારંવાર પૂછાતા પ્રશ્નો","ઇનપુટ"],
ta:["நிதி","வணிகம்","கணிதம்","மாற்றிகள்","அலகு மாற்றிகள்","ஆரோக்கியம்","தேதி & நேரம்","அன்றாடம்","அனைத்து கணிப்பான்கள்","அனைத்தும்","அனைத்தையும் பார்","கணிப்பான்கள்",
"உங்களுக்குத் தேவையான ஒவ்வொரு கணிப்பானும், ஒரே இடத்தில்","{n} இலவச, வேகமான, துல்லியமான கணிப்பான்கள்: பணம், வணிகம், கணிதம், அலகுகள், ஆரோக்கியம், தேதிகளுக்காக. எதையும் நிறுவ வேண்டாம், நீங்கள் தட்டச்சு செய்வது உங்கள் சாதனத்தை விட்டு வெளியே செல்லாது.",
"கணிப்பானைத் தேடுங்கள், எ.கா. EMI, GST, BMI","கணிப்பான் எதுவும் கிடைக்கவில்லை. \u201cloan\u201d, \u201ctax\u201d, \u201carea\u201d அல்லது \u201cweight\u201d போன்ற சிறிய சொல்லை முயலுங்கள்.",
"நிதி, வணிகம், கணிதம், அலகுகள், ஆரோக்கியம், தேதிகளுக்கான இலவச ஆன்லைன் கணிப்பான்கள். வேகமானவை, துல்லியமானவை, தனிப்பட்டவை. உங்கள் எண்கள் உங்கள் உலாவியிலேயே இருக்கும்.",
"பிரபல கருவிகள்","கணிப்பான்கள்","நிறுவனம்","சட்டம்","எங்களைப் பற்றி","தொடர்புக்கு","நாங்கள் எப்படிக் கணக்கிடுகிறோம்","தளவரைபடம்","தனியுரிமைக் கொள்கை","விதிமுறைகள் மற்றும் நிபந்தனைகள்","பொறுப்புத் துறப்பு","குக்கீ கொள்கை","அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
"முடிவுகள் தகவலுக்கான மதிப்பீடுகள் மட்டுமே, நிதி, வரி, சட்ட அல்லது மருத்துவ ஆலோசனை அல்ல.","முடிவை நகலெடு","மீட்டமை","முகப்பு","முதன்மை உள்ளடக்கத்திற்குச் செல்","விவரங்களை உள்ளிடுங்கள்","முடிவு","தீர்க்கப்பட்ட எடுத்துக்காட்டு","சூத்திரமும் முறையும்","இந்தக் கணிப்பானை எப்படிப் பயன்படுத்துவது","தொடர்புடைய கணிப்பான்கள்","அடிக்கடி கேட்கப்படும் கேள்விகள்","உள்ளீடுகள்"],
te:["ఆర్థికం","వ్యాపారం","గణితం","కన్వర్టర్లు","యూనిట్ కన్వర్టర్లు","ఆరోగ్యం","తేదీ & సమయం","రోజువారీ","అన్ని కాలిక్యులేటర్లు","అన్నీ","అన్నీ చూడండి","కాలిక్యులేటర్లు",
"మీకు కావలసిన ప్రతి కాలిక్యులేటర్, ఒకే చోట","{n} ఉచిత, వేగవంతమైన, ఖచ్చితమైన కాలిక్యులేటర్లు: డబ్బు, వ్యాపారం, గణితం, యూనిట్లు, ఆరోగ్యం, తేదీల కోసం. ఏమీ ఇన్‌స్టాల్ చేయనవసరం లేదు, మీరు టైప్ చేసేది మీ పరికరాన్ని వదిలి వెళ్లదు.",
"కాలిక్యులేటర్ వెతకండి, ఉదా. EMI, GST, BMI","కాలిక్యులేటర్ ఏదీ దొరకలేదు. \u201cloan\u201d, \u201ctax\u201d, \u201carea\u201d లేదా \u201cweight\u201d వంటి చిన్న పదం ప్రయత్నించండి.",
"ఆర్థికం, వ్యాపారం, గణితం, యూనిట్లు, ఆరోగ్యం, తేదీల కోసం ఉచిత ఆన్‌లైన్ కాలిక్యులేటర్లు. వేగవంతం, ఖచ్చితం, ప్రైవేట్. మీ సంఖ్యలు మీ బ్రౌజర్‌లోనే ఉంటాయి.",
"ప్రసిద్ధ టూల్స్","కాలిక్యులేటర్లు","కంపెనీ","చట్టపరమైన","మా గురించి","సంప్రదించండి","మేము ఎలా లెక్కిస్తాము","సైట్‌మ్యాప్","గోప్యతా విధానం","నిబంధనలు మరియు షరతులు","నిరాకరణ","కుకీ విధానం","అన్ని హక్కులు ప్రత్యేకించబడ్డాయి.",
"ఫలితాలు సమాచారం కోసం అంచనాలు మాత్రమే, ఆర్థిక, పన్ను, చట్టపరమైన లేదా వైద్య సలహా కాదు.","ఫలితాన్ని కాపీ చేయండి","రీసెట్","హోమ్","ప్రధాన కంటెంట్‌కు వెళ్లండి","వివరాలు నమోదు చేయండి","ఫలితం","సాధించిన ఉదాహరణ","సూత్రం మరియు పద్ధతి","ఈ కాలిక్యులేటర్‌ను ఎలా ఉపయోగించాలి","సంబంధిత కాలిక్యులేటర్లు","తరచుగా అడిగే ప్రశ్నలు","ఇన్‌పుట్లు"],
ur:["مالیات","کاروبار","ریاضی","کنورٹر","یونٹ کنورٹر","صحت","تاریخ اور وقت","روزمرہ","تمام کیلکولیٹر","تمام","سب دیکھیں","کیلکولیٹر",
"آپ کی ضرورت کا ہر کیلکولیٹر، ایک ہی جگہ","{n} مفت، تیز اور درست کیلکولیٹر: پیسہ، کاروبار، ریاضی، یونٹ، صحت اور تاریخوں کے لیے۔ کچھ انسٹال نہیں کرنا، اور آپ جو ٹائپ کرتے ہیں وہ آپ کے آلے سے باہر نہیں جاتا۔",
"کیلکولیٹر تلاش کریں، جیسے EMI، GST، BMI","کوئی کیلکولیٹر نہیں ملا۔ \u201cloan\u201d، \u201ctax\u201d، \u201carea\u201d یا \u201cweight\u201d جیسا مختصر لفظ آزمائیں۔",
"مالیات، کاروبار، ریاضی، یونٹ، صحت اور تاریخوں کے لیے مفت آن لائن کیلکولیٹر۔ تیز، درست اور نجی۔ آپ کے نمبر آپ کے براؤزر میں ہی رہتے ہیں۔",
"مقبول ٹولز","کیلکولیٹر","کمپنی","قانونی","ہمارے بارے میں","رابطہ کریں","ہم حساب کیسے کرتے ہیں","سائٹ میپ","رازداری کی پالیسی","شرائط و ضوابط","دستبرداری","کوکی پالیسی","جملہ حقوق محفوظ ہیں۔",
"نتائج صرف معلومات کے لیے اندازے ہیں، مالی، ٹیکس، قانونی یا طبی مشورہ نہیں۔","نتیجہ کاپی کریں","ری سیٹ","ہوم","مرکزی مواد پر جائیں","تفصیلات درج کریں","نتیجہ","حل شدہ مثال","فارمولا اور طریقہ","اس کیلکولیٹر کو کیسے استعمال کریں","متعلقہ کیلکولیٹر","اکثر پوچھے گئے سوالات","ان پٹ"],
ar:["المالية","الأعمال","الرياضيات","المحولات","محولات الوحدات","الصحة","التاريخ والوقت","الحياة اليومية","كل الحاسبات","الكل","عرض الكل","حاسبات",
"كل حاسبة تحتاجها، في مكان واحد","{n} حاسبة مجانية وسريعة ودقيقة للمال والأعمال والرياضيات والوحدات والصحة والتواريخ. لا حاجة إلى تثبيت أي شيء، وما تكتبه لا يغادر جهازك.",
"ابحث عن حاسبة، مثل EMI أو GST أو BMI","لم يتم العثور على حاسبة. جرّب كلمة أقصر مثل \u201cloan\u201d أو \u201ctax\u201d أو \u201carea\u201d أو \u201cweight\u201d.",
"حاسبات مجانية عبر الإنترنت للمال والأعمال والرياضيات والوحدات والصحة والتواريخ. سريعة ودقيقة وخاصة. أرقامك تبقى في متصفحك.",
"أدوات شائعة","الحاسبات","الشركة","قانوني","من نحن","اتصل بنا","كيف نحسب","خريطة الموقع","سياسة الخصوصية","الشروط والأحكام","إخلاء المسؤولية","سياسة ملفات تعريف الارتباط","جميع الحقوق محفوظة.",
"النتائج تقديرات للمعلومات فقط وليست نصيحة مالية أو ضريبية أو قانونية أو طبية.","نسخ النتيجة","إعادة ضبط","الرئيسية","انتقل إلى المحتوى","أدخل التفاصيل","النتيجة","مثال محلول","الصيغة والطريقة","كيفية استخدام هذه الحاسبة","حاسبات ذات صلة","الأسئلة الشائعة","المدخلات"],
es:["Finanzas","Negocios","Matemáticas","Conversores","Conversores de unidades","Salud","Fecha y hora","Cotidiano","Todas las calculadoras","Todas","Ver todas","calculadoras",
"Todas las calculadoras que necesitas, en un solo lugar","{n} calculadoras gratuitas, rápidas y precisas para dinero, negocios, matemáticas, unidades, salud y fechas. Nada que instalar, y lo que escribes no sale de tu dispositivo.",
"Buscar calculadoras, p. ej. EMI, GST, BMI","No se encontró ninguna calculadora. Prueba una palabra más corta como \u201cloan\u201d, \u201ctax\u201d, \u201carea\u201d o \u201cweight\u201d.",
"Calculadoras en línea gratuitas para finanzas, negocios, matemáticas, unidades, salud y fechas. Rápidas, precisas y privadas. Tus números se quedan en tu navegador.",
"Herramientas populares","Calculadoras","Empresa","Legal","Acerca de nosotros","Contáctanos","Cómo calculamos","Mapa del sitio","Política de privacidad","Términos y condiciones","Aviso legal","Política de cookies","Todos los derechos reservados.",
"Los resultados son estimaciones informativas y no constituyen asesoramiento financiero, fiscal, legal ni médico.","Copiar resultado","Restablecer","Inicio","Saltar al contenido","Introduce los datos","Resultado","Ejemplo resuelto","Fórmula y método","Cómo usar esta calculadora","Calculadoras relacionadas","Preguntas frecuentes","Datos de entrada"],
fr:["Finance","Entreprise","Maths","Convertisseurs","Convertisseurs d'unités","Santé","Date et heure","Quotidien","Toutes les calculatrices","Toutes","Tout voir","calculatrices",
"Toutes les calculatrices dont vous avez besoin, au même endroit","{n} calculatrices gratuites, rapides et précises pour l'argent, l'entreprise, les maths, les unités, la santé et les dates. Rien à installer, et ce que vous saisissez ne quitte pas votre appareil.",
"Rechercher une calculatrice, p. ex. EMI, GST, BMI","Aucune calculatrice trouvée. Essayez un mot plus court comme \u201cloan\u201d, \u201ctax\u201d, \u201carea\u201d ou \u201cweight\u201d.",
"Calculatrices en ligne gratuites pour la finance, l'entreprise, les maths, les unités, la santé et les dates. Rapides, précises et privées. Vos chiffres restent dans votre navigateur.",
"Outils populaires","Calculatrices","Société","Mentions légales","À propos","Nous contacter","Comment nous calculons","Plan du site","Politique de confidentialité","Conditions générales","Avertissement","Politique relative aux cookies","Tous droits réservés.",
"Les résultats sont des estimations à titre informatif et ne constituent pas un conseil financier, fiscal, juridique ou médical.","Copier le résultat","Réinitialiser","Accueil","Aller au contenu","Saisissez les détails","Résultat","Exemple résolu","Formule et méthode","Comment utiliser cette calculatrice","Calculatrices associées","Questions fréquentes","Données saisies"],
de:["Finanzen","Geschäft","Mathe","Umrechner","Einheitenumrechner","Gesundheit","Datum & Zeit","Alltag","Alle Rechner","Alle","Alle ansehen","Rechner",
"Alle Rechner, die Sie brauchen, an einem Ort","{n} kostenlose, schnelle und genaue Rechner für Geld, Geschäft, Mathe, Einheiten, Gesundheit und Datum. Nichts zu installieren, und Ihre Eingaben verlassen Ihr Gerät nicht.",
"Rechner suchen, z. B. EMI, GST, BMI","Kein Rechner gefunden. Versuchen Sie ein kürzeres Wort wie \u201cloan\u201d, \u201ctax\u201d, \u201carea\u201d oder \u201cweight\u201d.",
"Kostenlose Online-Rechner für Finanzen, Geschäft, Mathe, Einheiten, Gesundheit und Datum. Schnell, genau und privat. Ihre Zahlen bleiben in Ihrem Browser.",
"Beliebte Tools","Rechner","Unternehmen","Rechtliches","Über uns","Kontakt","So rechnen wir","Sitemap","Datenschutzerklärung","Nutzungsbedingungen","Haftungsausschluss","Cookie-Richtlinie","Alle Rechte vorbehalten.",
"Ergebnisse sind Schätzungen nur zur Information und keine Finanz-, Steuer-, Rechts- oder medizinische Beratung.","Ergebnis kopieren","Zurücksetzen","Startseite","Zum Inhalt springen","Angaben eingeben","Ergebnis","Durchgerechnetes Beispiel","Formel und Methode","So verwenden Sie diesen Rechner","Verwandte Rechner","Häufig gestellte Fragen","Eingaben"],
pt:["Finanças","Negócios","Matemática","Conversores","Conversores de unidades","Saúde","Data e hora","Dia a dia","Todas as calculadoras","Todas","Ver todas","calculadoras",
"Todas as calculadoras de que você precisa, em um só lugar","{n} calculadoras gratuitas, rápidas e precisas para dinheiro, negócios, matemática, unidades, saúde e datas. Nada para instalar, e o que você digita não sai do seu dispositivo.",
"Buscar calculadoras, ex.: EMI, GST, BMI","Nenhuma calculadora encontrada. Tente uma palavra mais curta como \u201cloan\u201d, \u201ctax\u201d, \u201carea\u201d ou \u201cweight\u201d.",
"Calculadoras online gratuitas para finanças, negócios, matemática, unidades, saúde e datas. Rápidas, precisas e privadas. Seus números ficam no seu navegador.",
"Ferramentas populares","Calculadoras","Empresa","Legal","Sobre nós","Fale conosco","Como calculamos","Mapa do site","Política de privacidade","Termos e condições","Aviso legal","Política de cookies","Todos os direitos reservados.",
"Os resultados são estimativas apenas informativas e não são aconselhamento financeiro, fiscal, jurídico ou médico.","Copiar resultado","Redefinir","Início","Ir para o conteúdo","Insira os detalhes","Resultado","Exemplo resolvido","Fórmula e método","Como usar esta calculadora","Calculadoras relacionadas","Perguntas frequentes","Entradas"],
ru:["Финансы","Бизнес","Математика","Конвертеры","Конвертеры единиц","Здоровье","Дата и время","Повседневное","Все калькуляторы","Все","Показать все","калькуляторы",
"Все нужные калькуляторы в одном месте","{n} бесплатных, быстрых и точных калькуляторов для денег, бизнеса, математики, единиц, здоровья и дат. Ничего не нужно устанавливать, а введённые данные не покидают ваше устройство.",
"Поиск калькулятора, например EMI, GST, BMI","Калькулятор не найден. Попробуйте более короткое слово, например \u201cloan\u201d, \u201ctax\u201d, \u201carea\u201d или \u201cweight\u201d.",
"Бесплатные онлайн-калькуляторы для финансов, бизнеса, математики, единиц, здоровья и дат. Быстро, точно и конфиденциально. Ваши числа остаются в вашем браузере.",
"Популярные инструменты","Калькуляторы","Компания","Правовая информация","О нас","Связаться с нами","Как мы считаем","Карта сайта","Политика конфиденциальности","Условия использования","Отказ от ответственности","Политика cookie","Все права защищены.",
"Результаты являются оценками только для информации и не являются финансовой, налоговой, юридической или медицинской консультацией.","Копировать результат","Сбросить","Главная","Перейти к содержимому","Введите данные","Результат","Разобранный пример","Формула и метод","Как пользоваться этим калькулятором","Похожие калькуляторы","Часто задаваемые вопросы","Входные данные"],
id:["Keuangan","Bisnis","Matematika","Konverter","Konverter satuan","Kesehatan","Tanggal & waktu","Sehari-hari","Semua kalkulator","Semua","Lihat semua","kalkulator",
"Semua kalkulator yang Anda butuhkan, di satu tempat","{n} kalkulator gratis, cepat, dan akurat untuk uang, bisnis, matematika, satuan, kesehatan, dan tanggal. Tidak perlu menginstal apa pun, dan yang Anda ketik tidak keluar dari perangkat Anda.",
"Cari kalkulator, mis. EMI, GST, BMI","Kalkulator tidak ditemukan. Coba kata yang lebih pendek seperti \u201cloan\u201d, \u201ctax\u201d, \u201carea\u201d atau \u201cweight\u201d.",
"Kalkulator online gratis untuk keuangan, bisnis, matematika, satuan, kesehatan, dan tanggal. Cepat, akurat, dan privat. Angka Anda tetap di browser Anda.",
"Alat populer","Kalkulator","Perusahaan","Hukum","Tentang kami","Hubungi kami","Cara kami menghitung","Peta situs","Kebijakan privasi","Syarat dan ketentuan","Sanggahan","Kebijakan cookie","Hak cipta dilindungi.",
"Hasil adalah perkiraan hanya untuk informasi dan bukan saran keuangan, pajak, hukum, atau medis.","Salin hasil","Atur ulang","Beranda","Lewati ke konten","Masukkan detail","Hasil","Contoh soal","Rumus dan metode","Cara menggunakan kalkulator ini","Kalkulator terkait","Pertanyaan yang sering diajukan","Masukan"],
"zh-CN":["金融","商业","数学","转换器","单位转换器","健康","日期和时间","日常","所有计算器","全部","查看全部","计算器",
"您需要的所有计算器，一站式提供","{n} 个免费、快速、准确的计算器，涵盖金钱、商业、数学、单位、健康和日期。无需安装，您输入的内容不会离开您的设备。",
"搜索计算器，例如 EMI、GST、BMI","未找到计算器。请尝试更短的词，例如 \u201cloan\u201d、\u201ctax\u201d、\u201carea\u201d 或 \u201cweight\u201d。",
"面向金融、商业、数学、单位、健康和日期的免费在线计算器。快速、准确、私密。您的数字只保留在浏览器中。",
"热门工具","计算器","公司","法律","关于我们","联系我们","我们如何计算","网站地图","隐私政策","条款和条件","免责声明","Cookie 政策","保留所有权利。",
"结果仅为供参考的估算，不构成财务、税务、法律或医疗建议。","复制结果","重置","首页","跳到内容","输入详情","结果","示例演算","公式和方法","如何使用此计算器","相关计算器","常见问题","输入"],
ja:["金融","ビジネス","数学","変換","単位変換","健康","日付と時間","日常","すべての電卓","すべて","すべて見る","電卓",
"必要な電卓がすべてここに","{n} 個の無料・高速・正確な電卓。お金、ビジネス、数学、単位、健康、日付に対応。インストール不要で、入力した内容は端末の外に出ません。",
"電卓を検索（例：EMI、GST、BMI）","電卓が見つかりません。\u201cloan\u201d、\u201ctax\u201d、\u201carea\u201d、\u201cweight\u201d のような短い語をお試しください。",
"金融、ビジネス、数学、単位、健康、日付のための無料オンライン電卓。高速・正確・プライベート。数値はブラウザ内に留まります。",
"人気ツール","電卓","会社情報","法的情報","私たちについて","お問い合わせ","計算方法","サイトマップ","プライバシーポリシー","利用規約","免責事項","Cookie ポリシー","All rights reserved.",
"結果は情報提供のみを目的とした推定値であり、財務・税務・法務・医療に関する助言ではありません。","結果をコピー","リセット","ホーム","コンテンツへスキップ","詳細を入力","結果","計算例","計算式と方法","この電卓の使い方","関連する電卓","よくある質問","入力"]
};
var CATS={Finance:0,Business:1,Math:2,Converters:3,"Unit Converters":4,Health:5,"Date & Time":6,Everyday:7};
var MAP={};E.forEach(function(s,i){MAP[s]=i});
var orig=new WeakMap(),origAttr=new WeakMap();
var NUM=/\d[\d,.]*\d|\d/g;
function full(t,F){
  var nums=[],k=t.replace(NUM,function(m){nums.push(m);return '{}'});
  var r=F[k],m;
  if(r==null&&(m=k.match(/^\{\} (.+) equals$/))&&F[m[1]])r='{} '+F[m[1]]+' के बराबर';
  if(r==null&&F.__u&&(m=k.match(/^\{\} (.+)$/))&&F.__u[m[1]]!=null)r='{} '+F.__u[m[1]];
  if(r==null&&(m=k.match(/^\{\} (.+)$/))&&F[m[1]]&&!/^[A-Z]{1,3}$/.test(m[1]))r='{} '+F[m[1]];
  if(r==null&&F.__u){var U=F.__u,u=function(x){return U[x]!=null?U[x]:null},q;
    if((q=k.match(/^Price for \{\} (.+)$/))&&u(q[1]))r='{} '+u(q[1])+' की कीमत';
    else if((q=k.match(/^Quantity in (.+)$/))&&u(q[1]))r=u(q[1])+' में मात्रा';
    else if((q=k.match(/^Rate per \{\} (.+)$/))&&u(q[1]))r='प्रति {} '+u(q[1])+' दर';
    else if((q=k.match(/^Rate per (.+)$/))&&u(q[1]))r='प्रति '+u(q[1])+' दर';
    else if((q=k.match(/^Pack ([ABC]) at (.+) per (.+)$/))&&u(q[3]))r='पैक '+q[1]+' '+q[2]+' प्रति '+u(q[3])+' पर';
    else if((q=k.match(/^Pack ([ABC]) price per (.+)$/))&&u(q[2]))r='पैक '+q[1]+' की कीमत प्रति '+u(q[2]);
    else if((q=k.match(/^Saving per (.+) vs Pack ([ABC])$/))&&u(q[1]))r='पैक '+q[2]+' की तुलना में प्रति '+u(q[1])+' बचत';
    else if((q=k.match(/^Saving on \{\} (.+) vs Pack ([ABC])$/))&&u(q[1]))r='पैक '+q[2]+' की तुलना में {} '+u(q[1])+' पर बचत';
    else if((q=k.match(/^Pack ([ABC]) is cheaper than Pack ([ABC]) by$/)))r='पैक '+q[1]+', पैक '+q[2]+' से सस्ता है';
  }
  if(r==null&&F.__w){var ch=0,k2=k.replace(/\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|February|March|April|May|June|July|August|September|October|November|December)\b/g,function(w){ch++;return F.__w[w]});if(ch)r=k2}
  if(r==null)return null;var i=0;
  return r.replace(/\{\}/g,function(){return i<nums.length?nums[i++]:''});
}
function tr(t,T){
  if(t in MAP)return T[MAP[t]];
  var m;
  if((m=t.match(/^View all (\d+)$/)))return T[10]+' '+m[1];
  if((m=t.match(/^(\d+) calculators?( for \u201c.*\u201d)?$/)))return m[1]+' '+T[11]+(m[2]?' '+m[2].slice(5):'');
  if((m=t.match(/^(.+) calculators$/))&&m[1] in CATS)return T[CATS[m[1]]]+' '+T[11];
  if((m=t.match(/^(\d+) free, fast and accurate calculators /)))return T[13].replace('{n}',m[1]);
  if(t.indexOf('All rights reserved.')>-1)return t.replace('All rights reserved.',T[29]);
  return null;
}
var PH={"Search calculators, e.g. EMI, GST, BMI":14};
function apply(lang){
  var F=(window.CH_FULL||{})[lang],T=D[lang];if(!T&&!F&&lang!=='en')return false;
  if(!T)T=D.hi;
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,list=[];
  while((n=w.nextNode())){var p=n.parentElement;if(!p||/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName)||p.closest('[translate="no"],.curpop'))continue;list.push(n)}
  list.forEach(function(n){
    if(!orig.has(n)){var t0=n.nodeValue.trim();if(!t0)return;orig.set(n,n.nodeValue)}
    var src=orig.get(n);if(src==null)return;var t=src.trim();
    if(lang==='en'){n.nodeValue=src;return}
    var t1=t.replace(/\s+/g,' '),r=F?full(t1,F):null;if(r==null)r=tr(t,T);
    if(r!=null){var a=src.match(/^\s*/)[0],b=src.match(/\s*$/)[0];n.nodeValue=a+r+b}
  });
  document.querySelectorAll('[placeholder],[aria-label],[title]').forEach(function(e){
    if(e.closest('.curpop,#langpop,[translate="no"]'))return;
    ['placeholder','aria-label','title'].forEach(function(at){var v=e.getAttribute(at);if(!v)return;
      var key='o_'+at,st=origAttr.get(e)||{};if(!(key in st)){st[key]=v;origAttr.set(e,st)}
      var o=st[key],r=null;if(lang!=='en'){if(F)r=full(o.replace(/\s+/g,' ').trim(),F);if(r==null&&e.id==='q')r=T[14]}
      e.setAttribute(at,r!=null?r:o)})});
  document.documentElement.setAttribute('lang',lang==='zh-CN'?'zh':lang);
  return true;
}
window.CH_I18N={apply:apply,has:function(l){return !!D[l]||!!(window.CH_FULL&&window.CH_FULL[l])},hasFull:function(l){return !!(window.CH_FULL&&window.CH_FULL[l])},tr:tr,D:D,E:E,CATS:CATS};
})();

(function(){
'use strict';
/* language picker: code|native name|English name */
var L=("en|English|English;hi|हिन्दी|Hindi;bn|বাংলা|Bengali;mr|मराठी|Marathi;te|తెలుగు|Telugu;ta|தமிழ்|Tamil;gu|ગુજરાતી|Gujarati;ur|اردو|Urdu;kn|ಕನ್ನಡ|Kannada;ml|മലയാളം|Malayalam;pa|ਪੰਜਾਬੀ|Punjabi;or|ଓଡ଼ିଆ|Odia;as|অসমীয়া|Assamese;ne|नेपाली|Nepali;si|සිංහල|Sinhala;sd|سنڌي|Sindhi;"
+"es|Español|Spanish;fr|Français|French;de|Deutsch|German;pt|Português|Portuguese;it|Italiano|Italian;nl|Nederlands|Dutch;ru|Русский|Russian;uk|Українська|Ukrainian;pl|Polski|Polish;cs|Čeština|Czech;sk|Slovenčina|Slovak;hu|Magyar|Hungarian;ro|Română|Romanian;bg|Български|Bulgarian;el|Ελληνικά|Greek;sv|Svenska|Swedish;no|Norsk|Norwegian;da|Dansk|Danish;fi|Suomi|Finnish;is|Íslenska|Icelandic;"
+"ar|العربية|Arabic;fa|فارسی|Persian;iw|עברית|Hebrew;tr|Türkçe|Turkish;az|Azərbaycan|Azerbaijani;ka|ქართული|Georgian;hy|Հայերեն|Armenian;kk|Қазақша|Kazakh;uz|Oʻzbekcha|Uzbek;ky|Кыргызча|Kyrgyz;tg|Тоҷикӣ|Tajik;tk|Türkmençe|Turkmen;mn|Монгол|Mongolian;ps|پښتو|Pashto;ku|Kurdî|Kurdish;ug|ئۇيغۇرچە|Uyghur;"
+"zh-CN|简体中文|Chinese Simplified;zh-TW|繁體中文|Chinese Traditional;ja|日本語|Japanese;ko|한국어|Korean;th|ไทย|Thai;vi|Tiếng Việt|Vietnamese;id|Bahasa Indonesia|Indonesian;ms|Bahasa Melayu|Malay;tl|Filipino|Filipino Tagalog;my|မြန်မာ|Burmese;km|ខ្មែរ|Khmer;lo|ລາວ|Lao;jw|Basa Jawa|Javanese;su|Basa Sunda|Sundanese;ceb|Cebuano|Cebuano;"
+"sw|Kiswahili|Swahili;am|አማርኛ|Amharic;ha|Hausa|Hausa;yo|Yorùbá|Yoruba;ig|Igbo|Igbo;zu|isiZulu|Zulu;xh|isiXhosa|Xhosa;af|Afrikaans|Afrikaans;so|Soomaali|Somali;sn|chiShona|Shona;st|Sesotho|Sesotho;ny|Chichewa|Chichewa;mg|Malagasy|Malagasy;rw|Kinyarwanda|Kinyarwanda;lg|Luganda|Luganda;ak|Twi|Twi Akan;ti|ትግርኛ|Tigrinya;"
+"sq|Shqip|Albanian;sr|Српски|Serbian;hr|Hrvatski|Croatian;bs|Bosanski|Bosnian;sl|Slovenščina|Slovenian;mk|Македонски|Macedonian;lt|Lietuvių|Lithuanian;lv|Latviešu|Latvian;et|Eesti|Estonian;be|Беларуская|Belarusian;mt|Malti|Maltese;ga|Gaeilge|Irish;gd|Gàidhlig|Scottish Gaelic;cy|Cymraeg|Welsh;ca|Català|Catalan;gl|Galego|Galician;eu|Euskara|Basque;lb|Lëtzebuergesch|Luxembourgish;fy|Frysk|Frisian;co|Corsu|Corsican;yi|ייִדיש|Yiddish;la|Latina|Latin;eo|Esperanto|Esperanto;tt|Татарча|Tatar;"
+"ht|Kreyòl ayisyen|Haitian Creole;haw|ʻŌlelo Hawaiʻi|Hawaiian;mi|Māori|Maori;sm|Gagana Samoa|Samoan;hmn|Hmong|Hmong").split(';').map(function(s){var p=s.split('|');return {c:p[0],n:p[1],e:p[2]}});
var RTL={ar:1,fa:1,iw:1,ur:1,ps:1,sd:1,ug:1,yi:1,ku:0};
var $=function(s){return document.querySelector(s)};
var lb=$('#langbtn'),pop=$('#langpop'),sr=$('#langsearch'),lst=$('#langlist');
if(!lb||!pop)return;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function get(){try{var m=document.cookie.match(/(?:^|;\s*)googtrans=\/[^\/]*\/([^;]+)/);return m?decodeURIComponent(m[1]):'en'}catch(e){return 'en'}}
function setCookie(v){
  var h=location.hostname,exp=v?'':';expires=Thu, 01 Jan 1970 00:00:00 GMT',val=v?'/en/'+v:'';
  var ds=[''];if(h.indexOf('.')>-1&&!/^\d+(\.\d+){3}$/.test(h)){ds.push(';domain='+h);ds.push(';domain=.'+h.replace(/^www\./,''))}
  ds.forEach(function(d){try{document.cookie='googtrans='+val+';path=/'+d+exp+';SameSite=Lax'}catch(e){}});
}
var cur=get();if(!L.some(function(x){return x.c===cur}))cur='en';
function byCode(c){for(var i=0;i<L.length;i++)if(L[i].c===c)return L[i];return L[0]}
function label(c){return c.split('-')[0].toUpperCase()}
$('#langcode').textContent=label(cur);
function item(l){return '<button type="button" class="cur-item lang-item'+(l.c===cur?' on':'')+'" data-code="'+l.c+'" translate="no"><span class="cs">'+label(l.c)+'</span><span class="ct"><b>'+esc(l.n)+'</b><small>'+esc(l.e)+'</small></span></button>'}
function fill(q){
  q=(q||'').toLowerCase().trim();var h;
  if(!q)h='<div class="cur-h" translate="no">Languages ('+L.length+')</div>'+L.map(item).join('');
  else{var w=q.split(/\s+/),r=L.filter(function(l){var s=(l.c+' '+l.n+' '+l.e).toLowerCase();return w.every(function(x){return s.indexOf(x)>-1})});h=r.length?r.map(item).join(''):'<p class="cur-none" translate="no">No language found. Try the English name, such as &ldquo;Spanish&rdquo;.</p>'}
  lst.innerHTML=h;
}
function closePop(){if(!pop.hidden){pop.hidden=true;lb.setAttribute('aria-expanded','false')}}
function openPop(){var cp=$('#curpop');if(cp&&!cp.hidden){cp.hidden=true;var cb=$('#curbtn');if(cb)cb.setAttribute('aria-expanded','false')}
  sr.value='';fill('');pop.hidden=false;lb.setAttribute('aria-expanded','true');
  var r=lb.getBoundingClientRect(),w=pop.offsetWidth;pop.style.top=Math.round(r.bottom+8)+'px';pop.style.right=Math.max(12,Math.min(Math.round(innerWidth-r.right),innerWidth-12-w))+'px';sr.focus();lst.scrollTop=0}
function setBtn(){$('#langcode').textContent=label(cur)}
var mode='',gLoaded=false,gTimer=0,obs=null,busy=false;
var noted=false;function note(m){var t=$('#toast');if(t){t.textContent=m;t.style.opacity=1;setTimeout(function(){t.style.opacity=0},7000)}}
function dictOn(){
  var I=window.CH_I18N;if(!I||!I.has(cur)){mode='none';return}
  mode='dict';busy=true;I.apply(cur);busy=false;if(!noted){noted=true;note('Full-page translation needs Google Translate, which could not load here. Menu, headings and main buttons are translated; the rest stays in English.')}
  if(!obs){var tm=0;obs=new MutationObserver(function(){if(busy||mode!=='dict')return;clearTimeout(tm);tm=setTimeout(function(){busy=true;window.CH_I18N.apply(cur);busy=false},60)});obs.observe(document.body,{childList:true,subtree:true,characterData:true})}
}
function dictOff(){mode='';if(window.CH_I18N){busy=true;window.CH_I18N.apply('en');busy=false}}
function googleReady(){return document.documentElement.className.indexOf('translated-')>-1}
function useCombo(c){var el=document.querySelector('select.goog-te-combo');if(!el)return false;el.value=c;el.dispatchEvent(new Event('change'));return true}
function startGoogle(){
  clearTimeout(gTimer);
  if(gLoaded){mode='google';if(!useCombo(cur)){location.reload()}return}
  window.chTranslateInit=function(){try{new google.translate.TranslateElement({pageLanguage:'en',autoDisplay:false,layout:google.translate.TranslateElement.InlineLayout.SIMPLE},'google_translate_element')}catch(e){}};
  var sc=document.createElement('script');sc.async=true;sc.src='https://translate.google.com/translate_a/element.js?cb=chTranslateInit';
  sc.onload=function(){gLoaded=true;mode='google';gTimer=setTimeout(function(){if(!googleReady())dictOn()},5000)};
  sc.onerror=function(){dictOn()};
  document.body.appendChild(sc);
  gTimer=setTimeout(function(){if(!gLoaded)dictOn()},4000);
}
var FULLL={hi:1};
function loadFull(c,cb){
  if(window.CH_FULL&&window.CH_FULL[c])return cb();
  var base=(function(){var a=document.querySelectorAll('script[src*="ui.js"]');return a.length?a[a.length-1].src.replace(/ui\.js.*$/,''):'assets/'})();
  var sc=document.createElement('script');sc.src=base+'lang-'+c+'.js';sc.onload=cb;sc.onerror=cb;document.body.appendChild(sc);
}
function activate(c,first){
  cur=c;setBtn();document.documentElement.classList.add('chlang');
  if(RTL[c])document.documentElement.classList.add('rtl-text');else document.documentElement.classList.remove('rtl-text');
  if(mode==='dict')dictOff();
  clearTimeout(gTimer);
  if(FULLL[c]){loadFull(c,function(){if(cur===c){noted=true;dictOn()}});return}
  startGoogle();
}
function choose(c){
  closePop();if(c===cur)return;
  try{localStorage.setItem('ch-lang',c)}catch(e){}
  if(c==='en'){setCookie('');cur='en';setBtn();location.reload();return}
  setCookie(c);activate(c);
}
lb.addEventListener('click',function(e){e.stopPropagation();if(pop.hidden)openPop();else closePop()});
sr.addEventListener('input',function(){fill(sr.value)});
sr.addEventListener('keydown',function(e){if(e.key==='Enter'){var f=lst.querySelector('.lang-item');if(f)choose(f.dataset.code)}});
lst.addEventListener('click',function(e){var b=e.target.closest('.lang-item');if(b)choose(b.dataset.code)});
document.addEventListener('click',function(e){if(!e.target.closest('#langpop'))closePop()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closePop()});
/* currency popup closes language popup */
var cb2=$('#curbtn');if(cb2)cb2.addEventListener('click',closePop);
/* restore a saved language on every page */
if(cur==='en'){var sv='';try{sv=localStorage.getItem('ch-lang')||''}catch(e){}if(sv&&sv!=='en'&&L.some(function(x){return x.c===sv})){cur=sv;setCookie(sv)}}
if(cur!=='en')activate(cur,true);
})();
