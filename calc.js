(function(){'use strict';
const CALCS=[];
const state={cur:'₹',code:'INR',cname:'Indian Rupee'};
const add=c=>{CALCS.push(c);return c};
const LAKH=['INR','PKR','NPR','BDT','LKR'],ZERO=['JPY','KRW','VND','CLP','PYG','UGX','RWF','XAF','XOF','GNF','ISK','KMF','DJF','VUV','XPF','BIF','IDR'];
const loc=()=>LAKH.includes(state.code)?'en-IN':'en-US';
const isNum=x=>typeof x==='number'&&isFinite(x);
const expo=n=>n.toExponential(6).replace(/\.?0+e/,'e').replace('e+','e');
function N(n,d=2){
  if(!isNum(n))return '—';
  const a=Math.abs(n);
  if(a>=1e21||(a>0&&a<1e-9))return expo(n);
  if(a<0.5*Math.pow(10,-d))n=0;
  return n.toLocaleString(loc(),{maximumFractionDigits:d});
}
function M(n,d=2){
  if(!isNum(n))return '—';
  if(d===2&&ZERO.includes(state.code))d=0;
  if(Math.abs(n)>=1e21)return state.cur+expo(n);
  const z=Math.abs(n)<0.5*Math.pow(10,-d);
  const s=Math.abs(z?0:n).toLocaleString(loc(),{minimumFractionDigits:d,maximumFractionDigits:d});
  return (n<0&&!z?'-':'')+state.cur+s;
}
const P=(n,d=2)=>isNum(n)?N(n,d)+'%':'—';
function S(n){
  if(!isNum(n))return '—';
  if(n===0)return '0';
  const a=Math.abs(n);
  if(a>=1e15||a<1e-6)return expo(n);
  let d;
  if(a>=1)d=Math.max(0,Math.min(10,10-(Math.floor(Math.log10(a))+1)));
  else d=Math.min(15,-Math.floor(Math.log10(a))-1+10);
  return n.toLocaleString(loc(),{maximumFractionDigits:d});
}
function fmtBig(b){
  const s=b.toString();
  if(s.length<=21)return b.toLocaleString(loc());
  return s[0]+'.'+s.slice(1,7)+' × 10^'+(s.length-1)+' ('+s.length+' digits)';
}
/* ---------- dates (all UTC so results never shift with time zone) ---------- */
const p2=n=>String(n).padStart(2,'0');
const todayISO=(off=0)=>{const d=new Date();d.setDate(d.getDate()+off);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())};
const D=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||'');if(!m)return null;const t=Date.UTC(+m[1],+m[2]-1,+m[3]);const d=new Date(t);return d.getUTCMonth()===+m[2]-1?t:null};
const DAY=86400000;
const dim=(y,m)=>new Date(Date.UTC(y,m+1,0)).getUTCDate();
const fdate=(t,full=true)=>new Date(t).toLocaleDateString('en-IN',{timeZone:'UTC',weekday:full?'long':undefined,day:'numeric',month:'long',year:'numeric'});
function ymd(a,b){
  const A=new Date(a),B=new Date(b);
  let tm=(B.getUTCFullYear()-A.getUTCFullYear())*12+B.getUTCMonth()-A.getUTCMonth();
  if(addMonths(a,tm)>b)tm--;
  const d=Math.round((b-addMonths(a,tm))/DAY);
  return {y:Math.floor(tm/12),m:tm%12,d};
}
const plural=(n,w)=>n+' '+w+(n===1?'':'s');
const ymdText=o=>[plural(o.y,'year'),plural(o.m,'month'),plural(o.d,'day')].join(', ');
function addMonths(t,k){
  const d=new Date(t);const tot=d.getUTCFullYear()*12+d.getUTCMonth()+k;
  const y=Math.floor(tot/12),m=tot-y*12;
  return Date.UTC(y,m,Math.min(d.getUTCDate(),dim(y,m)));
}
/* ---------- number theory ---------- */
const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a};
const gcdB=(a,b)=>{while(b>0n){[a,b]=[b,a%b]}return a};
function isPrime(n){if(n<2)return false;if(n<4)return true;if(n%2===0||n%3===0)return false;for(let i=5;i*i<=n;i+=6){if(n%i===0||n%(i+2)===0)return false}return true}
function factorize(n){const f=[];for(let p=2;p*p<=n;p+=(p===2?1:2)){let c=0;while(n%p===0){n/=p;c++}if(c)f.push([p,c])}if(n>1)f.push([n,1]);return f}
const sup=n=>String(n).replace(/\d/g,c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]);
function factBig(n){let r=1n;for(let i=2n;i<=BigInt(n);i++)r*=i;return r}
/* ---------- number to words ---------- */
const ONES=['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'];
const TENS=['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];
const w99=n=>n<20?ONES[n]:TENS[Math.floor(n/10)]+(n%10?'-'+ONES[n%10]:'');
const w999=n=>{const h=Math.floor(n/100),r=n%100;return (h?ONES[h]+' Hundred'+(r?' ':''):'')+(r?w99(r):'')};
function wordsIN(n){
  if(n===0)return 'Zero';
  const out=[];const cr=Math.floor(n/1e7);let r=n%1e7;
  if(cr)out.push(wordsIN(cr)+' Crore');
  const lk=Math.floor(r/1e5);r%=1e5;if(lk)out.push(w99(lk)+' Lakh');
  const th=Math.floor(r/1e3);r%=1e3;if(th)out.push(w99(th)+' Thousand');
  if(r)out.push(w999(r));
  return out.join(' ');
}
function wordsIntl(n){
  if(n===0)return 'Zero';
  const sc=['','Thousand','Million','Billion','Trillion'];const out=[];let i=0;
  while(n>0){const g=n%1000;if(g)out.unshift(w999(g)+(sc[i]?' '+sc[i]:''));n=Math.floor(n/1000);i++}
  return out.join(' ');
}
/* ---------- expression evaluator (no eval) ---------- */
function evalExpr(src,deg){
  const s=src.replace(/×/g,'*').replace(/÷/g,'/').replace(/[−–]/g,'-').replace(/π/g,'pi').replace(/√/g,'sqrt').replace(/\s+/g,'').toLowerCase();
  let i=0;const bad=()=>{throw new Error('Invalid expression')};
  const pk=()=>s[i];
  const rad=x=>deg?x*Math.PI/180:x, back=x=>deg?x*180/Math.PI:x;
  const snap=x=>Math.abs(x)<1e-12?0:x;
  const F={sin:x=>snap(Math.sin(rad(x))),cos:x=>snap(Math.cos(rad(x))),tan:x=>snap(Math.tan(rad(x))),asin:x=>back(Math.asin(x)),acos:x=>back(Math.acos(x)),atan:x=>back(Math.atan(x)),sinh:Math.sinh,cosh:Math.cosh,tanh:Math.tanh,log:Math.log10,ln:Math.log,sqrt:Math.sqrt,cbrt:Math.cbrt,abs:Math.abs,exp:Math.exp};
  function expr(){let v=term();while(pk()==='+'||pk()==='-'){const o=s[i++];const r=term();v=o==='+'?v+r:v-r}return v}
  function term(){let v=unary();for(;;){const c=pk();if(c==='*'||c==='/'){i++;const r=unary();v=c==='*'?v*r:v/r}else if(c==='('||(c&&/[a-z]/.test(c))){v*=unary()}else break}return v}
  function unary(){if(pk()==='-'){i++;return -unary()}if(pk()==='+'){i++;return unary()}return pow()}
  function pow(){const b=post();if(pk()==='^'){i++;return Math.pow(b,unary())}return b}
  function post(){let v=prim();for(;;){if(pk()==='!'){i++;if(!Number.isInteger(v)||v<0||v>170)bad();let r=1;for(let k=2;k<=v;k++)r*=k;v=r}else if(pk()==='%'){i++;v/=100}else break}return v}
  function prim(){
    const rest=s.slice(i);let m;
    if((m=/^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/.exec(rest))){i+=m[0].length;return parseFloat(m[0])}
    if(pk()==='('){i++;const v=expr();if(pk()!==')')bad();i++;return v}
    if((m=/^[a-z]+/.exec(rest))){
      const n=m[0];i+=n.length;
      if(n==='pi')return Math.PI;if(n==='e')return Math.E;
      if(F[n]){if(pk()!=='(')bad();i++;const a=expr();if(pk()!==')')bad();i++;return F[n](a)}
      bad();
    }
    bad();
  }
  const r=expr();if(i!==s.length)bad();
  if(!isFinite(r))throw new Error(Number.isNaN(r)?'Not a real number':'Cannot divide by zero');
  return parseFloat(r.toPrecision(12));
}
/* ---------- unit converter factory ---------- */
function conv(id,t,g,d,units,def,info,faq){
  return add({id,cat:'units',t,g,d,conv:true,units,
    f:[{id:'v',l:'Value',def:1},{id:'a',l:'From',t:'select',o:units.map(u=>[u[0],u[1]]),def:def[0]},{id:'b',l:'To',t:'select',o:units.map(u=>[u[0],u[1]]),def:def[1]}],
    info,faq,
    compute(v){
      const U=Object.fromEntries(units.map(u=>[u[0],u]));const A=U[v.a],B=U[v.b];
      const out=x=>x*A[2]/B[2];
      const r=out(v.v);
      return {hero:{l:v.v!==1?S(v.v)+' '+A[1]+' equals':'1 '+A[1]+' equals',v:S(r)+' '+B[1]},
        rows:units.filter(u=>u[0]!==v.a).map(u=>[u[1],S(v.v*A[2]/u[2])]),rowsTitle:'In other units'};
    }});
}

const cmpF=(r,n)=>r===0?n:null;
add({id:'emi-calculator',cat:'finance',t:'EMI Calculator',g:'EMI',d:'Monthly EMI, total interest and total payment for a home, car or personal loan.',
f:[{id:'p',l:'Loan amount',u:'cur',def:2500000,gt:0},{id:'r',l:'Interest rate (per year)',u:'%',def:8.5,min:0,max:100,chips:[7,8.5,10,12]},{id:'n',l:'Loan tenure',def:20,gt:0},{id:'tu',l:'Tenure in',t:'select',o:[['y','Years'],['m','Months']],def:'y'}],
info:'EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), where P is the loan amount, r is the monthly interest rate (annual rate ÷ 12 ÷ 100) and n is the number of monthly instalments.',
faq:[['How is EMI calculated?','EMI uses the reducing balance method. Each month interest is charged on the outstanding principal, and the rest of the instalment repays principal.'],['Does a longer tenure reduce EMI?','Yes, the monthly EMI falls, but you pay more total interest because the loan stays outstanding for longer.']],
compute(v){
  const n=Math.round(v.tu==='y'?v.n*12:v.n);
  if(n<1)return {err:'Tenure must be at least 1 month.'};
  if(n>1200)return {err:'Tenure can be at most 100 years.'};
  const r=v.r/1200;
  const emi=r===0?v.p/n:v.p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
  let bal=v.p;const yrs=[];
  for(let m=1;m<=n;m++){const i=bal*r,pr=emi-i;bal-=pr;const y=Math.ceil(m/12)-1;yrs[y]=yrs[y]||[0,0];yrs[y][0]+=pr;yrs[y][1]+=i;yrs[y][2]=Math.max(bal,0)}
  const total=emi*n,intr=total-v.p;
  return {hero:{l:'Monthly EMI',v:M(emi)},parts:[['Principal',v.p,'var(--accent)'],['Interest',intr,'var(--warn)']],
    rows:[['Loan amount',M(v.p)],['Total interest',M(intr)],['Total payment',M(total)],['Number of EMIs',N(n,0)]],
    table:{h:['Year','Principal paid','Interest paid','Balance'],r:yrs.map((y,k)=>[k+1,M(y[0],0),M(y[1],0),M(y[2],0)]),title:'Year-wise repayment schedule'}};
}});
function growth(rows,yrs,fn){const r=[];for(let k=1;k<=Math.min(yrs,60);k++){const x=fn(k);r.push([k,M(x[0],0),M(x[1]-x[0],0),M(x[1],0)])}return r}
add({id:'sip-calculator',cat:'finance',t:'SIP Calculator',g:'SIP',d:'Estimate the future value of a monthly SIP in mutual funds.',
f:[{id:'m',l:'Monthly investment',u:'cur',def:10000,gt:0},{id:'r',l:'Expected return (per year)',u:'%',def:12,min:0,max:100,chips:[8,10,12,15]},{id:'y',l:'Investment period',u:'years',def:15,gt:0,max:60}],
info:'Future value = P × [((1 + i)^n − 1) ÷ i] × (1 + i), where P is the monthly amount, i is the monthly return (annual ÷ 12 ÷ 100) and n is the number of months. Each instalment is assumed to be invested at the start of the month.',
faq:[['Is the SIP return guaranteed?','No. Market-linked returns vary. The calculator shows what you would get if the return stayed constant every year.'],['Which formula does it use?','The standard future value of an annuity due with monthly compounding.']],
compute(v){
  const n=Math.round(v.y*12),i=v.r/1200;
  const fv=k=>{const q=Math.round(k*12);return i===0?v.m*q:v.m*(Math.pow(1+i,q)-1)/i*(1+i)};
  const tot=fv(v.y),inv=v.m*n;
  return {hero:{l:'Expected value',v:M(tot)},parts:[['Invested',inv,'var(--accent)'],['Estimated returns',tot-inv,'var(--good)']],
    rows:[['Total invested',M(inv)],['Estimated returns',M(tot-inv)],['Maturity value',M(tot)]],
    table:{h:['Year','Invested','Returns','Value'],r:growth(0,Math.ceil(v.y),k=>[v.m*Math.round(k*12),fv(k)]),title:'Year-wise growth'}};
}});
add({id:'lumpsum-calculator',cat:'finance',t:'Lumpsum Calculator',g:'LS',d:'Growth of a one-time investment at a fixed yearly return.',
f:[{id:'p',l:'Investment amount',u:'cur',def:500000,gt:0},{id:'r',l:'Expected return (per year)',u:'%',def:12,min:0,max:100,chips:[8,10,12,15]},{id:'y',l:'Investment period',u:'years',def:10,gt:0,max:60}],
info:'Future value = P × (1 + r)^t, where r is the annual return as a decimal and t is the number of years.',
compute(v){
  const fv=k=>v.p*Math.pow(1+v.r/100,k),tot=fv(v.y);
  return {hero:{l:'Maturity value',v:M(tot)},parts:[['Invested',v.p,'var(--accent)'],['Returns',tot-v.p,'var(--good)']],
    rows:[['Invested amount',M(v.p)],['Estimated returns',M(tot-v.p)],['Maturity value',M(tot)]],
    table:{h:['Year','Invested','Returns','Value'],r:growth(0,Math.ceil(v.y),k=>[v.p,fv(k)]),title:'Year-wise growth'}};
}});
add({id:'compound-interest-calculator',cat:'finance',t:'Compound Interest Calculator',g:'CI',d:'Compound interest with yearly, half-yearly, quarterly, monthly or daily compounding.',
f:[{id:'p',l:'Principal',u:'cur',def:100000,gt:0},{id:'r',l:'Interest rate (per year)',u:'%',def:7,min:0,max:100},{id:'t',l:'Time',u:'years',def:5,gt:0,max:100},{id:'n',l:'Compounding',t:'select',o:[['1','Yearly'],['2','Half-yearly'],['4','Quarterly'],['12','Monthly'],['365','Daily']],def:'1'}],
info:'A = P × (1 + r ÷ n)^(n × t), where P is the principal, r the annual rate as a decimal, n the compounding periods per year and t the time in years. Compound interest = A − P.',
compute(v){
  const n=+v.n,fv=k=>v.p*Math.pow(1+v.r/100/n,n*k),a=fv(v.t),eff=(Math.pow(1+v.r/100/n,n)-1)*100;
  return {hero:{l:'Maturity amount',v:M(a)},parts:[['Principal',v.p,'var(--accent)'],['Interest',a-v.p,'var(--good)']],
    rows:[['Principal',M(v.p)],['Compound interest',M(a-v.p)],['Total amount',M(a)],['Effective annual rate',P(eff)]],
    table:{h:['Year','Principal','Interest','Amount'],r:growth(0,Math.ceil(v.t),k=>[v.p,fv(k)]),title:'Year-wise growth'}};
}});
add({id:'simple-interest-calculator',cat:'finance',t:'Simple Interest Calculator',g:'SI',d:'Simple interest and total amount on a principal.',
f:[{id:'p',l:'Principal',u:'cur',def:100000,gt:0},{id:'r',l:'Interest rate (per year)',u:'%',def:8,min:0},{id:'t',l:'Time',def:3,gt:0},{id:'tu',l:'Time in',t:'select',o:[['y','Years'],['m','Months'],['d','Days']],def:'y'}],
info:'Simple interest = P × R × T ÷ 100, where T is in years. Months are divided by 12 and days by 365.',
compute(v){
  const T=v.tu==='y'?v.t:v.tu==='m'?v.t/12:v.t/365,si=v.p*v.r*T/100;
  return {hero:{l:'Simple interest',v:M(si)},parts:[['Principal',v.p,'var(--accent)'],['Interest',si,'var(--good)']],rows:[['Principal',M(v.p)],['Interest earned',M(si)],['Total amount',M(v.p+si)]]};
}});
add({id:'fd-calculator',cat:'finance',t:'FD Calculator',g:'FD',d:'Maturity value of a fixed deposit with quarterly or other compounding.',
f:[{id:'p',l:'Deposit amount',u:'cur',def:500000,gt:0},{id:'r',l:'Interest rate (per year)',u:'%',def:7,min:0,max:100,chips:[6.5,7,7.5]},{id:'t',l:'Tenure',def:5,gt:0},{id:'tu',l:'Tenure in',t:'select',o:[['y','Years'],['m','Months']],def:'y'},{id:'n',l:'Compounding',t:'select',o:[['4','Quarterly'],['12','Monthly'],['2','Half-yearly'],['1','Yearly']],def:'4'}],
info:'Maturity = P × (1 + r ÷ (100 × n))^(n × t). Most Indian banks compound FD interest quarterly (n = 4). Cumulative FD is assumed.',
compute(v){
  const t=v.tu==='y'?v.t:v.t/12,n=+v.n,a=v.p*Math.pow(1+v.r/100/n,n*t),eff=(Math.pow(1+v.r/100/n,n)-1)*100;
  return {hero:{l:'Maturity amount',v:M(a)},parts:[['Deposit',v.p,'var(--accent)'],['Interest',a-v.p,'var(--good)']],rows:[['Deposit',M(v.p)],['Interest earned',M(a-v.p)],['Maturity value',M(a)],['Effective annual yield',P(eff)]]};
}});
add({id:'rd-calculator',cat:'finance',t:'RD Calculator',g:'RD',d:'Maturity of a recurring deposit with quarterly compounding.',
f:[{id:'d',l:'Monthly deposit',u:'cur',def:5000,gt:0},{id:'r',l:'Interest rate (per year)',u:'%',def:6.5,min:0,max:100},{id:'t',l:'Tenure',def:3,gt:0},{id:'tu',l:'Tenure in',t:'select',o:[['y','Years'],['m','Months']],def:'y'}],
info:'Each monthly deposit earns interest compounded quarterly until maturity: Maturity = Σ D × (1 + r ÷ 400)^(4 × months remaining ÷ 12), summed over every deposit.',
compute(v){
  const n=Math.round(v.tu==='y'?v.t*12:v.t);if(n<1||n>1200)return {err:'Tenure must be between 1 month and 100 years.'};
  let mat=0;for(let k=1;k<=n;k++)mat+=v.d*Math.pow(1+v.r/400,4*(n-k+1)/12);
  const inv=v.d*n;
  return {hero:{l:'Maturity amount',v:M(mat)},parts:[['Deposited',inv,'var(--accent)'],['Interest',mat-inv,'var(--good)']],rows:[['Total deposited',M(inv)],['Interest earned',M(mat-inv)],['Maturity value',M(mat)]],note:'Banks may round or compute interest slightly differently, so the final figure can differ by a small amount.'};
}});
add({id:'ppf-calculator',cat:'finance',t:'PPF Calculator',g:'PPF',d:'Estimate the maturity of a Public Provident Fund account.',
f:[{id:'d',l:'Yearly deposit',u:'cur',def:150000,gt:0,max:150000},{id:'r',l:'Interest rate (per year)',u:'%',def:7.1,min:0,max:20},{id:'y',l:'Tenure',u:'years',def:15,min:15,max:50}],
info:'Balance after each year = (previous balance + yearly deposit) × (1 + r). The deposit is assumed to be made at the start of the year (before the 5th of April) so it earns a full year of interest. PPF has a 15 year lock-in and a yearly limit of ₹1,50,000.',
compute(v){
  let b=0;const rows=[];for(let k=1;k<=Math.round(v.y);k++){b=(b+v.d)*(1+v.r/100);if(k<=60)rows.push([k,M(v.d*k,0),M(b-v.d*k,0),M(b,0)])}
  const inv=v.d*Math.round(v.y);
  return {hero:{l:'Maturity value',v:M(b)},parts:[['Invested',inv,'var(--accent)'],['Interest',b-inv,'var(--good)']],rows:[['Total invested',M(inv)],['Total interest',M(b-inv)],['Maturity value',M(b)]],note:'The PPF rate is set by the government every quarter. The interest earned is currently exempt from tax under the old regime rules. Check the latest rate before you invest.',table:{h:['Year','Invested','Interest','Balance'],r:rows,title:'Year-wise growth'}};
}});
add({id:'cagr-calculator',cat:'finance',t:'CAGR Calculator',g:'CAGR',d:'Compound annual growth rate between a start and end value.',
f:[{id:'i',l:'Initial value',u:'cur',def:100000,gt:0},{id:'e',l:'Final value',u:'cur',def:250000,gt:0},{id:'y',l:'Number of years',def:5,gt:0}],
info:'CAGR = (Final value ÷ Initial value)^(1 ÷ years) − 1.',
compute(v){const c=(Math.pow(v.e/v.i,1/v.y)-1)*100;return {hero:{l:'CAGR',v:P(c)},rows:[['Initial value',M(v.i)],['Final value',M(v.e)],['Absolute gain',M(v.e-v.i)],['Absolute return',P((v.e/v.i-1)*100)]]}}});
add({id:'roi-calculator',cat:'finance',t:'ROI Calculator',g:'ROI',d:'Return on investment as a percentage, with optional yearly rate.',
f:[{id:'i',l:'Amount invested',u:'cur',def:200000,gt:0},{id:'e',l:'Amount returned',u:'cur',def:260000,min:0},{id:'y',l:'Holding period (optional)',u:'years',def:2,opt:true,min:0}],
info:'ROI = (Amount returned − Amount invested) ÷ Amount invested × 100. If a period is given, the annualised return is (Returned ÷ Invested)^(1 ÷ years) − 1.',
compute(v){const g=v.e-v.i,roi=g/v.i*100;const rows=[['Net gain or loss',M(g)],['ROI',P(roi)]];if(v.y>0&&v.e>0)rows.push(['Annualised return',P((Math.pow(v.e/v.i,1/v.y)-1)*100)]);return {hero:{l:'Return on investment',v:P(roi)},rows}}});
add({id:'inflation-calculator',cat:'finance',t:'Inflation Calculator',g:'INF',d:'See what today\'s money will cost or be worth in future.',
f:[{id:'a',l:'Amount today',u:'cur',def:100000,gt:0},{id:'r',l:'Inflation rate (per year)',u:'%',def:6,min:0,max:100,chips:[4,5,6,7]},{id:'y',l:'Years',def:10,gt:0}],
info:'Future cost = Amount × (1 + inflation)^years. Purchasing power of today\'s amount = Amount ÷ (1 + inflation)^years.',
compute(v){const f=Math.pow(1+v.r/100,v.y);return {hero:{l:'Same goods will cost',v:M(v.a*f)},rows:[['Amount today',M(v.a)],['Cost after '+N(v.y,2)+' years',M(v.a*f)],['Value of today\'s amount then',M(v.a/f)],['Loss of purchasing power',P((1-1/f)*100)]]}}});
add({id:'hra-calculator',cat:'finance',t:'HRA Exemption Calculator',g:'HRA',d:'House rent allowance exemption under the old tax regime.',
f:[{id:'b',l:'Monthly basic salary + DA',u:'cur',def:50000,gt:0},{id:'h',l:'Monthly HRA received',u:'cur',def:20000,min:0},{id:'rent',l:'Monthly rent paid',u:'cur',def:18000,min:0},{id:'m',l:'City type',t:'select',o:[['0.5','Metro city (50% of basic)'],['0.4','Non-metro city (40% of basic)']],def:'0.5'}],
info:'The exempt HRA is the least of: (1) actual HRA received, (2) rent paid minus 10% of basic salary + DA, (3) 50% of basic + DA in a metro or 40% in other cities. Figures are worked out on yearly amounts.',
faq:[['Which cities count as metro?','Delhi, Mumbai, Kolkata and Chennai have long been metros. Rules effective from 1 April 2026 add Bengaluru, Hyderabad, Pune and Ahmedabad to the 50% list. Check the current rules for your city.'],['Is HRA exemption available in the new tax regime?','No. HRA exemption applies only under the old tax regime.']],
compute(v){
  const A=v.h*12,B=Math.max(v.rent*12-0.1*v.b*12,0),C=+v.m*v.b*12,ex=Math.min(A,B,C);
  return {hero:{l:'Exempt HRA (per year)',v:M(ex)},rows:[['HRA received',M(A)],['Rent paid minus 10% of basic',M(B)],[(+v.m===0.5?'50%':'40%')+' of basic',M(C)],['Taxable HRA',M(A-ex)],['Exempt HRA per month',M(ex/12)]],note:'Works for the old tax regime only. Landlord PAN is needed if yearly rent exceeds ₹1,00,000.'};
}});

add({id:'gst-calculator',cat:'business',t:'GST Calculator',g:'GST',d:'Add GST to a price or remove GST from a GST-inclusive price.',
f:[{id:'a',l:'Amount',u:'cur',def:10000,min:0},{id:'r',l:'GST rate',u:'%',def:18,min:0,max:100,chips:[0.25,3,5,18,40]},{id:'m',l:'Calculation',t:'select',o:[['ex','Add GST (price excludes GST)'],['in','Remove GST (price includes GST)']],def:'ex'}],
info:'Add GST: GST = Amount × Rate ÷ 100, Total = Amount + GST. Remove GST: Net = Amount × 100 ÷ (100 + Rate), GST = Amount − Net. For sales within a state GST splits equally into CGST and SGST; for sales between states the full amount is IGST.',
faq:[['What are the current GST slabs in India?','Since 22 September 2025 most goods and services fall in the 5% and 18% slabs, with 40% for a small list of luxury and sin goods. Special rates such as 0%, 0.25% and 3% also apply to some items. Check the GST rate for your item.'],['Can I use this as a VAT calculator?','Yes. Enter your VAT rate in the rate box and choose add or remove.']],
compute(v){
  const net=v.m==='ex'?v.a:v.a*100/(100+v.r),gst=v.m==='ex'?v.a*v.r/100:v.a-net,tot=net+gst;
  return {hero:{l:v.m==='ex'?'Total with GST':'GST amount',v:M(v.m==='ex'?tot:gst)},parts:[['Net amount',net,'var(--accent)'],['GST',gst,'var(--warn)']],
    rows:[['Net amount (before GST)',M(net)],['GST amount',M(gst)],['CGST ('+N(v.r/2,3)+'%)',M(gst/2)],['SGST ('+N(v.r/2,3)+'%)',M(gst/2)],['IGST ('+N(v.r,3)+'%)',M(gst)],['Total amount (with GST)',M(tot)]]};
}});
add({id:'profit-margin-calculator',cat:'business',t:'Profit Margin Calculator',g:'PM',d:'Profit, margin percentage and markup from cost and selling price.',
f:[{id:'c',l:'Cost price',u:'cur',def:600,min:0},{id:'s',l:'Selling price',u:'cur',def:850,min:0}],
info:'Profit = Selling price − Cost. Margin % = Profit ÷ Selling price × 100. Markup % = Profit ÷ Cost × 100. Margin and markup are different: a 50% markup is a 33.3% margin.',
compute(v){
  const pr=v.s-v.c;
  return {hero:{l:pr>=0?'Profit':'Loss',v:M(pr)},rows:[['Profit margin',v.s>0?P(pr/v.s*100):'—'],['Markup on cost',v.c>0?P(pr/v.c*100):'—'],['Cost price',M(v.c)],['Selling price',M(v.s)]]};
}});
add({id:'selling-price-calculator',cat:'business',t:'Selling Price Calculator',g:'SP',d:'Find the selling price for a target profit margin or markup.',
f:[{id:'c',l:'Cost price',u:'cur',def:600,min:0},{id:'p',l:'Target percentage',u:'%',def:30,min:0,max:1000,chips:[10,20,30,50]},{id:'m',l:'Percentage is',t:'select',o:[['mg','Profit margin (on selling price)'],['mk','Markup (on cost)']],def:'mg'},{id:'g',l:'Add GST (optional)',u:'%',def:0,opt:true,min:0,max:100}],
info:'With margin: Price = Cost ÷ (1 − Margin%). With markup: Price = Cost × (1 + Markup%). GST, if entered, is added on top of the price.',
compute(v){
  if(v.m==='mg'&&v.p>=100)return {err:'Margin must be below 100%.'};
  const sp=v.m==='mg'?v.c/(1-v.p/100):v.c*(1+v.p/100),pr=sp-v.c,g=sp*v.g/100;
  const rows=[['Cost price',M(v.c)],['Profit per unit',M(pr)],['Margin',P(pr/sp*100)],['Markup',v.c>0?P(pr/v.c*100):'—']];
  if(v.g>0){rows.push(['GST ('+N(v.g,2)+'%)',M(g)],['Price including GST',M(sp+g)])}
  return {hero:{l:'Selling price',v:M(sp)},parts:[['Cost',v.c,'var(--accent)'],['Profit',pr,'var(--good)']],rows};
}});
add({id:'discount-calculator',cat:'business',t:'Discount Calculator',g:'%OFF',d:'Final price after a discount, with an optional second discount.',
f:[{id:'p',l:'Original price',u:'cur',def:2999,min:0},{id:'d',l:'Discount',u:'%',def:30,min:0,max:100,chips:[10,20,30,50]},{id:'e',l:'Extra discount (optional)',u:'%',def:0,opt:true,min:0,max:100}],
info:'Price after discount = Price × (1 − d1) × (1 − d2). Two discounts do not simply add: 30% then 10% is 37% in total, not 40%.',
compute(v){const f=v.p*(1-v.d/100)*(1-v.e/100);return {hero:{l:'You pay',v:M(f)},parts:[['You pay',f,'var(--accent)'],['You save',v.p-f,'var(--good)']],rows:[['Original price',M(v.p)],['You save',M(v.p-f)],['Total discount',P(v.p>0?(1-f/v.p)*100:0)]]}}});
add({id:'break-even-calculator',cat:'business',t:'Break-even Calculator',g:'BEP',d:'Units and revenue needed to cover fixed and variable costs.',
f:[{id:'f',l:'Total fixed costs',u:'cur',def:200000,min:0},{id:'p',l:'Selling price per unit',u:'cur',def:500,gt:0},{id:'v',l:'Variable cost per unit',u:'cur',def:300,min:0}],
info:'Break-even units = Fixed costs ÷ (Price − Variable cost per unit). Break-even revenue = Units × Price. The gap between price and variable cost is the contribution margin.',
compute(v){const cm=v.p-v.v;if(cm<=0)return {err:'Selling price must be higher than the variable cost per unit.'};const u=v.f/cm;return {hero:{l:'Break-even units',v:N(Math.ceil(u-1e-9),0)+' units'},rows:[['Exact break-even point',N(u,2)+' units'],['Break-even revenue',M(Math.ceil(u-1e-9)*v.p)],['Contribution per unit',M(cm)],['Contribution margin',P(cm/v.p*100)]]}}});
add({id:'garment-cost-calculator',cat:'business',t:'Garment Cost Calculator',g:'CUT',d:'Cost and selling price per piece for kurtis, sets and other garments.',
f:[{id:'fm',l:'Fabric used per piece',u:'meters',def:2.5,gt:0},{id:'fr',l:'Fabric rate per meter',u:'cur',def:120,min:0},{id:'st',l:'Stitching charge per piece',u:'cur',def:90,min:0},{id:'tr',l:'Lace, buttons, lining and trims',u:'cur',def:25,min:0},{id:'pk',l:'Packing per piece',u:'cur',def:10,min:0},{id:'oh',l:'Overheads on subtotal',u:'%',def:5,min:0,max:100},{id:'pf',l:'Profit markup on cost',u:'%',def:25,min:0,max:1000},{id:'q',l:'Number of pieces',def:100,gt:0}],
info:'Cost per piece = Fabric + Stitching + Trims + Packing + Overheads. Selling price = Cost × (1 + Markup%). Totals multiply by the number of pieces.',
compute(v){
  const fab=v.fm*v.fr,sub=fab+v.st+v.tr+v.pk,cost=sub*(1+v.oh/100),sp=cost*(1+v.pf/100),q=v.q;
  return {hero:{l:'Selling price per piece',v:M(sp)},parts:[['Fabric',fab,'var(--accent)'],['Stitching and trims',v.st+v.tr+v.pk,'var(--warn)'],['Overhead and profit',sp-sub,'var(--good)']],
  rows:[['Fabric cost per piece',M(fab)],['Total cost per piece',M(cost)],['Profit per piece',M(sp-cost)],['Total cost for '+N(q,0)+' pieces',M(cost*q)],['Total sales value',M(sp*q)],['Total profit',M((sp-cost)*q)]]};
}});
add({id:'fabric-weight-calculator',cat:'business',t:'Fabric Weight (GSM) Calculator',g:'GSM',d:'Weight of a fabric roll from GSM, width and length.',
f:[{id:'g',l:'Fabric GSM (grams per sq. meter)',def:120,gt:0},{id:'w',l:'Fabric width',def:44,gt:0},{id:'u',l:'Width unit',t:'select',o:[['in','Inches'],['cm','Centimeters']],def:'in'},{id:'l',l:'Fabric length',u:'meters',def:100,gt:0}],
info:'Weight (kg) = GSM × Width (m) × Length (m) ÷ 1000. Width in inches is multiplied by 0.0254 to get meters.',
compute(v){const w=v.u==='in'?v.w*0.0254:v.w/100,area=w*v.l,kg=v.g*area/1000;return {hero:{l:'Fabric weight',v:N(kg,3)+' kg'},rows:[['Width',N(w,4)+' m'],['Fabric area',N(area,3)+' sq. m'],['Weight in grams',N(kg*1000,1)+' g'],['Meters per kg',kg>0?N(v.l/kg,2)+' m':'—']]}}});

const list=s=>{const t=String(s||'').split(/[\s,;]+/).filter(Boolean);if(!t.length)return null;const a=t.map(Number);return a.some(x=>!isFinite(x))?null:a};
const frac=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(Math.abs(n),d)||1;return [n/g,d/g]};
add({id:'percentage-calculator',cat:'math',t:'Percentage Calculator',g:'%',d:'Percent of a number, percentage change, increase and decrease.',
f:[{id:'m',l:'What do you want to find?',t:'select',o:[['of','X% of Y'],['is','X is what % of Y'],['change','% change from X to Y'],['inc','Increase X by Y%'],['dec','Decrease X by Y%']],def:'of'},
{id:'a',l:v=>({of:'Percentage (X)',is:'Value (X)',change:'Old value (X)',inc:'Number (X)',dec:'Number (X)'})[v.m],def:20},
{id:'b',l:v=>({of:'Number (Y)',is:'Total (Y)',change:'New value (Y)',inc:'Percentage (Y)',dec:'Percentage (Y)'})[v.m],def:500}],
info:'X% of Y = X × Y ÷ 100. X is what % of Y = X ÷ Y × 100. % change = (New − Old) ÷ |Old| × 100. Increase by Y% = X × (1 + Y ÷ 100). Decrease by Y% = X × (1 − Y ÷ 100).',
faq:[['How do I calculate a percentage of a number?','Multiply the number by the percentage and divide by 100. For example 20% of 500 is 20 × 500 ÷ 100 = 100.'],['How do I find percentage increase?','Subtract the old value from the new value, divide by the old value and multiply by 100.']],
compute(v){
  const {m,a,b}=v;
  if(m==='of')return {hero:{l:N(a,4)+'% of '+N(b,4)+' is',v:N(a*b/100,6)}};
  if(m==='is'){if(b===0)return {err:'Total cannot be zero.'};return {hero:{l:N(a,4)+' is what percent of '+N(b,4),v:P(a/b*100,6)}}}
  if(m==='change'){if(a===0)return {err:'Old value cannot be zero.'};const c=(b-a)/Math.abs(a)*100;return {hero:{l:c>=0?'Percentage increase':'Percentage decrease',v:P(Math.abs(c),6)},rows:[['Difference',N(b-a,6)]]}}
  const r=m==='inc'?a*(1+b/100):a*(1-b/100);return {hero:{l:m==='inc'?'After increase':'After decrease',v:N(r,6)},rows:[['Change',N(r-a,6)]]};
}});
add({id:'average-calculator',cat:'math',t:'Average & Statistics Calculator',g:'x̄',d:'Mean, median, mode, range and standard deviation of a list of numbers.',
f:[{id:'l',l:'Numbers (separate with commas or spaces)',t:'text',def:'12, 18, 24, 18, 30, 45',ph:'e.g. 12, 18, 24, 30'}],
info:'Mean = Sum ÷ Count. Median is the middle value of the sorted list. Mode is the most frequent value. Population SD = √(Σ(x − mean)² ÷ n); sample SD divides by n − 1.',
compute(v){
  const a=list(v.l);if(!a)return {err:'Enter numbers separated by commas or spaces.'};
  const n=a.length,sum=a.reduce((x,y)=>x+y,0),mean=sum/n,s=[...a].sort((x,y)=>x-y);
  const med=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;
  const cnt=new Map();a.forEach(x=>cnt.set(x,(cnt.get(x)||0)+1));const mx=Math.max(...cnt.values());
  const mode=mx===1?'No mode':[...cnt].filter(e=>e[1]===mx).map(e=>S(e[0])).join(', ');
  const ss=a.reduce((x,y)=>x+(y-mean)**2,0);
  return {hero:{l:'Mean (average)',v:S(mean)},rows:[['Count',N(n,0)],['Sum',S(sum)],['Median',S(med)],['Mode',mode],['Minimum',S(s[0])],['Maximum',S(s[n-1])],['Range',S(s[n-1]-s[0])],['Variance (population)',S(ss/n)],['Standard deviation (population)',S(Math.sqrt(ss/n))],['Standard deviation (sample)',n>1?S(Math.sqrt(ss/(n-1))):'—']]};
}});
add({id:'fraction-calculator',cat:'math',t:'Fraction Calculator',g:'a/b',d:'Add, subtract, multiply and divide fractions with simplified answers.',
f:[{id:'n1',l:'First numerator',def:3},{id:'d1',l:'First denominator',def:4},{id:'op',l:'Operation',t:'select',o:[['+','Add (+)'],['-','Subtract (−)'],['*','Multiply (×)'],['/','Divide (÷)']],def:'+'},{id:'n2',l:'Second numerator',def:2},{id:'d2',l:'Second denominator',def:5}],
info:'a/b + c/d = (ad + bc) ÷ bd. a/b − c/d = (ad − bc) ÷ bd. a/b × c/d = ac ÷ bd. a/b ÷ c/d = ad ÷ bc. The result is reduced by dividing by the greatest common divisor.',
compute(v){
  const {n1,d1,n2,d2,op}=v;
  if(![n1,d1,n2,d2].every(Number.isInteger))return {err:'Use whole numbers for numerators and denominators.'};
  if(d1===0||d2===0)return {err:'Denominator cannot be zero.'};
  let n,d;
  if(op==='+'){n=n1*d2+n2*d1;d=d1*d2}else if(op==='-'){n=n1*d2-n2*d1;d=d1*d2}else if(op==='*'){n=n1*n2;d=d1*d2}else{if(n2===0)return {err:'Cannot divide by a fraction equal to zero.'};n=n1*d2;d=d1*n2}
  const [a,b]=frac(n,d);const w=Math.trunc(a/b),r=Math.abs(a)%b;
  return {hero:{l:'Result',v:b===1?String(a):a+'/'+b},rows:[['Decimal',S(a/b)],['Mixed number',b===1?String(a):(w===0?(a<0?'-':'')+r+'/'+b:w+' '+r+'/'+b)],['Percentage',P(a/b*100,4)]]};
}});
add({id:'ratio-calculator',cat:'math',t:'Ratio Calculator',g:'A:B',d:'Simplify a ratio or solve a proportion A : B = C : D.',
f:[{id:'m',l:'Mode',t:'select',o:[['p','Solve A : B = C : D'],['s','Simplify ratio A : B']],def:'p'},{id:'a',l:'A',def:3},{id:'b',l:'B',def:4},{id:'c',l:'C',def:9,when:['m',['p']]}],
info:'Proportion: A ÷ B = C ÷ D, so D = B × C ÷ A. To simplify A : B divide both by their greatest common divisor.',
compute(v){
  if(v.m==='p'){if(v.a===0)return {err:'A cannot be zero.'};const d=v.b*v.c/v.a;return {hero:{l:'D in '+S(v.a)+' : '+S(v.b)+' = '+S(v.c)+' : D',v:S(d)},rows:[['Ratio A : B',S(v.a)+' : '+S(v.b)],['Ratio C : D',S(v.c)+' : '+S(d)]]}}
  if(!Number.isInteger(v.a)||!Number.isInteger(v.b))return {err:'Use whole numbers to simplify a ratio.'};
  const g=gcd(Math.abs(v.a),Math.abs(v.b))||1;return {hero:{l:'Simplified ratio',v:(v.a/g)+' : '+(v.b/g)},rows:[['Greatest common divisor',N(g,0)],['A as a fraction of total',v.a+v.b?P(v.a/(v.a+v.b)*100):'—']]};
}});
add({id:'power-root-calculator',cat:'math',t:'Exponent & Root Calculator',g:'xⁿ',d:'Powers, square roots, cube roots and nth roots of a number.',
f:[{id:'x',l:'Base number',def:2},{id:'n',l:'Exponent',def:10}],
info:'x^n multiplies x by itself n times. Square root is x^(1/2), cube root is x^(1/3). Negative numbers have no real square root.',
compute(v){
  const p=Math.pow(v.x,v.n);if(!isFinite(p))return {err:'The result is not a real, finite number.'};
  const rows=[['Square (x²)',S(v.x*v.x)],['Cube (x³)',S(v.x**3)],['Square root',v.x>=0?S(Math.sqrt(v.x)):'Not a real number'],['Cube root',S(Math.cbrt(v.x))]];
  if(v.x>0)rows.push(['nth root (1/n power)',v.n!==0?S(Math.pow(v.x,1/v.n)):'—']);
  return {hero:{l:S(v.x)+' raised to '+S(v.n),v:S(p)},rows};
}});
add({id:'log-calculator',cat:'math',t:'Logarithm Calculator',g:'log',d:'Log to any base, natural log and common log.',
f:[{id:'x',l:'Number',def:1000,gt:0},{id:'b',l:'Base',def:10,gt:0}],
info:'log_b(x) = ln(x) ÷ ln(b). The base must be positive and not equal to 1.',
compute(v){if(v.b===1)return {err:'Base cannot be 1.'};return {hero:{l:'log base '+S(v.b)+' of '+S(v.x),v:S(parseFloat((Math.log(v.x)/Math.log(v.b)).toPrecision(14)))},rows:[['Common log (base 10)',S(Math.log10(v.x))],['Natural log (ln)',S(Math.log(v.x))],['Binary log (base 2)',S(Math.log2(v.x))]]}}});
add({id:'permutation-combination-calculator',cat:'math',t:'Permutation & Combination Calculator',g:'nCr',d:'nPr, nCr and factorial using exact big-integer arithmetic.',
f:[{id:'n',l:'Total items (n)',def:10,min:0,max:1000},{id:'r',l:'Chosen items (r)',def:3,min:0,max:1000}],
info:'n! = n × (n − 1) × … × 1. nPr = n! ÷ (n − r)!. nCr = n! ÷ (r! × (n − r)!). Values are computed exactly.',
compute(v){
  if(!Number.isInteger(v.n)||!Number.isInteger(v.r))return {err:'Use whole numbers.'};if(v.r>v.n)return {err:'r cannot be greater than n.'};
  const nf=factBig(v.n),npr=nf/factBig(v.n-v.r),ncr=npr/factBig(v.r);
  return {hero:{l:'nCr (combinations)',v:fmtBig(ncr)},rows:[['nPr (permutations)',fmtBig(npr)],['n!',fmtBig(nf)],['r!',fmtBig(factBig(v.r))]]};
}});
add({id:'gcd-lcm-calculator',cat:'math',t:'GCD & LCM Calculator',g:'GCD',d:'Greatest common divisor and least common multiple of two or more numbers.',
f:[{id:'l',l:'Whole numbers (comma separated)',t:'text',def:'12, 18, 30',ph:'e.g. 12, 18, 30'}],
info:'GCD is found with the Euclidean algorithm. LCM(a, b) = a × b ÷ GCD(a, b), applied across the whole list.',
compute(v){
  const t=String(v.l).split(/[\s,;]+/).filter(Boolean);if(t.length<2||t.some(x=>!/^\d+$/.test(x)))return {err:'Enter two or more positive whole numbers.'};
  const a=t.map(BigInt);if(a.some(x=>x===0n))return {err:'Numbers must be greater than zero.'};
  const g=a.reduce(gcdB),l=a.reduce((x,y)=>x/gcdB(x,y)*y);
  return {hero:{l:'GCD (HCF)',v:fmtBig(g)},rows:[['LCM',fmtBig(l)],['Numbers entered',N(a.length,0)]]};
}});
add({id:'prime-number-calculator',cat:'math',t:'Prime Number & Factors Calculator',g:'P',d:'Check if a number is prime and find its prime factors and divisors.',
f:[{id:'n',l:'Whole number',def:360,min:1,max:1e13}],
info:'A prime has exactly two divisors, 1 and itself. Prime factorisation writes a number as a product of primes. If n = p^a × q^b, it has (a + 1)(b + 1) divisors.',
compute(v){
  const n=v.n;if(!Number.isInteger(n))return {err:'Enter a whole number.'};
  const pr=isPrime(n);const f=n>1?factorize(n):[];
  let nd=1,sd=1;f.forEach(([p,c])=>{nd*=c+1;sd*=(Math.pow(p,c+1)-1)/(p-1)});
  let nx=n+1;while(!isPrime(nx))nx++;
  return {hero:{l:N(n,0)+' is',v:n===1?'Neither prime nor composite':pr?'A prime number':'A composite number'},rows:[['Prime factors',n===1?'1':pr?'Itself':f.map(([p,c])=>c>1?p+sup(c):p).join(' × ')],['Number of divisors',n===1?'1':N(nd,0)],['Sum of divisors',n===1?'1':N(sd,0)],['Next prime',N(nx,0)]]};
}});
add({id:'quadratic-equation-calculator',cat:'math',t:'Quadratic Equation Solver',g:'ax²',d:'Roots of ax² + bx + c = 0 with discriminant and vertex.',
f:[{id:'a',l:'a (coefficient of x²)',def:1},{id:'b',l:'b (coefficient of x)',def:-5},{id:'c',l:'c (constant)',def:6}],
info:'Roots x = (−b ± √(b² − 4ac)) ÷ 2a. The discriminant D = b² − 4ac decides the roots: D > 0 two real roots, D = 0 one repeated root, D < 0 two complex roots.',
compute(v){
  if(v.a===0)return {err:'a cannot be zero. That would be a linear equation.'};
  const D=v.b*v.b-4*v.a*v.c,vx=-v.b/(2*v.a),vy=v.a*vx*vx+v.b*vx+v.c;
  const rows=[['Discriminant (D)',S(D)],['Vertex',' ('+S(vx)+', '+S(vy)+')'],['Axis of symmetry','x = '+S(vx)]];
  if(D>0){const s=Math.sqrt(D);return {hero:{l:'Two real roots',v:'x = '+S((-v.b+s)/(2*v.a))+' and '+S((-v.b-s)/(2*v.a))},rows}}
  if(D===0)return {hero:{l:'One repeated root',v:'x = '+S(vx)},rows};
  const im=Math.sqrt(-D)/(2*Math.abs(v.a));return {hero:{l:'Two complex roots',v:S(vx)+' ± '+S(im)+'i'},rows};
}});
add({id:'pythagoras-calculator',cat:'math',t:'Pythagorean Theorem Calculator',g:'a²+b²',d:'Find the hypotenuse or a missing side of a right triangle.',
f:[{id:'m',l:'Find',t:'select',o:[['h','Hypotenuse (c)'],['l','A leg (b)']],def:'h'},{id:'a',l:'Side a',def:3,gt:0},{id:'b',l:'Side b',def:4,gt:0,when:['m',['h']]},{id:'c',l:'Hypotenuse c',def:5,gt:0,when:['m',['l']]}],
info:'In a right triangle a² + b² = c², where c is the hypotenuse, the side opposite the right angle.',
compute(v){
  let a=v.a,b,c;if(v.m==='h'){b=v.b;c=Math.hypot(a,b)}else{c=v.c;if(c<=a)return {err:'The hypotenuse must be longer than side a.'};b=Math.sqrt(c*c-a*a)}
  return {hero:{l:v.m==='h'?'Hypotenuse (c)':'Missing side (b)',v:S(v.m==='h'?c:b)},rows:[['Side a',S(a)],['Side b',S(b)],['Hypotenuse c',S(c)],['Area',S(a*b/2)],['Perimeter',S(a+b+c)],['Angle opposite a',N(Math.atan(a/b)*180/Math.PI,4)+'°'],['Angle opposite b',N(Math.atan(b/a)*180/Math.PI,4)+'°']]};
}});

const PI=Math.PI;
add({id:'area-perimeter-calculator',cat:'math',t:'Area & Perimeter Calculator',g:'A',d:'Area and perimeter of rectangles, circles, triangles and more.',
f:[{id:'s',l:'Shape',t:'select',o:[['rect','Rectangle'],['sq','Square'],['circ','Circle'],['tri','Triangle (base and height)'],['sss','Triangle (three sides)'],['par','Parallelogram'],['trap','Trapezoid'],['rho','Rhombus'],['ell','Ellipse'],['sec','Circle sector']],def:'rect'},
{id:'a',l:v=>({rect:'Length',sq:'Side',circ:'Radius',tri:'Base',sss:'Side a',par:'Base',trap:'Parallel side a',rho:'Diagonal 1',ell:'Semi-axis a',sec:'Radius'})[v.s],def:10,gt:0},
{id:'b',l:v=>({rect:'Width',tri:'Height',sss:'Side b',par:'Height',trap:'Parallel side b',rho:'Diagonal 2',ell:'Semi-axis b',sec:'Angle (degrees)'})[v.s],def:6,gt:0,when:['s',['rect','tri','sss','par','trap','rho','ell','sec']]},
{id:'c',l:v=>({sss:'Side c',par:'Slanted side',trap:'Height'})[v.s],def:8,gt:0,when:['s',['sss','par','trap']]},
{id:'d',l:'Slanted side d',def:5,gt:0,when:['s',['trap']]}],
info:'Rectangle A = l × w. Circle A = πr². Triangle A = ½ × base × height, or Heron\'s formula √(s(s−a)(s−b)(s−c)) with s as half the perimeter. Trapezoid A = ½(a + b)h. Ellipse perimeter uses Ramanujan\'s approximation.',
compute(v){
  const {s,a,b,c,d}=v;let A,Pm,pl='Perimeter';
  if(s==='rect'){A=a*b;Pm=2*(a+b)}else if(s==='sq'){A=a*a;Pm=4*a}else if(s==='circ'){A=PI*a*a;Pm=2*PI*a;pl='Circumference'}
  else if(s==='tri'){A=a*b/2;Pm=null}else if(s==='sss'){if(a+b<=c||a+c<=b||b+c<=a)return {err:'These sides cannot form a triangle.'};const h=(a+b+c)/2;A=Math.sqrt(h*(h-a)*(h-b)*(h-c));Pm=a+b+c}
  else if(s==='par'){A=a*b;Pm=2*(a+c)}else if(s==='trap'){A=(a+b)/2*c;Pm=a+b+c+d}
  else if(s==='rho'){A=a*b/2;Pm=4*Math.hypot(a/2,b/2)}else if(s==='ell'){A=PI*a*b;Pm=PI*(3*(a+b)-Math.sqrt((3*a+b)*(a+3*b)));pl='Perimeter (approx.)'}
  else{if(b>360)return {err:'Angle must be 360° or less.'};A=b/360*PI*a*a;Pm=b/360*2*PI*a;pl='Arc length'}
  const rows=[];if(Pm!==null)rows.push([pl,S(Pm)]);if(s==='tri')rows.push(['Perimeter','Needs the third side. Use the three-sides triangle option.']);
  return {hero:{l:'Area',v:S(A)+' sq. units'},rows};
}});
add({id:'volume-calculator',cat:'math',t:'Volume & Surface Area Calculator',g:'V',d:'Volume and surface area of cubes, cylinders, spheres, cones and more.',
f:[{id:'s',l:'Solid',t:'select',o:[['cube','Cube'],['cub','Cuboid (box)'],['cyl','Cylinder'],['sph','Sphere'],['cone','Cone'],['pyr','Square pyramid']],def:'cyl'},
{id:'a',l:v=>({cube:'Side',cub:'Length',cyl:'Radius',sph:'Radius',cone:'Radius',pyr:'Base side'})[v.s],def:5,gt:0},
{id:'b',l:v=>({cub:'Width',cyl:'Height',cone:'Height',pyr:'Height'})[v.s],def:10,gt:0,when:['s',['cub','cyl','cone','pyr']]},
{id:'c',l:'Height',def:4,gt:0,when:['s',['cub']]}],
info:'Cube V = a³. Cuboid V = lwh. Cylinder V = πr²h, total surface 2πr(r + h). Sphere V = 4⁄3πr³, surface 4πr². Cone V = ⅓πr²h, surface πr(r + slant). Square pyramid V = ⅓a²h.',
compute(v){
  const {s,a,b,c}=v;let V,SA,ex=[];
  if(s==='cube'){V=a**3;SA=6*a*a}else if(s==='cub'){V=a*b*c;SA=2*(a*b+a*c+b*c)}else if(s==='cyl'){V=PI*a*a*b;SA=2*PI*a*(a+b);ex=[['Curved surface',S(2*PI*a*b)]]}
  else if(s==='sph'){V=4/3*PI*a**3;SA=4*PI*a*a}else if(s==='cone'){const l=Math.hypot(a,b);V=PI*a*a*b/3;SA=PI*a*(a+l);ex=[['Slant height',S(l)]]}
  else{const l=Math.hypot(b,a/2);V=a*a*b/3;SA=a*a+2*a*l;ex=[['Slant height',S(l)]]}
  return {hero:{l:'Volume',v:S(V)+' cubic units'},rows:[['Total surface area',S(SA)+' sq. units'],...ex]};
}});
add({id:'number-base-converter',cat:'math',t:'Binary, Decimal & Hex Converter',g:'0x',d:'Convert numbers between binary, octal, decimal and hexadecimal.',
f:[{id:'n',l:'Number',t:'text',def:'255',ph:'e.g. 255 or FF'},{id:'b',l:'Number is in',t:'select',o:[['10','Decimal (base 10)'],['2','Binary (base 2)'],['8','Octal (base 8)'],['16','Hexadecimal (base 16)']],def:'10'}],
info:'Each digit position is a power of the base. Binary 1010 = 1×8 + 0×4 + 1×2 + 0×1 = 10 in decimal. Hex uses A to F for the values 10 to 15.',
compute(v){
  const b=+v.b,t=String(v.n).trim().toLowerCase();if(!t)return {err:'Enter a number.'};
  let x=0n;for(const ch of t){const dg=parseInt(ch,36);if(isNaN(dg)||dg>=b)return {err:'"'+ch.toUpperCase()+'" is not a valid digit in base '+b+'.'};x=x*BigInt(b)+BigInt(dg)}
  return {hero:{l:'Decimal value',v:x.toString()},rows:[['Binary',x.toString(2)],['Octal',x.toString(8)],['Hexadecimal',x.toString(16).toUpperCase()]]};
}});
add({id:'number-to-words-converter',cat:'math',t:'Number to Words Converter',g:'Aa',d:'Write amounts in words for cheques, in Indian or international style.',
f:[{id:'n',l:'Amount or number',def:1234567.5,min:0,max:999999999999}],
info:'Indian style groups digits as thousand, lakh and crore. International style uses thousand, million and billion. Amounts with decimals are written as rupees and paise.',
compute(v){
  const s=v.n.toFixed(2),[i,pp]=s.split('.'),ip=+i,pa=+pp;
  const K={INR:['Rupees','Paise'],USD:['Dollars','Cents'],EUR:['Euros','Cents'],GBP:['Pounds','Pence'],AED:['Dirhams','Fils']};
  const cur=K[state.code]||[state.cname||state.code,''];
  const mk=fn=>fn(ip)+' '+cur[0]+(pa?(cur[1]?' and '+fn(pa)+' '+cur[1]:' and '+pp+'/100'):'')+' Only';
  return {hero:{l:'In words (Indian system)',v:mk(wordsIN)},rows:[['International system',mk(wordsIntl)],['Number',(ip.toLocaleString('en-IN'))+(pa?'.'+pp:'')],['Plain words',wordsIN(ip)+(pa?' point '+pp.split('').map(d=>d==='0'?'Zero':ONES[+d]).join(' '):'')]]};
}});
add({id:'basic-calculator',cat:'math',t:'Basic Calculator',g:'+−',d:'Simple calculator for everyday addition, subtraction, multiplication and division.',custom:'basic',
info:'Type or tap numbers and operators. The answer updates as you type. Press = to keep the result and continue calculating.'});
add({id:'scientific-calculator',cat:'math',t:'Scientific Calculator',g:'sin',d:'Trigonometry, logarithms, powers, roots, factorials and brackets.',custom:'sci',
info:'Supports + − × ÷, powers (^), brackets, sin, cos, tan and inverses, log, ln, √, cube root, exponent, factorial (!) and percent (%). Switch between degrees and radians with the DEG / RAD key. Multiplication is implied in 2(3) and 2sin(30).'});

conv('length-converter','Length Converter','m','Convert between meters, kilometers, feet, inches, miles and more.',
[['mm','Millimeter',0.001],['cm','Centimeter',0.01],['m','Meter',1],['km','Kilometer',1000],['in','Inch',0.0254],['ft','Foot',0.3048],['yd','Yard',0.9144],['mi','Mile',1609.344],['nmi','Nautical mile',1852],['um','Micrometer',1e-6]],['m','ft'],
'1 inch = 2.54 cm exactly, 1 foot = 12 inches = 0.3048 m, 1 mile = 1609.344 m. Every value is converted to meters first and then to the target unit.');
conv('weight-converter','Weight & Mass Converter','kg','Convert kilograms, grams, pounds, ounces, quintals, tolas and tonnes.',
[['mg','Milligram',1e-6],['g','Gram',0.001],['kg','Kilogram',1],['q','Quintal',100],['t','Metric tonne',1000],['oz','Ounce',0.028349523125],['lb','Pound',0.45359237],['st','Stone',6.35029318],['ct','Carat',0.0002],['tola','Tola',0.0116638038],['ust','US short ton',907.18474]],['kg','lb'],
'1 pound = 0.45359237 kg exactly, 1 ounce = 28.349523125 g, 1 quintal = 100 kg and 1 tola = 11.6638038 g.');
conv('area-converter','Area Converter','m²','Convert square feet, square meters, acres, hectares, square yards (gaj) and more.',
[['mm2','Square millimeter',1e-6],['cm2','Square centimeter',1e-4],['m2','Square meter',1],['km2','Square kilometer',1e6],['ha','Hectare',1e4],['ac','Acre',4046.8564224],['in2','Square inch',0.00064516],['ft2','Square foot',0.09290304],['yd2','Square yard (gaj)',0.83612736],['mi2','Square mile',2589988.110336]],['ft2','m2'],
'1 square foot = 0.09290304 m², 1 acre = 43,560 square feet = 4046.8564224 m², 1 hectare = 10,000 m². A square yard is also called a gaj in India. Local units such as bigha and biswa differ by state, so they are not included.');
conv('volume-converter','Volume Converter','L','Convert liters, milliliters, gallons, cups, cubic meters and more.',
[['ml','Milliliter',0.001],['l','Liter',1],['m3','Cubic meter',1000],['cm3','Cubic centimeter',0.001],['gal','US gallon',3.785411784],['igal','Imperial gallon',4.54609],['qt','US quart',0.946352946],['pt','US pint',0.473176473],['cup','US cup',0.2365882365],['floz','US fluid ounce',0.0295735295625],['tbsp','US tablespoon',0.01478676478125],['tsp','US teaspoon',0.00492892159375],['ft3','Cubic foot',28.316846592]],['l','gal'],
'1 liter = 1000 ml = 1000 cm³. 1 US gallon = 3.785411784 liters and 1 imperial gallon = 4.54609 liters.');
conv('speed-converter','Speed Converter','km/h','Convert km/h, m/s, mph and knots.',
[['ms','Meter per second',1],['kmh','Kilometer per hour',1/3.6],['mph','Mile per hour',0.44704],['kn','Knot',1852/3600],['fps','Foot per second',0.3048]],['kmh','mph'],
'1 km/h = 0.27778 m/s, 1 mph = 0.44704 m/s exactly and 1 knot = 1 nautical mile per hour.');
conv('time-converter','Time Converter','s','Convert seconds, minutes, hours, days, weeks and years.',
[['ms','Millisecond',0.001],['s','Second',1],['min','Minute',60],['h','Hour',3600],['d','Day',86400],['w','Week',604800],['mo','Month (average)',2629800],['y','Year (365.25 days)',31557600]],['h','min'],
'Months and years vary in length. This converter uses an average year of 365.25 days and an average month of 30.4375 days.');
conv('data-storage-converter','Data Storage Converter','GB','Convert bits, bytes, KB, MB, GB, TB and binary units like GiB.',
[['b','Bit',0.125],['B','Byte',1],['KB','Kilobyte (1000 B)',1e3],['MB','Megabyte',1e6],['GB','Gigabyte',1e9],['TB','Terabyte',1e12],['PB','Petabyte',1e15],['KiB','Kibibyte (1024 B)',1024],['MiB','Mebibyte',1048576],['GiB','Gibibyte',1073741824],['TiB','Tebibyte',1099511627776]],['GB','MB'],
'Decimal units (KB, MB, GB) use powers of 1000, as storage makers do. Binary units (KiB, MiB, GiB) use powers of 1024, as many operating systems do.');
conv('energy-converter','Energy Converter','kWh','Convert joules, calories, kilocalories, kWh and BTU.',
[['j','Joule',1],['kj','Kilojoule',1000],['cal','Calorie (thermochemical)',4.184],['kcal','Kilocalorie (food Calorie)',4184],['wh','Watt hour',3600],['kwh','Kilowatt hour (unit)',3.6e6],['btu','BTU (IT)',1055.05585262]],['kcal','kj'],
'1 calorie = 4.184 joules, 1 kWh = 3.6 million joules. A food "Calorie" is a kilocalorie.');
conv('pressure-converter','Pressure Converter','bar','Convert pascal, bar, atm, psi and mmHg.',
[['pa','Pascal',1],['kpa','Kilopascal',1000],['bar','Bar',1e5],['atm','Atmosphere',101325],['psi','PSI',6894.757293168],['mmhg','mmHg',133.322387415],['torr','Torr',101325/760]],['bar','psi'],
'1 atm = 101,325 Pa, 1 bar = 100,000 Pa and 1 psi = 6894.757 Pa.');
conv('power-converter','Power Converter','W','Convert watts, kilowatts, megawatts and horsepower.',
[['w','Watt',1],['kw','Kilowatt',1000],['mw','Megawatt',1e6],['hp','Horsepower (mechanical)',745.69987158227],['ps','Metric horsepower (PS)',735.49875]],['hp','kw'],
'1 mechanical horsepower = 745.7 W and 1 metric horsepower = 735.49875 W.');
conv('angle-converter','Angle Converter','°','Convert degrees, radians, gradians and turns.',
[['deg','Degree',PI/180],['rad','Radian',1],['grad','Gradian',PI/200],['arcmin','Arcminute',PI/10800],['arcsec','Arcsecond',PI/648000],['turn','Turn',2*PI]],['deg','rad'],
'180° = π radians. A full turn is 360° = 400 gradians = 2π radians.');
add({id:'temperature-converter',cat:'units',t:'Temperature Converter',g:'°C',d:'Convert Celsius, Fahrenheit and Kelvin.',
f:[{id:'v',l:'Temperature',def:37},{id:'a',l:'From',t:'select',o:[['c','Celsius (°C)'],['f','Fahrenheit (°F)'],['k','Kelvin (K)']],def:'c'}],
info:'°F = °C × 9/5 + 32. K = °C + 273.15. Absolute zero is −273.15 °C, −459.67 °F or 0 K.',
compute(v){
  const k=v.a==='c'?v.v+273.15:v.a==='f'?(v.v-32)*5/9+273.15:v.v;
  if(k<0)return {err:'That is below absolute zero.'};
  const c=k-273.15,f=c*9/5+32,r=x=>N(parseFloat(x.toFixed(6)),6);
  return {hero:{l:'Converted',v:v.a==='c'?r(f)+' °F':r(c)+' °C'},rows:[['Celsius',r(c)+' °C'],['Fahrenheit',r(f)+' °F'],['Kelvin',r(k)+' K']]};
}});

/* ---------------- Health ---------------- */
add({id:'bmi-calculator',cat:'health',t:'BMI Calculator',g:'BMI',d:'Body mass index with WHO category and healthy weight range.',
f:[{id:'u',l:'Units',t:'select',o:[['m','Metric (kg, cm)'],['i','Imperial (lb, ft, in)']],def:'m'},
{id:'kg',l:'Weight',u:'kg',def:68,gt:0,max:500,when:['u',['m']]},{id:'cm',l:'Height',u:'cm',def:168,gt:0,max:272,when:['u',['m']]},
{id:'lb',l:'Weight',u:'lb',def:150,gt:0,max:1100,when:['u',['i']]},{id:'ft',l:'Height',u:'feet',def:5,min:0,max:8,when:['u',['i']]},{id:'inch',l:'Height',u:'inches',def:6,min:0,max:11.99,opt:true,when:['u',['i']]}],
info:'BMI = Weight (kg) ÷ Height (m)². WHO adult categories: under 18.5 underweight, 18.5 to 24.9 normal, 25 to 29.9 overweight, 30 and above obese. Cut-offs for South Asian adults are lower: 23 and above is overweight and 27.5 and above is obese.',
faq:[['Is BMI accurate for everyone?','BMI is a screening tool. It does not separate muscle from fat and is less reliable for athletes, older adults, children and pregnant women.']],
compute(v){
  const kg=v.u==='m'?v.kg:v.lb*0.45359237,h=v.u==='m'?v.cm/100:(v.ft*12+v.inch)*0.0254;
  if(!(h>0.5))return {err:'Enter a valid height.'};
  const b=kg/(h*h),cat=b<18.5?'Underweight':b<25?'Normal weight':b<30?'Overweight':'Obese';
  const lo=18.5*h*h,hi=24.9*h*h;
  return {hero:{l:'Your BMI · '+cat,v:N(b,1)},rows:[['Category (WHO)',cat],['Healthy weight range',N(lo,1)+' to '+N(hi,1)+' kg'],['In pounds',N(lo/0.45359237,0)+' to '+N(hi/0.45359237,0)+' lb'],['South Asian cut-offs',b<18.5?'Underweight':b<23?'Normal weight':b<27.5?'Overweight':'Obese']],note:'For information only. It is not medical advice. Speak to a doctor about your weight or health.'};
}});
add({id:'bmr-calorie-calculator',cat:'health',t:'BMR & Daily Calorie Calculator',g:'BMR',d:'Basal metabolic rate and daily calorie needs for your activity level.',
f:[{id:'s',l:'Sex',t:'select',o:[['m','Male'],['f','Female']],def:'m'},{id:'a',l:'Age',u:'years',def:30,min:15,max:100},{id:'w',l:'Weight',u:'kg',def:70,gt:0,max:500},{id:'h',l:'Height',u:'cm',def:170,gt:0,max:272},
{id:'x',l:'Activity level',t:'select',o:[['1.2','Sedentary (little or no exercise)'],['1.375','Light (exercise 1-3 days a week)'],['1.55','Moderate (exercise 3-5 days a week)'],['1.725','Very active (exercise 6-7 days a week)'],['1.9','Extra active (hard training or physical job)']],def:'1.375'}],
info:'Mifflin-St Jeor equation: BMR = 10 × weight (kg) + 6.25 × height (cm) − 5 × age + 5 for men, and − 161 for women. Daily calories = BMR × activity factor.',
compute(v){const b=10*v.w+6.25*v.h-5*v.a+(v.s==='m'?5:-161);return {hero:{l:'Daily calories to maintain weight',v:N(b*v.x,0)+' kcal'},rows:[['BMR (at rest)',N(b,0)+' kcal per day'],['Activity factor','× '+v.x]],note:'An estimate for healthy adults. Ask a doctor or dietitian before changing your diet.'}}});
add({id:'ideal-weight-calculator',cat:'health',t:'Ideal Weight Calculator',g:'IBW',d:'Ideal body weight by the Devine, Robinson, Miller and Hamwi formulas.',
f:[{id:'s',l:'Sex',t:'select',o:[['m','Male'],['f','Female']],def:'m'},{id:'h',l:'Height',u:'cm',def:170,min:152.4,max:250}],
info:'All four formulas start from the weight for 5 feet (60 inches) and add a set amount per extra inch. Devine: 50 kg (men) or 45.5 kg (women) + 2.3 kg per inch. They apply to adults at least 5 feet tall.',
compute(v){
  const i=v.h/2.54-60,m=v.s==='m',F=[['Devine',m?50+2.3*i:45.5+2.3*i],['Robinson',m?52+1.9*i:49+1.7*i],['Miller',m?56.2+1.41*i:53.1+1.36*i],['Hamwi',m?48+2.7*i:45.5+2.2*i]];
  const avg=F.reduce((x,y)=>x+y[1],0)/4,hm=v.h/100;
  return {hero:{l:'Average of the four formulas',v:N(avg,1)+' kg'},rows:[...F.map(f=>[f[0]+' formula',N(f[1],1)+' kg']),['Healthy BMI range (18.5 to 24.9)',N(18.5*hm*hm,1)+' to '+N(24.9*hm*hm,1)+' kg']],note:'Guide values only. Healthy weight varies with age, build and health.'};
}});
add({id:'pregnancy-due-date-calculator',cat:'health',t:'Pregnancy Due Date Calculator',g:'EDD',d:'Estimated due date from the first day of your last period.',
f:[{id:'d',l:'First day of last period',t:'date',def:'@today-60'},{id:'c',l:'Average cycle length',u:'days',def:28,min:21,max:45}],
info:'Naegele\'s rule: due date = first day of last period + 280 days (40 weeks), adjusted by the difference between your cycle length and 28 days.',
compute(v){
  const t=D(v.d);if(t===null)return {err:'Choose a valid date.'};
  const due=t+(280+(v.c-28))*DAY,now=D(todayISO()),g=Math.round((now-t)/DAY);
  const rows=[['Estimated conception',fdate(t+(14+(v.c-28))*DAY)],['End of first trimester (week 13)',fdate(t+91*DAY)],['End of second trimester (week 27)',fdate(t+189*DAY)]];
  if(g>=0&&g<=300)rows.unshift(['Gestational age today',Math.floor(g/7)+' weeks '+(g%7)+' days']);
  return {hero:{l:'Estimated due date',v:fdate(due,false)},rows,note:'Only about 5% of babies arrive on the due date. Your doctor may confirm the date with a scan.'};
}});
/* ---------------- Date & time ---------------- */
add({id:'age-calculator',cat:'datetime',t:'Age Calculator',g:'AGE',d:'Exact age in years, months and days, plus next birthday.',
f:[{id:'b',l:'Date of birth',t:'date',def:'1995-06-15'},{id:'a',l:'Age on date',t:'date',def:'@today'}],
info:'Age is the difference between the two dates counted in whole years, then months, then days. The next birthday is the next time the same day and month occurs. A 29 February birthday is counted as 1 March in non-leap years.',
compute(v){
  const b=D(v.b),a=D(v.a);if(b===null||a===null)return {err:'Choose valid dates.'};if(b>a)return {err:'Date of birth must be before the date you are measuring on.'};
  const o=ymd(b,a),days=Math.round((a-b)/DAY),bd=new Date(b);let y=new Date(a).getUTCFullYear(),nb=Date.UTC(y,bd.getUTCMonth(),bd.getUTCDate());if(nb<a){y++;nb=Date.UTC(y,bd.getUTCMonth(),bd.getUTCDate())}
  const left=Math.round((nb-a)/DAY);
  return {hero:{l:'Your age',v:o.y+' years, '+o.m+' months, '+o.d+' days'},rows:[['Total months',N(o.y*12+o.m,0)],['Total weeks',N(Math.floor(days/7),0)],['Total days',N(days,0)],['Total hours',N(days*24,0)],['Born on a',new Date(b).toLocaleDateString('en-IN',{timeZone:'UTC',weekday:'long'})],['Next birthday',left===0?'Today':fdate(nb)+' ('+plural(left,'day')+' to go)']]};
}});
add({id:'date-difference-calculator',cat:'datetime',t:'Date Difference Calculator',g:'Δd',d:'Days, weeks, months and years between two dates.',
f:[{id:'s',l:'Start date',t:'date',def:'@today'},{id:'e',l:'End date',t:'date',def:'@today+90'},{id:'i',l:'Count the end date too',t:'select',o:[['0','No'],['1','Yes (add 1 day)']],def:'0'}],
info:'Days between = (End date − Start date) in days. The year, month and day breakdown counts whole years, then whole months, then the remaining days.',
compute(v){
  let s=D(v.s),e=D(v.e);if(s===null||e===null)return {err:'Choose valid dates.'};let sw='';if(e<s){[s,e]=[e,s];sw='The end date is earlier, so the dates were swapped.'}
  const d=Math.round((e-s)/DAY)+(+v.i),o=ymd(s,e);
  return {hero:{l:'Difference',v:plural(d,'day')},rows:[['Years, months and days',ymdText(o)],['Weeks and days',Math.floor(d/7)+' weeks, '+(d%7)+' days'],['Hours',N(d*24,0)]],note:sw||undefined};
}});
add({id:'add-subtract-date-calculator',cat:'datetime',t:'Add or Subtract Days from a Date',g:'±d',d:'Find the date after adding or subtracting days, weeks, months or years.',
f:[{id:'d',l:'Start date',t:'date',def:'@today'},{id:'o',l:'Operation',t:'select',o:[['1','Add'],['-1','Subtract']],def:'1'},{id:'y',l:'Years',def:0,opt:true,min:0},{id:'m',l:'Months',def:1,opt:true,min:0},{id:'w',l:'Weeks',def:0,opt:true,min:0},{id:'dd',l:'Days',def:0,opt:true,min:0}],
info:'Years and months are applied first (a day that does not exist, such as 31 April, moves to the last day of that month), then weeks and days.',
compute(v){const t=D(v.d);if(t===null)return {err:'Choose a valid date.'};const s=+v.o;const r=addMonths(t,s*(Math.round(v.y)*12+Math.round(v.m)))+s*(v.w*7+v.dd)*DAY;return {hero:{l:'Resulting date',v:fdate(r)},rows:[['Total days from start',N(Math.round((r-t)/DAY),0)],['Day of the week',new Date(r).toLocaleDateString('en-IN',{timeZone:'UTC',weekday:'long'})]]}}});
add({id:'working-days-calculator',cat:'datetime',t:'Working Days Calculator',g:'WD',d:'Count Monday to Friday working days between two dates.',
f:[{id:'s',l:'Start date',t:'date',def:'@today'},{id:'e',l:'End date',t:'date',def:'@today+30'}],
info:'Counts every Monday to Friday from the start date to the end date, including both. Public holidays are not removed, so subtract them yourself.',
compute(v){
  let s=D(v.s),e=D(v.e);if(s===null||e===null)return {err:'Choose valid dates.'};if(e<s)[s,e]=[e,s];
  const tot=Math.round((e-s)/DAY)+1;if(tot>36600)return {err:'Please keep the range under 100 years.'};
  let w=0;for(let t=s;t<=e;t+=DAY){const g=new Date(t).getUTCDay();if(g!==0&&g!==6)w++}
  return {hero:{l:'Working days',v:N(w,0)},rows:[['Total calendar days',N(tot,0)],['Weekend days',N(tot-w,0)]]};
}});
add({id:'day-of-week-calculator',cat:'datetime',t:'Day of the Week Calculator',g:'DAY',d:'Find the weekday, week number and day of year for any date.',
f:[{id:'d',l:'Date',t:'date',def:'@today'}],
info:'The weekday is found from the calendar. The ISO week number follows ISO 8601, where weeks start on Monday and week 1 holds the first Thursday of the year.',
compute(v){
  const t=D(v.d);if(t===null)return {err:'Choose a valid date.'};const dt=new Date(t),y=dt.getUTCFullYear();
  const doy=Math.round((t-Date.UTC(y,0,1))/DAY)+1,leap=dim(y,1)===29,wd=(dt.getUTCDay()+6)%7;
  const th=t+(3-wd)*DAY,fy=new Date(th).getUTCFullYear(),wk=Math.floor((th-Date.UTC(fy,0,4)+((new Date(Date.UTC(fy,0,4)).getUTCDay()+6)%7)*DAY)/(7*DAY))+1;
  return {hero:{l:'Day of the week',v:dt.toLocaleDateString('en-IN',{timeZone:'UTC',weekday:'long'})},rows:[['Day of the year',doy+' of '+(leap?366:365)],['ISO week number',N(wk,0)],['Days left in the year',N((leap?366:365)-doy,0)],['Leap year',leap?'Yes':'No']]};
}});
add({id:'hours-calculator',cat:'datetime',t:'Hours & Time Duration Calculator',g:'hrs',d:'Time worked between a start and end time, minus breaks.',
f:[{id:'s',l:'Start time',t:'time',def:'09:30'},{id:'e',l:'End time',t:'time',def:'18:15'},{id:'b',l:'Break',u:'minutes',def:45,opt:true,min:0}],
info:'Duration = End time − Start time − Break. If the end time is earlier than the start time, the shift is treated as running past midnight.',
compute(v){
  const tm=x=>{const m=/^(\d{2}):(\d{2})/.exec(x||'');return m?+m[1]*60+ +m[2]:null},a=tm(v.s),b=tm(v.e);if(a===null||b===null)return {err:'Enter both times.'};
  let d=b-a;if(d<=0)d+=1440;d-=v.b;if(d<0)return {err:'The break is longer than the time between start and end.'};
  return {hero:{l:'Time worked',v:Math.floor(d/60)+' h '+Math.round(d%60)+' min'},rows:[['Decimal hours',N(d/60,2)],['Total minutes',N(d,0)]]};
}});
/* ---------------- Everyday ---------------- */
add({id:'tip-split-calculator',cat:'everyday',t:'Tip & Bill Split Calculator',g:'TIP',d:'Tip amount and per-person share of a restaurant bill.',
f:[{id:'b',l:'Bill amount',u:'cur',def:2400,min:0},{id:'t',l:'Tip',u:'%',def:10,min:0,max:100,chips:[0,5,10,15,20]},{id:'p',l:'Number of people',def:4,min:1,max:1000}],
info:'Tip = Bill × Tip% ÷ 100. Total = Bill + Tip. Each person pays Total ÷ number of people.',
compute(v){const p=Math.max(1,Math.round(v.p)),tip=v.b*v.t/100,tot=v.b+tip;return {hero:{l:'Each person pays',v:M(tot/p)},rows:[['Tip',M(tip)],['Total bill',M(tot)],['Tip per person',M(tip/p)],['People',N(p,0)]]}}});
add({id:'speed-distance-time-calculator',cat:'everyday',t:'Speed, Distance & Time Calculator',g:'S=D/T',d:'Find speed, distance or travel time from the other two values.',
f:[{id:'m',l:'Find',t:'select',o:[['s','Speed'],['d','Distance'],['t','Time']],def:'s'},{id:'d',l:'Distance',u:'km',def:240,gt:0,when:['m',['s','t']]},{id:'v',l:'Speed',u:'km/h',def:60,gt:0,when:['m',['d','t']]},{id:'h',l:'Time: hours',def:4,min:0,opt:true,when:['m',['s','d']]},{id:'n',l:'Time: minutes',def:0,min:0,opt:true,when:['m',['s','d']]}],
info:'Speed = Distance ÷ Time. Distance = Speed × Time. Time = Distance ÷ Speed. Use kilometers and hours, or miles and hours for mph.',
compute(v){
  const t=v.h+v.n/60,hm=x=>{const s=Math.round(x*3600);return Math.floor(s/3600)+' h '+Math.floor(s%3600/60)+' min '+(s%60)+' s'};
  if(v.m==='t')return {hero:{l:'Travel time',v:hm(v.d/v.v)},rows:[['In hours',N(v.d/v.v,4)+' h']]};
  if(!(t>0))return {err:'Enter a time greater than zero.'};
  if(v.m==='s')return {hero:{l:'Speed',v:N(v.d/t,3)+' km/h'},rows:[['In m/s',N(v.d/t/3.6,3)+' m/s'],['In mph (if miles)',N(v.d/t,3)+' mph']]};
  return {hero:{l:'Distance',v:N(v.v*t,3)+' km'},rows:[['Time',hm(t)]]};
}});
add({id:'fuel-cost-calculator',cat:'everyday',t:'Fuel Cost Calculator',g:'FUEL',d:'Fuel needed and trip cost from distance, mileage and fuel price.',
f:[{id:'d',l:'Distance',u:'km',def:350,gt:0},{id:'m',l:'Mileage',u:'km/l',def:18,gt:0},{id:'p',l:'Fuel price per litre',u:'cur',def:100,min:0}],
info:'Fuel needed = Distance ÷ Mileage. Trip cost = Fuel needed × Price per litre. Cost per km = Price ÷ Mileage.',
compute(v){const l=v.d/v.m;return {hero:{l:'Trip fuel cost',v:M(l*v.p)},rows:[['Fuel needed',N(l,2)+' litres'],['Cost per km',M(v.p/v.m)],['Round trip cost',M(l*v.p*2)]]}}});
add({id:'electricity-bill-calculator',cat:'everyday',t:'Electricity Bill Calculator',g:'kWh',d:'Units used and cost of running an appliance.',
f:[{id:'w',l:'Appliance power',u:'watts',def:1500,gt:0},{id:'h',l:'Hours used per day',u:'hours',def:4,gt:0,max:24},{id:'d',l:'Days',def:30,gt:0},{id:'r',l:'Rate per unit (kWh)',u:'cur',def:7,min:0}],
info:'Units (kWh) = Watts × Hours per day × Days ÷ 1000. Cost = Units × Rate per unit. Fixed charges, slabs and taxes on your bill are not included.',
compute(v){const u=v.w*v.h*v.d/1000;return {hero:{l:'Electricity cost',v:M(u*v.r)},rows:[['Units used',N(u,2)+' kWh'],['Cost per day',M(u*v.r/v.d)],['Cost for 30 days',M(u/v.d*30*v.r)]]}}});
add({id:'marks-percentage-calculator',cat:'everyday',t:'Marks Percentage Calculator',g:'MKS',d:'Percentage from marks obtained and total marks.',
f:[{id:'o',l:'Marks obtained',def:432,min:0},{id:'t',l:'Total marks',def:500,gt:0}],
info:'Percentage = Marks obtained ÷ Total marks × 100.',
compute(v){if(v.o>v.t)return {err:'Marks obtained cannot be more than total marks.'};return {hero:{l:'Percentage',v:P(v.o/v.t*100)},rows:[['Marks lost',N(v.t-v.o,2)],['Fraction',S(v.o/v.t)]]}}});
add({id:'cgpa-percentage-calculator',cat:'everyday',t:'CGPA to Percentage Calculator',g:'CGPA',d:'Convert CGPA to percentage and back using the CBSE factor 9.5.',
f:[{id:'m',l:'Convert',t:'select',o:[['c','CGPA to percentage'],['p','Percentage to CGPA']],def:'c'},{id:'v',l:v=>v.m==='c'?'CGPA (out of 10)':'Percentage',def:8.4,gt:0,max:100}],
info:'CBSE formula: Percentage = CGPA × 9.5, so CGPA = Percentage ÷ 9.5. Universities may use their own formula, so check what your institution accepts.',
compute(v){if(v.m==='c'){if(v.v>10)return {err:'CGPA cannot be more than 10.'};return {hero:{l:'Percentage',v:P(v.v*9.5)}}}return {hero:{l:'CGPA',v:N(v.v/9.5,2)}}}});

(function(){
const WU=[['mg','Milligram (mg)',0.001],['g','Gram (g)',1],['kg','Kilogram (kg)',1000],['q','Quintal (100 kg)',100000],['t','Tonne (1000 kg)',1e6],['lb','Pound (lb)',453.59237],['oz','Ounce (oz)',28.349523125]];
const F=Object.fromEntries(WU.map(u=>[u[0],u[2]])),LB=Object.fromEntries(WU.map(u=>[u[0],u[1].split(' ')[0].toLowerCase()]));
const SH={mg:'mg',g:'g',kg:'kg',q:'quintal',t:'tonne',lb:'lb',oz:'oz'};
const opts=WU.map(u=>[u[0],u[1]]);
const c=add({id:'weight-price-calculator',cat:'business',t:'Weight & Price Calculator',g:'₹/kg',d:'Set a rate per kg or gram, then find the price of any weight, or how much weight an amount buys.',
f:[{id:'rq',l:'Rate is for (quantity)',def:1,gt:0},{id:'ru',l:'Rate unit',t:'select',o:opts,def:'kg'},{id:'rp',l:'Price for that quantity',u:'cur',def:300,min:0},
{id:'m',l:'What do you want to find?',t:'select',o:[['price','Price of a given weight'],['weight','Weight for a given amount']],def:'price'},
{id:'w',l:'Weight you need',def:100,gt:0,when:['m',['price']],chips:[50,100,250,500]},{id:'wu',l:'Weight unit',t:'select',o:opts,def:'g',when:['m',['price']]},
{id:'a',l:'Amount you want to spend',u:'cur',def:50,gt:0,when:['m',['weight']],chips:[10,20,50,100]},{id:'ou',l:'Show weight in',t:'select',o:opts,def:'g',when:['m',['weight']]}],
info:'Rate per gram = Price ÷ (Quantity × grams in the unit). Price of a weight = Weight in grams × Rate per gram. Weight for an amount = Amount ÷ Rate per gram, shown in the unit you choose. Example: ₹300 per 1 kg is ₹0.30 per gram, so 100 g costs ₹30 and ₹50 buys 166.667 g.',
faq:[['How do I find the price of 100 grams if I know the price per kg?','Choose 1 and Kilogram as the rate, enter the price per kg, then choose "Price of a given weight" and enter 100 with Gram. The calculator divides the rate by 1000 and multiplies by 100.'],['Can I find how much I get for a fixed amount, like ₹50?','Yes. Choose "Weight for a given amount", enter the amount and pick Gram or Kilogram for the answer.'],['Can the rate be for 250 g or 500 g instead of 1 kg?','Yes. Enter 250 or 500 as the quantity, choose Gram, and enter the price for that quantity.']],
compute(v){
  const base=v.rq*F[v.ru],rpg=v.rp/base;
  const per=g=>M(rpg*g,rpg*g<1?4:2);
  const rate=[['Rate per kg',M(rpg*1000)],['Rate per 100 g',M(rpg*100)],['Rate per 250 g',M(rpg*250)],['Rate per 500 g',M(rpg*500)],['Rate per gram',M(rpg,rpg<1?4:2)]];
  if(v.m==='price'){
    const g=v.w*F[v.wu],price=g*rpg;
    return {hero:{l:'Price for '+S(v.w)+' '+SH[v.wu],v:M(price)},rows:[['Weight in grams',N(g,3)+' g'],['Weight in kg',N(g/1000,4)+' kg'],...rate]};
  }
  if(!(rpg>0))return {err:'Enter a price greater than zero to find the weight.'};
  const g=v.a/rpg,kg=Math.floor(g/1000+1e-9),rem=g-kg*1000;
  return {hero:{l:'Weight you get for '+M(v.a),v:N(g/F[v.ou],3)+' '+SH[v.ou]},rows:[['In grams',N(g,3)+' g'],['In kilograms',N(g/1000,4)+' kg'],['As kg and g',kg+' kg '+N(rem,1)+' g'],...rate]};
}});
const x=CALCS.pop();CALCS.splice(CALCS.findIndex(y=>y.cat==='business'),0,x);
})();

(function(){
/* measures: base unit g / mL / cm / m2 / piece */
const MS={
 weight:{n:'Weight',base:'g',u:[['mg','Milligram (mg)',0.001,'mg'],['g','Gram (g)',1,'g'],['kg','Kilogram (kg)',1000,'kg'],['q','Quintal (100 kg)',100000,'quintal'],['t','Tonne (1000 kg)',1e6,'tonne'],['lb','Pound (lb)',453.59237,'lb'],['oz','Ounce (oz)',28.349523125,'oz'],['tola','Tola (11.664 g)',11.6638038,'tola']],
  ref:[['kg',1000],['100 g',100],['250 g',250],['500 g',500],['gram',1]],dr:'kg',dq:'g'},
 volume:{n:'Volume',base:'mL',u:[['ml','Millilitre (mL)',1,'mL'],['l','Litre (L)',1000,'L'],['kl','Kilolitre (1000 L)',1e6,'kL'],['gal','US gallon',3785.411784,'US gal'],['igal','Imperial gallon',4546.09,'imp gal'],['floz','US fluid ounce',29.5735295625,'fl oz']],
  ref:[['litre',1000],['100 mL',100],['250 mL',250],['500 mL',500],['mL',1]],dr:'l',dq:'ml'},
 length:{n:'Length',base:'cm',u:[['mm','Millimetre (mm)',0.1,'mm'],['cm','Centimetre (cm)',1,'cm'],['m','Metre (m)',100,'m'],['km','Kilometre (km)',100000,'km'],['in','Inch (in)',2.54,'in'],['ft','Foot (ft)',30.48,'ft'],['yd','Yard (yd)',91.44,'yd']],
  ref:[['metre',100],['centimetre',1],['foot',30.48],['yard',91.44],['inch',2.54]],dr:'m',dq:'cm'},
 area:{n:'Area',base:'m²',u:[['cm2','Square centimetre (cm²)',0.0001,'cm²'],['m2','Square metre (m²)',1,'m²'],['ft2','Square foot (sq ft)',0.09290304,'sq ft'],['yd2','Square yard (sq yd)',0.83612736,'sq yd'],['ac','Acre',4046.8564224,'acre'],['ha','Hectare',10000,'hectare']],
  ref:[['sq ft',0.09290304],['sq yd',0.83612736],['sq m',1],['acre',4046.8564224]],dr:'ft2',dq:'ft2'},
 count:{n:'Count',base:'pcs',u:[['pc','Piece',1,'pc'],['pair','Pair (2)',2,'pair'],['doz','Dozen (12)',12,'dozen'],['hun','Hundred (100)',100,'hundred'],['gross','Gross (144)',144,'gross'],['th','Thousand (1000)',1000,'thousand']],
  ref:[['piece',1],['pair',2],['dozen',12],['100 pieces',100]],dr:'pc',dq:'pc'}
};
const KEYS=Object.keys(MS);
const mopts=[['weight','Weight (kg, g, lb)'],['volume','Volume (litre, mL)'],['length','Length (metre, cm, ft)'],['area','Area (sq ft, sq m, acre)'],['count','Count (piece, dozen)']];
const uo=k=>MS[k].u.map(u=>[u[0],u[1]]);
const fac=(k,u)=>MS[k].u.find(x=>x[0]===u)[2];
const sh=(k,u)=>MS[k].u.find(x=>x[0]===u)[3];
const per=(k,u,n)=>{const p=n*fac(k,u);return p};
const unitFields=(id,label,key,defk,extra)=>KEYS.map(k=>Object.assign({id:id+'_'+k,l:label,t:'select',o:uo(k),def:MS[k][defk],when:['k',[k]]},extra&&extra(k)));
const pick=(v,id)=>v[id+'_'+v.k];
const refRows=(k,rpb)=>MS[k].ref.map(r=>['Rate per '+r[0],M(rpb*r[1],rpb*r[1]<1?4:2)]);

const up=add({id:'unit-price-calculator',cat:'business',t:'Unit Price Calculator',g:'₹/unit',d:'Find the price of any quantity, or how much an amount buys, for weight, litre, metre, area or pieces and dozens.',
f:[{id:'k',l:'What are you buying by?',t:'select',o:mopts,def:'weight'},
{id:'rq',l:'Rate is for (quantity)',def:1,gt:0},...unitFields('ru','Rate unit','k','dr'),{id:'rp',l:'Price for that quantity',u:'cur',def:300,min:0},
{id:'m',l:'What do you want to find?',t:'select',o:[['price','Price of a given quantity'],['qty','Quantity for a given amount']],def:'price'},
{id:'q',l:'Quantity you need',def:100,gt:0,when:['m',['price']],chips:[1,2,5,10,50,100]},
...KEYS.map(k=>({id:'qu_'+k,l:'Quantity unit',t:'select',o:uo(k),def:MS[k].dq,when:['k',[k]]})),
{id:'a',l:'Amount you want to spend',u:'cur',def:50,gt:0,when:['m',['qty']],chips:[10,20,50,100,500]}],
info:'Rate per base unit = Price ÷ (Quantity × size of the unit). Price of a quantity = Quantity in base units × Rate per base unit. Quantity for an amount = Amount ÷ Rate per base unit, shown in the unit you choose. Base units are gram, millilitre, centimetre, square metre and piece. Example: ₹300 per 1 kg is ₹0.30 per gram, so 100 g costs ₹30 and ₹50 buys 166.667 g. ₹60 per 1 dozen is ₹5 per piece, so 30 pieces cost ₹150.',
faq:[['Can I use this for litres, metres or pieces and not only kilograms?','Yes. Pick what you are buying by (weight, volume, length, area or count), enter the rate for any quantity, then choose the quantity you need or the amount you want to spend. Oil by the litre, cloth by the metre, plots by the square foot and eggs by the dozen all work the same way.'],['How do I find the price of one piece if I know the price of a dozen?','Choose Count, enter 1 and Dozen as the rate, enter the dozen price, then ask for the price of 1 Piece. The calculator divides the dozen price by 12.'],['Can the rate be for any quantity?','Yes. If a shop sells 250 g for ₹75 or 5 litres for ₹640, enter 250 with Gram or 5 with Litre as the rate quantity and the price. The calculator works out the rate for every other quantity.'],['Which units are supported?','Weight: mg, g, kg, quintal, tonne, lb, oz and tola. Volume: mL, litre, kL and gallons. Length: mm, cm, m, km, inch, foot and yard. Area: cm², m², sq ft, sq yd, acre and hectare. Count: piece, pair, dozen, hundred, gross and thousand.']],
compute(v){
  const k=v.k,ru=pick(v,'ru'),qu=pick(v,'qu');
  const base=v.rq*fac(k,ru),rpb=v.rp/base,ref=refRows(k,rpb);
  if(v.m==='price'){
    const qb=v.q*fac(k,qu),price=qb*rpb;
    return {hero:{l:'Price for '+S(v.q)+' '+sh(k,qu),v:M(price)},rows:[['Quantity in '+MS[k].base,N(qb,4)+' '+MS[k].base],...ref]};
  }
  if(!(rpb>0))return {err:'Enter a price greater than zero to find the quantity.'};
  const qb=v.a/rpb,qv=qb/fac(k,qu);
  return {hero:{l:'Quantity you get for '+M(v.a),v:N(qv,4)+' '+sh(k,qu)},rows:[['Quantity in '+MS[k].base,N(qb,4)+' '+MS[k].base],...ref]};
}});

const packs=['a','b','c'];
const bv=add({id:'best-value-calculator',cat:'business',t:'Best Value Calculator',g:'Best',d:'Compare two or three pack sizes or brands by price per unit and see which one is cheaper and how much you save.',
f:[{id:'k',l:'What are you comparing?',t:'select',o:mopts,def:'weight'},...unitFields('u','Unit used for all packs','k','dq'),
{id:'qa',l:'Pack A quantity',def:500,gt:0},{id:'pa',l:'Pack A price',u:'cur',def:130,min:0},
{id:'qb',l:'Pack B quantity',def:1000,gt:0},{id:'pb',l:'Pack B price',u:'cur',def:240,min:0},
{id:'qc',l:'Pack C quantity (optional)',def:0,min:0,opt:true},{id:'pc',l:'Pack C price (optional)',u:'cur',def:0,min:0,opt:true}],
info:'Price per unit = Pack price ÷ Pack quantity. The pack with the lowest price per unit is the best value. Saving per unit = Price per unit of the dearer pack − Price per unit of the cheapest pack. Example: Pack A is 500 g for ₹130 (₹0.26 per g) and Pack B is 1000 g for ₹240 (₹0.24 per g), so Pack B is cheaper by about 7.7%.',
faq:[['How do I know which pack is better value?','Enter the quantity and price of each pack in the same unit. The calculator shows the price per unit for every pack and marks the cheapest one.'],['Can I compare packs in different sizes, such as 500 g and 1 kg?','Yes. Choose one unit for all packs and enter the quantities in that unit. For 1 kg, enter 1000 when the unit is gram, or enter 0.5 and 1 when the unit is kilogram.'],['Is the cheapest per unit always the right buy?','Not always. A bigger pack can be cheaper per unit but may spoil, expire or take storage space before you use it. Use the result as one input to your decision.'],['Can I compare only two packs?','Yes. Leave Pack C empty or at zero and the calculator compares Pack A and Pack B.']],
compute(v){
  const k=v.k,u=pick(v,'u'),f=fac(k,u),sb=sh(k,u);
  const P=packs.map(p=>({n:p.toUpperCase(),q:v['q'+p],p:v['p'+p]})).filter((x,i)=>i<2||(x.q>0&&x.p>0));
  P.forEach(x=>{x.u=x.p/x.q});
  const best=P.reduce((a,b)=>b.u<a.u?b:a),dear=P.reduce((a,b)=>b.u>a.u?b:a);
  const tie=Math.abs(dear.u-best.u)<1e-12;
  const d=best.u<1?4:2;
  const rows=P.map(x=>['Pack '+x.n+' price per '+sb,M(x.u,x.u<1?4:2)+(x===best&&!tie?'  (cheapest)':'')]);
  if(tie)return {hero:{l:'Result',v:'Same price per unit'},rows};
  const pct=(dear.u-best.u)/dear.u*100;
  rows.push(['Pack '+best.n+' is cheaper than Pack '+dear.n+' by',N(pct,2)+'%']);
  rows.push(['Saving per '+sb+' vs Pack '+dear.n,M(dear.u-best.u,d)]);
  rows.push(['Saving on '+S(best.q)+' '+sb+' vs Pack '+dear.n,M((dear.u-best.u)*best.q)]);
  return {hero:{l:'Best value',v:'Pack '+best.n+' at '+M(best.u,d)+' per '+sb},rows};
}});
for(const x of [up,bv]){CALCS.splice(CALCS.indexOf(x),1);}
const wi=CALCS.findIndex(y=>y.id==='weight-price-calculator');CALCS.splice(wi+1,0,up,bv);
})();

const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const saved={};
function toast(m){const t=$('#toast');if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),1800)}
function applyCur(){let code='INR';try{code=localStorage.getItem('ch-code')||'INR'}catch(e){}const L=window.CH_CURRENCIES||[];const c=L.find(x=>x.code===code);if(c){state.cur=c.sym;state.code=c.code;state.cname=c.name}}
applyCur();

const todayDef=d=>{const m=/^@today([+-]\d+)?$/.exec(d);return m?todayISO(m[1]?+m[1]:0):d};
const lab=(f,v)=>typeof f.l==='function'?f.l(v):f.l;
const vis=(f,v)=>!f.when||f.when[1].includes(v[f.when[0]]);
function defaults(c){const v={};c.f.forEach(f=>v[f.id]=todayDef(f.def));return v}
function fieldHTML(f,vals){
  const id='f-'+f.id,x=vals[f.id],L=lab(f,vals);let ctl;
  if(f.t==='select')ctl='<select id="'+id+'">'+f.o.map(o=>'<option value="'+esc(o[0])+'"'+(String(o[0])===String(x)?' selected':'')+'>'+esc(o[1])+'</option>').join('')+'</select>';
  else if(f.t==='date'||f.t==='time'||f.t==='text')ctl='<input id="'+id+'" type="'+f.t+'" value="'+esc(x)+'"'+(f.ph?' placeholder="'+esc(f.ph)+'"':'')+(f.t==='text'?' autocomplete="off" spellcheck="false"':'')+'>';
  else{const pre=f.u==='cur'?state.cur.trim():'',suf=f.u&&f.u!=='cur'?f.u:'';
    ctl='<div class="ig">'+(pre?'<span class="pf">'+esc(pre)+'</span>':'')+'<input id="'+id+'" type="number" inputmode="decimal" step="any" value="'+(isNum(x)?x:'')+'">'+(suf?'<span class="sf">'+esc(suf)+'</span>':'')+'</div>'}
  const chips=f.chips?'<div class="chips">'+f.chips.map(n=>'<button type="button" data-chip="'+f.id+'" data-v="'+n+'">'+n+(f.u==='%'?'%':'')+'</button>').join('')+'</div>':'';
  return '<div class="fld" data-f="'+f.id+'"'+(vis(f,vals)?'':' hidden')+'><label for="'+id+'">'+esc(L)+'</label>'+ctl+chips+'</div>';
}
function readVals(c){
  const v={};
  for(const f of c.f){const el=document.getElementById('f-'+f.id);const x=el?el.value:'';
    v[f.id]=['select','text','date','time'].includes(f.t)?x:(x===''?(f.opt?0:NaN):Number(x))}
  return v;
}

function update(c){
  const v=readVals(c),out=$('#out');
  c.f.forEach(f=>{const w=$('[data-f="'+f.id+'"]');w.hidden=!vis(f,v);if(typeof f.l==='function')$('label',w).textContent=f.l(v)});
  const bad=m=>{out.innerHTML='<div class="err">'+esc(m)+'</div>';window.__last=null};
  for(const f of c.f){
    if(!vis(f,v)||['select','text','date','time'].includes(f.t))continue;
    const x=v[f.id],n=lab(f,v);
    if(!isFinite(x))return bad('Enter a number for “'+n+'”.');
    if(f.min!==undefined&&x<f.min)return bad(n+' must be at least '+N(f.min,4)+'.');
    if(f.gt!==undefined&&x<=f.gt)return bad(n+' must be greater than '+N(f.gt,4)+'.');
    if(f.max!==undefined&&x>f.max)return bad(n+' must be at most '+N(f.max,4)+'.');
  }
  let r;try{r=c.compute(v)}catch(e){r={err:'These values cannot be calculated. Please check them.'}}
  if(!r.err&&/NaN|Infinity/.test(JSON.stringify([r.hero,r.rows])))r={err:'These values give a result that is not a valid number. Please check them.'};
  if(r.err)return bad(r.err);
  const len=r.hero.v.length;
  let h='<div class="big"><span>'+esc(r.hero.l)+'</span><strong'+(len>30?' style="font-size:17px"':len>20?' style="font-size:21px"':'')+'>'+esc(r.hero.v)+'</strong></div>';
  if(r.parts){const tot=r.parts.reduce((a,p)=>a+Math.max(p[1],0),0)||1;
    h+='<div class="bar2" role="img" aria-label="'+esc(r.parts.map(p=>p[0]+' '+N(Math.max(p[1],0)/tot*100,0)+'%').join(', '))+'">'+r.parts.map(p=>'<i style="width:'+(Math.max(p[1],0)/tot*100)+'%;background:'+p[2]+'"></i>').join('')+'</div><div class="legend">'+r.parts.map(p=>'<span><b style="background:'+p[2]+'"></b>'+esc(p[0])+' '+N(Math.max(p[1],0)/tot*100,1)+'%</span>').join('')+'</div>'}
  if(r.rows&&r.rows.length)h+=(r.rowsTitle?'<p class="hint" style="margin:0 0 4px">'+esc(r.rowsTitle)+'</p>':'')+'<dl class="rows">'+r.rows.map(x=>'<div><dt>'+esc(x[0])+'</dt><dd>'+esc(x[1])+'</dd></div>').join('')+'</dl>';
  if(r.note)h+='<div class="note">'+esc(r.note)+'</div>';
  if(r.table)h+='<details class="tbl"><summary>'+esc(r.table.title||'Details')+'</summary><div class="tw"><table><thead><tr>'+r.table.h.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+r.table.r.map(x=>'<tr>'+x.map(y=>'<td>'+esc(y)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></details>';
  h+='<div class="acts"><button class="btn p" type="button" id="cp">Copy result</button><button class="btn" type="button" id="rs">Reset</button></div>';
  out.innerHTML=h;
  const txt=c.t+'\n'+r.hero.l+': '+r.hero.v+'\n'+(r.rows||[]).map(x=>x[0]+': '+x[1]).join('\n');
  $('#cp').onclick=()=>copyText(txt);
  $('#rs').onclick=()=>{delete saved[c.id];mount(c)};
}
function copyText(t){
  const fb=()=>{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();toast(ok?'Result copied':'Press and hold to copy the result manually')};
  try{navigator.clipboard.writeText(t).then(()=>toast('Result copied'),fb)}catch(e){fb()}
}

function keypad(c,box){
  const sci=c.custom==='sci';let deg=true;const hist=[];
  const rows=sci?[['DEG','sin(','cos(','tan(','('],['x!','asin(','acos(','atan(',')'],['log(','ln(','√(','^','%'],['7','8','9','÷','AC'],['4','5','6','×','⌫'],['1','2','3','−','π'],['0','.','e','+','=']]
   :[['AC','⌫','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','.','(',')'],['=']];
  box.innerHTML='<div class="disp" translate="no"><input id="kd" inputmode="none" aria-label="Expression" value="" placeholder="0" autocomplete="off" spellcheck="false"><output id="kr" aria-live="polite"></output></div><div class="keys'+(sci?' s':'')+'" id="kk">'+rows.map(r=>r.map(k=>{
    const cls=k==='='?'eq':'÷×−+^'.includes(k)?'op':(k.length>1||k==='x!'||k==='%'||k==='AC'||k==='⌫'||k==='(' || k===')')?'fn':'';
    const st=!sci&&k==='='?' style="grid-column:span 4"':'';
    return '<button type="button" translate="no" class="'+cls+'" data-k="'+esc(k)+'"'+st+'>'+esc(k)+'</button>'}).join('')).join('')+'</div><div class="hist" id="kh" translate="no"></div>';
  const d=$('#kd'),r=$('#kr');
  const show=()=>{const s=d.value;if(!s.trim()){r.textContent='';return}try{const v=evalExpr(s,deg);r.textContent='= '+S(v);r.style.color=''}catch(e){r.textContent='';}};
  const ins=t=>{const a=d.selectionStart??d.value.length,b=d.selectionEnd??a;d.value=d.value.slice(0,a)+t+d.value.slice(b);const p=a+t.length;d.setSelectionRange(p,p);show()};
  const eq=()=>{const s=d.value;if(!s.trim())return;try{const v=evalExpr(s,deg);hist.unshift(s+' = '+S(v));$('#kh').innerHTML=hist.slice(0,8).map(esc).join('<br>');d.value=String(v);show()}catch(e){r.textContent=e.message;r.style.color='var(--bad)'}};
  $('#kk').addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;
    if(k==='AC'){d.value='';show()}
    else if(k==='⌫'){const a=d.selectionStart??d.value.length;if(a>0){d.value=d.value.slice(0,a-1)+d.value.slice(a);d.setSelectionRange(a-1,a-1)}show()}
    else if(k==='=')eq();
    else if(k==='DEG'){deg=!deg;b.textContent=deg?'DEG':'RAD';b.dataset.k='DEG';show()}
    else if(k==='x!')ins('!');
    else ins(k);
    if(matchMedia('(hover:hover)').matches)d.focus();
  });
  d.addEventListener('input',show);
  d.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();eq()}});
  d.focus({preventScroll:true});
}

function mount(c){
  const root=$('#calc-root');if(!root)return;
  if(c.custom){root.innerHTML='<div class="panel kp" id="cust"></div>';return keypad(c,$('#cust'))}
  const vals=Object.assign(defaults(c),saved[c.id]||{});
  root.innerHTML='<div class="calc"><section class="panel"><h2>Enter details</h2><form id="frm" novalidate>'+c.f.map(f=>fieldHTML(f,vals)).join('')+'</form></section><section class="panel res" aria-live="polite"><h2>Result</h2><div id="out"></div></section></div>';
  const frm=$('#frm');
  const upd=()=>{saved[c.id]=readVals(c);update(c)};
  frm.addEventListener('input',upd);frm.addEventListener('change',upd);frm.addEventListener('submit',e=>e.preventDefault());
  frm.addEventListener('click',e=>{const b=e.target.closest('[data-chip]');if(!b)return;$('#f-'+b.dataset.chip).value=b.dataset.v;upd()});
  update(c);
}
(function init(){
  const root=$('#calc-root');if(!root)return;
  const c=CALCS.find(x=>x.id===root.dataset.calc);if(!c){root.innerHTML='<div class="err">This calculator could not be loaded.</div>';return}
  mount(c);
  window.addEventListener('ch-currency',()=>{applyCur();if(!c.custom)saved[c.id]=readVals(c);mount(c)});
})();

})();
