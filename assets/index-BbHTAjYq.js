(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const n of r)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function e(r){const n={};return r.integrity&&(n.integrity=r.integrity),r.referrerPolicy&&(n.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?n.credentials="include":r.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(r){if(r.ep)return;r.ep=!0;const n=e(r);fetch(r.href,n)}})();const g={classicBurger:{id:"classicBurger",nameZh:"经典纯猪堡",nameEn:"Classic Pork",price:17.5,crateSize:6,crateCost:48,maxShelf:10,fixture:"warmerLeft"},pineappleBurger:{id:"pineappleBurger",nameZh:"招牌菠萝猪堡",nameEn:"Pineapple Pork",price:20,crateSize:6,crateCost:54,maxShelf:10,fixture:"warmerLeft",licenseId:"lic_pineapple"},thaiGreenTea:{id:"thaiGreenTea",nameZh:"冰泰式绿茶",nameEn:"Thai Green Tea",price:8.5,crateSize:8,crateCost:24,maxShelf:12,fixture:"fridgeMid"},thaiMilkTea:{id:"thaiMilkTea",nameZh:"冰泰式奶茶",nameEn:"Thai Milk Tea",price:8.5,crateSize:8,crateCost:24,maxShelf:12,fixture:"fridgeMid",licenseId:"lic_milktea"},mentaikoFries:{id:"mentaikoFries",nameZh:"明太子脆薯",nameEn:"Mentaiko Fries",price:15,crateSize:6,crateCost:36,maxShelf:10,fixture:"warmerRight",licenseId:"lic_fries"},doubleBurger:{id:"doubleBurger",nameZh:"双层厚猪堡",nameEn:"Double Pork",price:28,crateSize:5,crateCost:70,maxShelf:8,fixture:"warmerRight",licenseId:"lic_double"}},R=["classicBurger","pineappleBurger","thaiGreenTea","thaiMilkTea","mentaikoFries","doubleBurger"],y={warmerLeft:21,fridgeMid:40.5,warmerRight:60},b=6.5,$=69.5,S=[{id:"lic_pineapple",productId:"pineappleBurger",nameZh:"招牌菠萝猪堡",nameEn:"Pineapple Burger",cost:65,icon:"🍍"},{id:"lic_milktea",productId:"thaiMilkTea",nameZh:"冰泰式奶茶",nameEn:"Thai Milk Tea",cost:50,icon:"🧋"},{id:"lic_fries",productId:"mentaikoFries",nameZh:"明太子脆薯热柜",nameEn:"Mentaiko Fries",cost:110,icon:"🍟"},{id:"lic_double",productId:"doubleBurger",nameZh:"销量王双层猪堡",nameEn:"Double Pork Burger",cost:165,icon:"🍔"}],L=[{id:"upg_xmas",nameZh:"圣诞树与暖光灯",nameEn:"Christmas Lights",cost:60,icon:"🎄",tagZh:"小费 +25%",tagEn:"Tips +25%"},{id:"upg_pos",nameZh:"防逃单语音播报器",nameEn:"QR Voice Alert",cost:90,icon:"📢",tagZh:"标红假转账",tagEn:"Flags fake QR"},{id:"upg_stocker",nameZh:"理货小帮手",nameEn:"Auto Stocker",cost:150,icon:"🧑‍🍳",tagZh:"自动拆箱补柜",tagEn:"Auto restocks"},{id:"upg_cashier",nameZh:"快捷扫描枪",nameEn:"Turbo Scanner",cost:120,icon:"⚡",tagZh:"一键全扫装袋",tagEn:"1-tap scan all"}];function k(){return{version:2,lang:"zh",sound:!0,day:1,money:60,totalServed:0,shelf:{classicBurger:5,pineappleBurger:0,thaiGreenTea:6,thaiMilkTea:0,mentaikoFries:0,doubleBurger:0},crates:{classicBurger:4,pineappleBurger:0,thaiGreenTea:4,thaiMilkTea:0,mentaikoFries:0,doubleBurger:0},licenses:[],upgrades:[]}}class D{ctx=null;enabled=!0;ensure(){if(!this.enabled)return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}tone(t,e,s,r="sine",n=.08,a=0){const o=this.ensure();if(!o)return;const c=o.currentTime+a,d=o.createOscillator(),h=o.createGain();d.type=r,d.frequency.setValueAtTime(t,c),d.frequency.exponentialRampToValueAtTime(Math.max(40,e),c+s),h.gain.setValueAtTime(1e-4,c),h.gain.linearRampToValueAtTime(n,c+.012),h.gain.exponentialRampToValueAtTime(1e-4,c+s),d.connect(h),h.connect(o.destination),d.start(c),d.stop(c+s+.02)}noise(t,e=.04,s=2200){const r=this.ensure();if(!r)return;const n=Math.floor(r.sampleRate*t),a=r.createBuffer(1,n,r.sampleRate),o=a.getChannelData(0);for(let m=0;m<n;m++)o[m]=(Math.random()*2-1)*(1-m/n);const c=r.createBufferSource();c.buffer=a;const d=r.createBiquadFilter();d.type="bandpass",d.frequency.value=s;const h=r.createGain();h.gain.setValueAtTime(e,r.currentTime),h.gain.exponentialRampToValueAtTime(1e-4,r.currentTime+t),c.connect(d),d.connect(h),h.connect(r.destination),c.start()}tick(t=0){const e=[440,493.88,523.25,587.33,659.25,698.46,783.99,880],s=e[t%e.length];this.tone(s,s*1.12,.085,"triangle",.08)}bell(){this.tone(1046.5,1046.5,.36,"sine",.07,0),this.tone(1318.5,1318.5,.45,"sine",.06,.11)}shutter(){this.noise(.32,.06,850),this.tone(240,420,.25,"triangle",.05)}sizzle(){this.noise(.28,.055,3600),this.tone(280,190,.08,"sine",.04)}flip(){this.tone(360,620,.1,"triangle",.08),this.noise(.14,.035,3200)}plop(){this.tone(310,480,.09,"sine",.09)}squirt(){this.tone(420,740,.14,"sine",.06),this.noise(.12,.025,1600)}poke(){this.tone(660,1180,.11,"triangle",.09)}pour(){this.tone(520,840,.12,"sine",.05),this.noise(.18,.03,2400)}cash(){this.tone(987.77,987.77,.12,"triangle",.08,0),this.tone(1318.5,1318.5,.34,"sine",.09,.09),this.tone(1975.5,1975.5,.24,"sine",.04,.12)}scan(){this.tone(1480,1480,.09,"square",.045)}alert(){this.tone(320,220,.16,"sawtooth",.06,0),this.tone(250,170,.22,"sawtooth",.06,.16)}catchWin(){this.tone(587.33,587.33,.1,"triangle",.08,0),this.tone(783.99,783.99,.1,"triangle",.08,.09),this.tone(1174.66,1174.66,.24,"triangle",.09,.18)}pig(){this.tone(360,540,.08,"triangle",.07,0),this.tone(420,620,.1,"triangle",.07,.09)}unlock(){[523.25,659.25,783.99,1046.5].forEach((t,e)=>this.tone(t,t*1.02,.22,"triangle",.08,e*.08))}receipt(){for(let t=0;t<4;t++)this.tone(260+t*25,220,.04,"square",.02,t*.06)}}const f=new D,M="stupiaks.fresh.v2",C="stupiaks.fresh.v2.bak";function p(l){return Math.round(l*2)/2}function u(l){return`RM ${l.toFixed(2)}`}class A{s;phase="shutter";customers=[];dayTime=0;dayDuration=78;spawnTimer=0;stockerTimer=0;pigHappy=0;pigBuff=0;changeGiven=0;dayServed=0;dayItems=0;dayRev=0;dayTips=0;dayCost=0;dayScamCaught=0;dayScamMissed=0;dayScamLost=0;summary=null;floats=[];nextId=1;floatSeq=1;structListeners=[];constructor(){this.s=this.load(),f.enabled=this.s.sound;try{navigator.storage?.persist?.()}catch{}}onStructChange(t){this.structListeners.push(t)}emitStruct(){for(const t of this.structListeners)t()}load(){const t=e=>{if(!e)return null;try{const s=JSON.parse(e);return!s||s.version!==2||typeof s.money!="number"?null:{...k(),...s,shelf:{...k().shelf,...s.shelf||{}},crates:{...k().crates,...s.crates||{}},licenses:Array.isArray(s.licenses)?s.licenses:[],upgrades:Array.isArray(s.upgrades)?s.upgrades:[]}}catch{return null}};try{return t(localStorage.getItem(M))??t(localStorage.getItem(C))??k()}catch{return k()}}save(){try{const t=JSON.stringify(this.s);localStorage.setItem(M,t),localStorage.setItem(C,t)}catch{}}resetSave(){try{localStorage.removeItem(M),localStorage.removeItem(C)}catch{}this.s=k(),this.phase="shutter",this.customers=[],this.summary=null,this.save(),this.emitStruct()}hasLicense(t){return!t||this.s.licenses.includes(t)}hasUpgrade(t){return this.s.upgrades.includes(t)}unlockedProducts(){return R.filter(t=>this.hasLicense(g[t].licenseId))}addFloat(t,e,s,r="#2f7a38"){this.floats.push({id:this.floatSeq++,text:t,x:e,y:s,color:r,age:0})}timeLabel(){const t=Math.floor(600+Math.min(1,this.dayTime/this.dayDuration)*11*60),e=Math.floor(t/60),s=t%60,r=e>=12?"PM":"AM";return`${e>12?e-12:e}:${String(s).padStart(2,"0")} ${r}`}openDay(){this.phase==="shutter"&&(f.shutter(),this.phase="open",this.customers=[],this.dayTime=0,this.spawnTimer=1,this.dayServed=0,this.dayItems=0,this.dayRev=0,this.dayTips=0,this.dayCost=0,this.dayScamCaught=0,this.dayScamMissed=0,this.dayScamLost=0,this.changeGiven=0,this.save(),this.emitStruct())}buyCrate(t){const e=g[t];return this.s.money<e.crateCost?(f.alert(),!1):(this.s.money=p(this.s.money-e.crateCost),this.dayCost=p(this.dayCost+e.crateCost),this.s.crates[t]=(this.s.crates[t]||0)+e.crateSize,f.cash(),this.addFloat(`+${e.crateSize} 📦`,y[e.fixture],30,"#a86416"),this.save(),this.emitStruct(),!0)}restockOne(t,e=0){const s=g[t];return(this.s.crates[t]||0)<=0||(this.s.shelf[t]||0)>=s.maxShelf?!1:(this.s.crates[t]--,this.s.shelf[t]++,f.tick(e),this.addFloat("+1",y[s.fixture]+(Math.random()*4-2),46,"#2f7a38"),this.save(),this.emitStruct(),!0)}totalCrates(){return Object.values(this.s.crates).reduce((t,e)=>t+e,0)}petPig(){f.pig(),this.pigHappy=2,this.pigBuff=Math.min(3,this.pigBuff+1),this.addFloat("💗 +RM2",90,48,"#d93b54"),this.emitStruct()}getFrontCustomer(){return this.customers.find(t=>t.state==="queuing")??null}createPayment(t){const e=this.s.day===1&&this.dayServed===0,s=Math.random(),r=e||s<.42?"cash":s<.74?"qr":"trf";if(r==="cash"){const E=[10,20,30,40,50,60,80,100].find(q=>q>=t)??Math.ceil(t/10)*10;return{method:"cash",total:t,cashTendered:E,scam:"none",shownAmount:E,shownName:"STUPIAK'S PORK BURGER",shownStatus:"CASH",shownTime:this.timeLabel(),ref:"",checked:!0}}const a=(this.s.totalServed>=1||this.dayServed>=1)&&Math.random()<.34,o=["pending","short","wrong_name","old"],c=a?o[Math.floor(Math.random()*o.length)]:"none";let d=t,h="STUPIAK'S PORK BURGER",m="SUCCESSFUL",v=this.timeLabel();return c==="pending"?m="PENDING":c==="short"?d=t>=20?p(t/10):p(Math.max(2,t-10)):c==="wrong_name"?h=Math.random()<.5?"STUPID BURGER":"AH BENG CAFE":c==="old"&&(v="Yesterday 14:12"),{method:r,total:t,scam:c,shownAmount:d,shownName:h,shownStatus:m,shownTime:v,ref:`DN${Math.floor(1e5+Math.random()*899999)}`,checked:!1}}scanNextItem(){const t=this.getFrontCustomer();!t||t.bagged||(this.hasUpgrade("upg_cashier")?(t.scanned=t.basket.length,t.bagged=!0,f.scan(),f.poke()):(t.scanned=Math.min(t.basket.length,t.scanned+1),f.scan(),t.scanned>=t.basket.length&&(t.bagged=!0,f.poke())),this.changeGiven=0,this.emitStruct())}addChange(t){this.changeGiven=p(this.changeGiven+t),f.tick(Math.floor(this.changeGiven)),this.emitStruct()}clearChange(){this.changeGiven=0,f.plop(),this.emitStruct()}confirmCash(){const t=this.getFrontCustomer();if(!t||!t.bagged||!t.payment||t.payment.method!=="cash")return!1;const e=p((t.payment.cashTendered??t.payment.total)-t.payment.total);return Math.abs(this.changeGiven-e)>.01?(f.alert(),this.addFloat(`≠ ${u(e)}`,$,34,"#c93545"),!1):(this.finishCustomerPaid(t,0),!0)}checkQrPos(){const t=this.getFrontCustomer();!t||!t.payment||(t.payment.checked=!0,f.scan(),t.payment.scam!=="none"&&f.alert(),this.emitStruct())}catchScam(){const t=this.getFrontCustomer();!t||!t.payment||!t.payment.checked||t.payment.scam==="none"||(t.payment.scam="none",t.payment.shownAmount=t.payment.total,t.payment.shownName="STUPIAK'S PORK BURGER",t.payment.shownStatus="PAID",t.mood="caught",t.bubble="😅",this.dayScamCaught++,f.catchWin(),this.finishCustomerPaid(t,3))}confirmQr(){const t=this.getFrontCustomer();if(!t||!t.payment)return{scammed:!1};if(t.payment.scam!=="none")return this.dayScamMissed++,this.dayScamLost=p(this.dayScamLost+t.payment.total),this.dayServed++,this.dayItems+=t.basket.length,this.s.totalServed++,f.alert(),this.addFloat(`-${u(t.payment.total)} 😱`,$,28,"#c93545"),t.state="leaving",t.targetX=b-8,t.facing=-1,t.bubble="💨",this.changeGiven=0,this.save(),this.emitStruct(),{scammed:!0};const e=t.payment.checked?1:0;return this.finishCustomerPaid(t,e),{scammed:!1}}finishCustomerPaid(t,e){const s=t.payment.total;let r=p(t.basket.length*1+e);this.hasUpgrade("upg_xmas")&&(r=p(r*1.25)),this.pigBuff>0&&(r=p(r+2),this.pigBuff--),this.s.money=p(this.s.money+s+r),this.s.totalServed++,this.dayServed++,this.dayItems+=t.basket.length,this.dayRev=p(this.dayRev+s),this.dayTips=p(this.dayTips+r),f.cash(),this.addFloat(`+${u(s+r)}`,$,28,"#267a34"),t.state="leaving",t.targetX=b-8,t.facing=-1,t.mood!=="caught"&&(t.mood="delighted",t.bubble="❤️"),this.changeGiven=0,this.save(),this.emitStruct()}buyLicense(t){const e=S.find(s=>s.id===t);return!e||this.hasLicense(t)||this.s.money<e.cost?(f.alert(),!1):(this.s.money=p(this.s.money-e.cost),this.s.licenses.push(t),this.s.shelf[e.productId]=Math.min(g[e.productId].maxShelf,5),f.unlock(),this.save(),this.emitStruct(),!0)}buyUpgrade(t){const e=L.find(s=>s.id===t);return!e||this.hasUpgrade(t)||this.s.money<e.cost?(f.alert(),!1):(this.s.money=p(this.s.money-e.cost),this.s.upgrades.push(t),f.unlock(),this.save(),this.emitStruct(),!0)}closeDayEarly(){this.phase==="open"&&this.finishDay()}finishDay(){this.phase="summary",this.customers=[],this.summary={day:this.s.day,served:this.dayServed,itemsSold:this.dayItems,revenue:this.dayRev,tips:this.dayTips,cost:this.dayCost,scamCaught:this.dayScamCaught,scamMissed:this.dayScamMissed,scamLost:this.dayScamLost,net:p(this.dayRev+this.dayTips-this.dayCost)},f.receipt(),this.save(),this.emitStruct()}nextDay(){this.s.day++,this.summary=null,this.phase="shutter",this.save(),this.emitStruct()}spawnCustomer(){const t=this.unlockedProducts(),e=Math.min(3,1+Math.floor(Math.random()*(t.length>=3?3:2))),s=[];for(let h=0;h<e;h++)s.push(t[Math.floor(Math.random()*t.length)]);const r=g[s[0]],n=new Set(this.customers.map(h=>h.charIndex)),a=[0,1,2,3,4,5,6,7].filter(h=>!n.has(h)),o=a.length>0?a:[0,1,2,3,4,5,6,7],c=o[Math.floor(Math.random()*o.length)],d={id:this.nextId++,charIndex:c,x:b-4,targetX:y[r.fixture]+(Math.random()*6-3),facing:1,state:"browsing",wishlist:s,basket:[],timer:0,mood:"happy",bubble:"",scanned:0,bagged:!1};this.customers.push(d),f.bell(),this.emitStruct()}step(t){this.pigHappy>0&&(this.pigHappy=Math.max(0,this.pigHappy-t),this.pigHappy===0&&this.emitStruct());for(let a=this.floats.length-1;a>=0;a--)this.floats[a].age+=t,this.floats[a].age>1.35&&this.floats.splice(a,1);if(this.phase!=="open")return;if(this.dayTime+=t,this.hasUpgrade("upg_stocker")&&(this.stockerTimer+=t,this.stockerTimer>1.2)){this.stockerTimer=0;const a=R.find(o=>(this.s.crates[o]||0)>0&&(this.s.shelf[o]||0)<g[o].maxShelf);a&&this.restockOne(a,2)}const e=Math.min(5,3+Math.floor(this.s.day/2));this.dayTime<this.dayDuration&&this.customers.length<e&&(this.spawnTimer-=t,this.spawnTimer<=0&&(this.spawnCustomer(),this.spawnTimer=4.6+Math.random()*3));let s=!1;const r=this.customers.filter(a=>a.state==="to_queue"||a.state==="queuing");for(const a of this.customers)if(a.state==="browsing"){const o=a.targetX-a.x,c=16;Math.abs(o)<=c*t?(a.x=a.targetX,a.state="picking",a.timer=.65):(a.facing=o>=0?1:-1,a.x+=Math.sign(o)*c*t)}else if(a.state==="picking"){a.timer-=t;const o=a.wishlist[0];if(!o){a.state="to_queue",s=!0;continue}if((this.s.shelf[o]||0)>0){if(a.timer<=0)if(this.s.shelf[o]--,a.basket.push(o),a.wishlist.shift(),a.bubble="✨",f.plop(),s=!0,a.wishlist.length>0){const c=g[a.wishlist[0]];a.targetX=y[c.fixture]+(Math.random()*6-3),a.state="browsing"}else a.state="to_queue"}else if(a.mood="waiting",a.bubble=o.includes("Tea")?"🧋?":o==="mentaikoFries"?"🍟?":"🍔?",a.timer<-5.5){if(a.wishlist.shift(),a.mood="happy",a.bubble="",a.wishlist.length>0){const c=g[a.wishlist[0]];a.targetX=y[c.fixture]+(Math.random()*6-3),a.state="browsing"}else a.basket.length>0?a.state="to_queue":(a.state="leaving",a.targetX=b-8,a.facing=-1);s=!0}}else if(a.state==="to_queue"||a.state==="queuing"){const o=r.indexOf(a),c=$-o*7.2,d=c-a.x,h=17;if(Math.abs(d)<=h*t){if(a.x=c,a.facing=1,a.state!=="queuing"){a.state="queuing",a.mood="happy";const m=p(a.basket.reduce((v,T)=>v+g[T].price,0));a.payment=this.createPayment(m),a.bubble=a.payment.method==="cash"?"💵":"📱",s=!0}}else a.facing=d>=0?1:-1,a.x+=Math.sign(d)*h*t}else a.state==="leaving"&&(a.x-=20*t,a.facing=-1);const n=this.customers.length;if(this.customers=this.customers.filter(a=>a.state!=="leaving"||a.x>-8),this.customers.length!==n&&(s=!0),this.dayTime>=this.dayDuration&&this.customers.length===0){this.finishDay();return}s&&this.emitStruct()}}const i="#432d22";function B(l=!1){return`
  <svg viewBox="0 0 140 140" class="art-svg pig-svg">
    <ellipse cx="70" cy="126" rx="44" ry="9" fill="rgba(67,45,34,0.18)"/>
    <path d="M26 106 Q26 122 70 122 Q114 122 114 106 Q114 96 70 96 Q26 96 26 106 Z" fill="#f2b863" stroke="${i}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M24 98 Q36 90 48 98 Q60 90 70 98 Q82 90 94 98 Q106 90 116 98" fill="#77c966" stroke="${i}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M30 88 C28 56 46 44 70 44 C94 44 112 56 110 88 C110 103 92 106 70 106 C48 106 30 103 30 88 Z" fill="#fbc6cb" stroke="${i}" stroke-width="3.4" stroke-linejoin="round"/>
    <path d="M35 58 C24 46 28 38 43 46 Z" fill="#f7adb5" stroke="${i}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M105 58 C116 46 112 38 97 46 Z" fill="#f7adb5" stroke="${i}" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="48" cy="100" rx="8" ry="5.5" fill="#f7adb5" stroke="${i}" stroke-width="2.8"/>
    <ellipse cx="92" cy="100" rx="8" ry="5.5" fill="#f7adb5" stroke="${i}" stroke-width="2.8"/>
    <ellipse cx="43" cy="83" rx="8" ry="5" fill="#f58f9b" opacity="0.55"/>
    <ellipse cx="97" cy="83" rx="8" ry="5" fill="#f58f9b" opacity="0.55"/>
    <ellipse cx="70" cy="81" rx="15" ry="10.5" fill="#f7a3ad" stroke="${i}" stroke-width="2.8"/>
    <ellipse cx="64.5" cy="81" rx="2.6" ry="3.8" fill="${i}"/>
    <ellipse cx="75.5" cy="81" rx="2.6" ry="3.8" fill="${i}"/>
    ${l?`<path d="M47 71 Q53 64 59 71" fill="none" stroke="${i}" stroke-width="3.2" stroke-linecap="round"/>
           <path d="M81 71 Q87 64 93 71" fill="none" stroke="${i}" stroke-width="3.2" stroke-linecap="round"/>`:`<circle cx="53" cy="70" r="3.6" fill="${i}"/>
           <circle cx="87" cy="70" r="3.6" fill="${i}"/>
           <circle cx="51.8" cy="68.8" r="1.2" fill="#fff"/>
           <circle cx="85.8" cy="68.8" r="1.2" fill="#fff"/>`}
    <path d="M110 82 Q121 76 118 85 Q115 91 124 89" fill="none" stroke="${i}" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M44 48 C50 18 82 14 102 34 C94 38 92 44 96 48 Z" fill="#cf3544" stroke="${i}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M40 49 Q70 42 100 49 Q102 57 70 55 Q38 57 40 49 Z" fill="#fffaf0" stroke="${i}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="105" cy="36" r="8.5" fill="#fffaf0" stroke="${i}" stroke-width="3"/>
  </svg>`}const P=[{skin:"#fde0c8",hair:"#3d2d26",shirt:"#6b8e78",pants:"#4d596b",hairType:"short",glasses:!0},{skin:"#ffe4cf",hair:"#4f3428",shirt:"#c93f4c",pants:"#5b4a42",hairType:"bob",santaBeanie:!0},{skin:"#f6d2b4",hair:"#6b6664",shirt:"#e8b343",pants:"#4d596b",hairType:"uncle"},{skin:"#fcdcc2",hair:"#2f2726",shirt:"#9e3b49",pants:"#3c4352",hairType:"spiky",scarf:!0},{skin:"#ffe5d1",hair:"#4a332a",shirt:"#6fb3a0",pants:"#55687a",hairType:"ponytail"},{skin:"#f4cfb0",hair:"#2e2522",shirt:"#486588",pants:"#3e4652",hairType:"fade"},{skin:"#fae0c8",hair:"#5a4338",shirt:"#e07a68",pants:"#6b5448",hairType:"wavy",glasses:!0},{skin:"#ffe3cc",hair:"#8a5a36",shirt:"#d99b38",pants:"#4b5a69",hairType:"tousled",scarf:!0}];function O(l,t="happy",e=0){const s=P[l%P.length];let r="",n="";s.hairType==="bob"?(r=`<path d="M26 36 C22 60 26 70 36 70 L74 70 C84 70 88 60 84 36 Z" fill="${s.hair}" stroke="${i}" stroke-width="3"/>`,n=`<path d="M28 40 C32 18 78 18 82 40 C72 34 62 32 55 36 C46 32 36 34 28 40 Z" fill="${s.hair}" stroke="${i}" stroke-width="2.8"/>`):s.hairType==="ponytail"?(r=`<path d="M80 32 C96 32 98 54 88 64 C82 58 82 48 78 42 Z" fill="${s.hair}" stroke="${i}" stroke-width="2.8"/>`,n=`<path d="M28 40 C32 18 78 18 82 40 C70 32 40 32 28 40 Z" fill="${s.hair}" stroke="${i}" stroke-width="2.8"/>`):s.hairType==="wavy"?(r=`<path d="M24 38 C20 56 24 68 35 68 L75 68 C86 68 90 56 86 38 Z" fill="${s.hair}" stroke="${i}" stroke-width="3"/>`,n=`<path d="M26 40 C30 18 80 18 84 40 C72 30 40 30 26 40 Z" fill="${s.hair}" stroke="${i}" stroke-width="2.8"/>`):s.hairType==="spiky"?n=`<path d="M28 40 C28 24 40 14 48 21 L55 12 L62 21 C72 16 82 24 82 40 C70 30 40 30 28 40 Z" fill="${s.hair}" stroke="${i}" stroke-width="2.8" stroke-linejoin="round"/>`:n=`<path d="M28 40 C32 18 78 18 82 40 C70 31 40 31 28 40 Z" fill="${s.hair}" stroke="${i}" stroke-width="2.8"/>`;const a=t==="delighted"?`<path d="M41 48 Q45 43 49 48" fill="none" stroke="${i}" stroke-width="2.6" stroke-linecap="round"/>
         <path d="M61 48 Q65 43 69 48" fill="none" stroke="${i}" stroke-width="2.6" stroke-linecap="round"/>`:t==="caught"?`<circle cx="45" cy="48" r="2.4" fill="${i}"/>
           <circle cx="65" cy="48" r="2.4" fill="${i}"/>
           <path d="M40 41 L49 44 M70 41 L61 44" stroke="${i}" stroke-width="2.2" stroke-linecap="round"/>`:`<circle cx="45" cy="48" r="2.8" fill="${i}"/>
           <circle cx="65" cy="48" r="2.8" fill="${i}"/>
           <circle cx="44" cy="47" r="1" fill="#fff"/>
           <circle cx="64" cy="47" r="1" fill="#fff"/>`,o=t==="delighted"?`<path d="M49 56 Q55 63 61 56 Z" fill="#e56b6f" stroke="${i}" stroke-width="2.2"/>`:t==="caught"||t==="sad"?`<path d="M50 59 Q55 55 60 59" fill="none" stroke="${i}" stroke-width="2.4" stroke-linecap="round"/>`:`<path d="M50 56 Q55 61 60 56" fill="none" stroke="${i}" stroke-width="2.3" stroke-linecap="round"/>`,c=s.santaBeanie?`<path d="M33 28 C40 10 70 10 77 28 Z" fill="#cf3544" stroke="${i}" stroke-width="2.6"/>
       <rect x="30" y="25" width="50" height="8" rx="4" fill="#fffaf0" stroke="${i}" stroke-width="2.4"/>
       <circle cx="55" cy="10" r="5.5" fill="#fffaf0" stroke="${i}" stroke-width="2.4"/>`:"",d=e>0?`<g transform="translate(68, 86)">
          <path d="M0 10 L32 10 L28 28 L4 28 Z" fill="#cf3544" stroke="${i}" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M6 10 Q16 -2 26 10" fill="none" stroke="${i}" stroke-width="2.4"/>
          ${Array.from({length:Math.min(3,e)},(h,m)=>`<circle cx="${9+m*7}" cy="8" r="4.5" fill="${m%2===0?"#f5be62":"#7fc468"}" stroke="${i}" stroke-width="1.8"/>`).join("")}
         </g>`:"";return`
  <svg viewBox="0 0 112 146" class="art-svg walk-svg">
    <ellipse cx="55" cy="138" rx="28" ry="6" fill="rgba(67,45,34,0.18)"/>
    <!-- Little walking legs -->
    <g class="leg-l">
      <rect x="40" y="108" width="11" height="24" rx="5.5" fill="${s.pants}" stroke="${i}" stroke-width="2.8"/>
      <ellipse cx="45.5" cy="133" rx="7.5" ry="4.5" fill="#fff8eb" stroke="${i}" stroke-width="2.5"/>
    </g>
    <g class="leg-r">
      <rect x="59" y="108" width="11" height="24" rx="5.5" fill="${s.pants}" stroke="${i}" stroke-width="2.8"/>
      <ellipse cx="64.5" cy="133" rx="7.5" ry="4.5" fill="#fff8eb" stroke="${i}" stroke-width="2.5"/>
    </g>
    ${r}
    <!-- Cozy torso -->
    <path d="M31 114 C32 82 40 72 55 72 C70 72 78 82 79 114 Z" fill="${s.shirt}" stroke="${i}" stroke-width="3" stroke-linejoin="round"/>
    ${s.scarf?`<path d="M38 72 Q55 80 72 72 L73 82 Q55 89 37 82 Z" fill="#cf3e4c" stroke="${i}" stroke-width="2.4"/>`:""}
    <!-- Head -->
    <ellipse cx="55" cy="48" rx="24" ry="22" fill="${s.skin}" stroke="${i}" stroke-width="3"/>
    <ellipse cx="38" cy="54" rx="4.8" ry="2.8" fill="#f28d8d" opacity="${t==="caught"?.78:.45}"/>
    <ellipse cx="72" cy="54" rx="4.8" ry="2.8" fill="#f28d8d" opacity="${t==="caught"?.78:.45}"/>
    ${a}
    ${s.glasses?`<circle cx="45" cy="48" r="7.5" fill="none" stroke="${i}" stroke-width="2"/><circle cx="65" cy="48" r="7.5" fill="none" stroke="${i}" stroke-width="2"/><line x1="52.5" y1="48" x2="57.5" y2="48" stroke="${i}" stroke-width="2"/>`:""}
    ${o}
    ${n}
    ${c}
    ${d}
  </svg>`}function w(l){switch(l){case"classicBurger":return`
      <svg viewBox="0 0 64 64" class="art-svg">
        <path d="M12 44 Q12 52 32 52 Q52 52 52 44 Z" fill="#f2b862" stroke="${i}" stroke-width="2.8"/>
        <path d="M10 42 Q20 36 32 42 Q44 36 54 42" fill="#77c962" stroke="${i}" stroke-width="2.6" stroke-linecap="round"/>
        <rect x="11" y="32" width="42" height="10" rx="5" fill="#8f472d" stroke="${i}" stroke-width="2.8"/>
        <path d="M12 32 L52 32 L44 38 L32 33 L20 38 Z" fill="#ffc22e" stroke="${i}" stroke-width="2.2"/>
        <path d="M12 31 C12 14 52 14 52 31 Z" fill="#f5be62" stroke="${i}" stroke-width="2.8"/>
        <circle cx="26" cy="22" r="1.5" fill="#fff6d8"/><circle cx="36" cy="21" r="1.5" fill="#fff6d8"/>
      </svg>`;case"pineappleBurger":return`
      <svg viewBox="0 0 64 64" class="art-svg">
        <line x1="32" y1="16" x2="32" y2="6" stroke="#d9b27c" stroke-width="2.4"/>
        <circle cx="32" cy="7" r="5" fill="#f9c32c" stroke="${i}" stroke-width="1.8"/>
        <path d="M12 48 Q12 56 32 56 Q52 56 52 48 Z" fill="#f2b862" stroke="${i}" stroke-width="2.8"/>
        <path d="M10 46 Q20 40 32 46 Q44 40 54 46" fill="#77c962" stroke="${i}" stroke-width="2.5"/>
        <rect x="11" y="36" width="42" height="9" rx="4.5" fill="#8f472d" stroke="${i}" stroke-width="2.8"/>
        <rect x="13" y="30" width="38" height="6" rx="3" fill="#ffe161" stroke="${i}" stroke-width="2.2"/>
        <path d="M12 30 C12 15 52 15 52 30 Z" fill="#f5be62" stroke="${i}" stroke-width="2.8"/>
      </svg>`;case"doubleBurger":return`
      <svg viewBox="0 0 64 64" class="art-svg">
        <line x1="32" y1="14" x2="32" y2="5" stroke="#d9b27c" stroke-width="2.4"/>
        <circle cx="32" cy="6" r="5" fill="#fbc6cb" stroke="${i}" stroke-width="1.8"/>
        <path d="M12 52 Q12 59 32 59 Q52 59 52 52 Z" fill="#f2b862" stroke="${i}" stroke-width="2.6"/>
        <rect x="10" y="43" width="44" height="8" rx="4" fill="#8f472d" stroke="${i}" stroke-width="2.6"/>
        <rect x="12" y="38" width="40" height="5" rx="2" fill="#ffc22e" stroke="${i}" stroke-width="2"/>
        <rect x="10" y="30" width="44" height="8" rx="4" fill="#8f472d" stroke="${i}" stroke-width="2.6"/>
        <path d="M12 29 C12 14 52 14 52 29 Z" fill="#f5be62" stroke="${i}" stroke-width="2.6"/>
      </svg>`;case"thaiGreenTea":case"thaiMilkTea":return`
      <svg viewBox="0 0 64 64" class="art-svg">
        <path d="M36 6 L40 20" stroke="#cf3544" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M19 23 C19 11 45 11 45 23 Z" fill="#fffaf0" stroke="${i}" stroke-width="2.6"/>
        <path d="M19 23 L23 56 Q32 60 41 56 L45 23 Z" fill="${l==="thaiGreenTea"?"#7fc468":"#e9923d"}" stroke="${i}" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="32" cy="40" r="6" fill="#f9c32c" stroke="${i}" stroke-width="1.8"/>
      </svg>`;case"mentaikoFries":return`
      <svg viewBox="0 0 64 64" class="art-svg">
        <g fill="#f9c846" stroke="${i}" stroke-width="2.2">
          <rect x="18" y="12" width="6" height="24" rx="2" transform="rotate(-7 20 24)"/>
          <rect x="27" y="9" width="6" height="26" rx="2"/>
          <rect x="36" y="11" width="6" height="25" rx="2" transform="rotate(6 38 24)"/>
        </g>
        <path d="M19 25 Q26 19 32 25 Q39 19 45 25" fill="none" stroke="#ff914d" stroke-width="4" stroke-linecap="round"/>
        <path d="M15 29 L20 56 Q32 60 44 56 L49 29 Q32 34 15 29 Z" fill="#c93545" stroke="${i}" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="32" cy="44" r="5.5" fill="#f9c32c" stroke="${i}" stroke-width="1.8"/>
      </svg>`}}function G(l){return`
  <svg viewBox="0 0 90 96" class="art-svg">
    <path d="M28 24 C28 10 62 10 62 24" fill="none" stroke="${i}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M16 24 L74 24 L78 86 Q45 92 12 86 Z" fill="#e6be8a" stroke="${i}" stroke-width="3.2" stroke-linejoin="round"/>
    <circle cx="45" cy="54" r="15" fill="#f9c32c" stroke="${i}" stroke-width="2.6"/>
    <circle cx="45" cy="54" r="9" fill="#fbc6cb" stroke="${i}" stroke-width="2"/>
    <text x="45" y="80" text-anchor="middle" font-size="13" font-weight="900" fill="${i}">×${l}</text>
  </svg>`}function U(l=!0){return`
  <svg viewBox="0 0 110 150" class="art-svg tree-svg">
    <rect x="46" y="114" width="18" height="22" rx="4" fill="#9c623d" stroke="${i}" stroke-width="3"/>
    <ellipse cx="55" cy="137" rx="28" ry="6" fill="rgba(67,45,34,0.2)"/>
    <path d="M16 116 L55 58 L94 116 Z" fill="#447e54" stroke="${i}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M23 86 L55 38 L87 86 Z" fill="#529161" stroke="${i}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M31 58 L55 18 L79 58 Z" fill="#61a570" stroke="${i}" stroke-width="3.2" stroke-linejoin="round"/>
    <polygon points="55,4 59,13 69,14 61,20 63,30 55,25 47,30 49,20 41,14 51,13" fill="#ffd84d" stroke="${i}" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="44" cy="48" r="4.5" fill="#d9424f" stroke="${i}" stroke-width="2"/>
    <circle cx="65" cy="54" r="4.5" fill="${l?"#ffe370":"#e3c05b"}" stroke="${i}" stroke-width="2"/>
    <circle cx="38" cy="78" r="4.8" fill="${l?"#ffe370":"#e3c05b"}" stroke="${i}" stroke-width="2"/>
    <circle cx="68" cy="80" r="4.8" fill="#d9424f" stroke="${i}" stroke-width="2"/>
    <circle cx="52" cy="98" r="5" fill="#f7a3ad" stroke="${i}" stroke-width="2"/>
    <circle cx="76" cy="105" r="4.5" fill="${l?"#ffe370":"#e3c05b"}" stroke="${i}" stroke-width="2"/>
    <rect x="20" y="120" width="22" height="17" rx="3" fill="#d9424f" stroke="${i}" stroke-width="2.6"/>
    <line x1="31" y1="120" x2="31" y2="137" stroke="#ffd84d" stroke-width="3.5"/>
    <rect x="68" y="122" width="20" height="15" rx="3" fill="#f5be42" stroke="${i}" stroke-width="2.6"/>
    <line x1="78" y1="122" x2="78" y2="137" stroke="#c93545" stroke-width="3.5"/>
  </svg>`}function j(l){const t={50:{bg:"#59a8a6",stripe:"#3e8584",label:"RM50"},20:{bg:"#f2a44e",stripe:"#d6802b",label:"RM20"},10:{bg:"#e66c65",stripe:"#c44d47",label:"RM10"},5:{bg:"#79c47c",stripe:"#56a05a",label:"RM5"},1:{bg:"#6ca6d9",stripe:"#4980b3",label:"RM1"},.5:{bg:"#f7cf54",stripe:"#d9a726",label:"50¢"}},e=t[l]??t[1];return l<1?`<svg viewBox="0 0 60 60" class="art-svg"><circle cx="30" cy="30" r="24" fill="${e.bg}" stroke="${i}" stroke-width="3"/><text x="30" y="36" text-anchor="middle" font-size="16" font-weight="900" fill="${i}">${e.label}</text></svg>`:`<svg viewBox="0 0 92 48" class="art-svg"><rect x="3" y="3" width="86" height="42" rx="8" fill="${e.bg}" stroke="${i}" stroke-width="3"/><text x="46" y="30" text-anchor="middle" font-size="17" font-weight="900" fill="#fffaf0" stroke="${i}" stroke-width="0.7">${e.label}</text></svg>`}function Z(){return`<svg viewBox="0 0 28 28" class="coin-svg">
    <circle cx="14" cy="14" r="11.5" fill="#ffd44d" stroke="${i}" stroke-width="2.4"/>
    <circle cx="14" cy="14" r="7.5" fill="#f5b324" stroke="${i}" stroke-width="1.4" opacity="0.55"/>
    <text x="14" y="18.2" text-anchor="middle" font-size="11" font-weight="900" fill="${i}">RM</text>
  </svg>`}function x(l){return l==="order"?`<svg viewBox="0 0 40 40" class="dock-svg">
      <rect x="6" y="11" width="28" height="22" rx="5" fill="#d99a54" stroke="${i}" stroke-width="2.6"/>
      <path d="M6 17 H34" stroke="${i}" stroke-width="2.4"/>
      <rect x="16" y="11" width="8" height="10" fill="#f7dca4" stroke="${i}" stroke-width="2"/>
      <path d="M12 25 H28" stroke="#9e622b" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`:l==="menu"?`<svg viewBox="0 0 40 40" class="dock-svg">
      <rect x="8" y="6" width="24" height="28" rx="5" fill="#fff4d4" stroke="${i}" stroke-width="2.6"/>
      <circle cx="20" cy="16" r="5" fill="#f5be62" stroke="${i}" stroke-width="2"/>
      <path d="M14 25 H26 M14 29 H22" stroke="${i}" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`:l==="shop"?`<svg viewBox="0 0 40 40" class="dock-svg">
      <rect x="17" y="29" width="6" height="6" rx="1.5" fill="#9c623d" stroke="${i}" stroke-width="2.2"/>
      <path d="M8 29 L20 14 L32 29 Z" fill="#4f9460" stroke="${i}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M11 20 L20 8 L29 20 Z" fill="#63ad72" stroke="${i}" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="20" cy="7" r="3" fill="#ffd84d" stroke="${i}" stroke-width="1.8"/>
      <circle cx="17" cy="23" r="2.2" fill="#e04654"/>
      <circle cx="24" cy="25" r="2.2" fill="#ffe161"/>
    </svg>`:`<svg viewBox="0 0 40 40" class="dock-svg">
    <path d="M25 8 C16 9 11 16 12 24 C13 31 20 35 28 32 C22 31 19 25 20 19 C21 14 23 10 25 8 Z" fill="#ffd559" stroke="${i}" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="28" cy="14" r="2" fill="#ffd559" stroke="${i}" stroke-width="1.4"/>
  </svg>`}function _(l=!1){return`<svg viewBox="0 0 68 58" class="art-svg">
    <rect x="24" y="42" width="20" height="12" rx="3" fill="#4f5666" stroke="${i}" stroke-width="2.6"/>
    <rect x="6" y="8" width="56" height="36" rx="8" fill="#3a4252" stroke="${i}" stroke-width="2.8"/>
    <rect x="12" y="13" width="44" height="23" rx="4" fill="${l?"#fff1a8":"#89e09b"}" stroke="${i}" stroke-width="2"/>
    <text x="34" y="28" text-anchor="middle" font-size="10.5" font-weight="900" fill="${i}">${l?"CHECK!":"POS"}</text>
  </svg>`}function H(){return`<svg viewBox="0 0 42 52" class="art-svg">
    <rect x="8" y="44" width="26" height="6" rx="3" fill="#b87842" stroke="${i}" stroke-width="2.4"/>
    <rect x="5" y="4" width="32" height="41" rx="6" fill="#fffdf8" stroke="${i}" stroke-width="2.6"/>
    <rect x="5" y="4" width="32" height="11" rx="4" fill="#d92b66" stroke="${i}" stroke-width="2.2"/>
    <text x="21" y="12.2" text-anchor="middle" font-size="6.8" font-weight="900" fill="#fff">QR PAY</text>
    <rect x="12" y="20" width="6" height="6" fill="${i}" rx="1"/>
    <rect x="24" y="20" width="6" height="6" fill="${i}" rx="1"/>
    <rect x="12" y="32" width="6" height="6" fill="${i}" rx="1"/>
    <rect x="21" y="28" width="4" height="4" fill="${i}"/>
    <rect x="26" y="33" width="4" height="5" fill="${i}"/>
  </svg>`}class z{constructor(t,e){this.root=t,this.game=e,this.game.onStructChange(()=>this.render()),this.render(),this.bindGlobal()}root;game;modal="none";holdTimer=null;holdStep=0;portraitDismissed=!1;zh(){return this.game.s.lang==="zh"}t(t,e){return this.zh()?t:e}stopHold(){this.holdTimer!==null&&(clearInterval(this.holdTimer),this.holdTimer=null),this.holdStep=0}bindGlobal(){window.addEventListener("pointerup",()=>this.stopHold()),window.addEventListener("pointercancel",()=>this.stopHold()),window.addEventListener("blur",()=>{this.stopHold(),this.game.save()}),document.addEventListener("visibilitychange",()=>{this.stopHold(),this.game.save()}),window.addEventListener("pagehide",()=>this.game.save()),window.addEventListener("beforeunload",()=>this.game.save())}tickMotion(){const t=this.game,e=this.root.querySelector(".day-bar i");e&&(e.style.width=`${Math.min(100,Math.round(t.dayTime/t.dayDuration*100))}%`);const s=this.root.querySelector(".time-txt");s&&(s.textContent=t.timeLabel());const r=this.root.querySelector(".customers-layer");if(r){const a=new Set(t.customers.map(o=>String(o.id)));r.querySelectorAll(".shopper").forEach(o=>{a.has(o.dataset.cid)||o.remove()});for(const o of t.customers){let c=r.querySelector(`.shopper[data-cid="${o.id}"]`);const d=`${o.mood}:${o.basket.length}:${o.bubble}`;c||(c=document.createElement("div"),c.className="shopper",c.dataset.cid=String(o.id),r.append(c)),c.dataset.key!==d&&(c.dataset.key=d,c.innerHTML=`
            ${o.bubble?`<div class="shopper-bubble">${o.bubble}</div>`:""}
            <div class="body-wrap">${O(o.charIndex,o.mood,o.basket.length)}</div>
          `),c.style.left=`${o.x.toFixed(2)}%`;const h=o.state==="browsing"||o.state==="to_queue"||o.state==="leaving";c.classList.toggle("walking",h);const m=c.querySelector(".body-wrap");m&&(m.style.transform=`scaleX(${o.facing})`)}}const n=this.root.querySelector(".floats-layer");n&&(n.innerHTML=t.floats.map(a=>{const o=a.y-a.age*16,c=Math.max(0,1-a.age/1.35);return`<div class="float-pop" style="left:${a.x}%;top:${o}%;color:${a.color};opacity:${c.toFixed(2)}">${a.text}</div>`}).join(""))}renderGarland(){const t=this.game.hasUpgrade("upg_xmas");return`
    <svg class="garland" viewBox="0 0 1000 48" preserveAspectRatio="none">
      <path d="M-10 6 Q125 32 250 10 Q375 34 500 10 Q625 34 750 10 Q875 32 1010 6"
        fill="none" stroke="#366643" stroke-width="13" stroke-linecap="round"/>
      <path d="M-10 6 Q125 32 250 10 Q375 34 500 10 Q625 34 750 10 Q875 32 1010 6"
        fill="none" stroke="#4f8b5d" stroke-width="6" stroke-dasharray="10 10" stroke-linecap="round"/>
      ${[75,165,255,345,435,525,615,705,795,885,955].map((e,s)=>{const r=s%2===0?20:14,n=s%3===0?"#ffe36e":s%3===1?"#f25a65":"#fff5c2";return`<circle class="bulb" cx="${e}" cy="${r}" r="${t?5.5:4}" fill="${n}" stroke="#432d22" stroke-width="1.6"/>`}).join("")}
    </svg>`}renderShelfRow(t){const e=this.game,s=g[t];if(!e.hasLicense(s.licenseId)){const d=S.find(m=>m.id===s.licenseId),h=d?e.s.money>=d.cost:!1;return`
      <div class="shelf-row locked ${h?"can-unlock":""}" data-open-modal="licenses">
        <div class="lock-badge">
          <span>${h?"🔓":"🔒"}</span>
          <b>${d?`RM ${d.cost}`:""}</b>
        </div>
        <div class="lock-name">${this.t(s.nameZh,s.nameEn)}</div>
      </div>`}const n=e.s.shelf[t]||0,a=e.s.crates[t]||0,o=a>0&&n<s.maxShelf,c=Array.from({length:Math.min(n,6)},()=>`<div class="mini-item">${w(t)}</div>`).join("");return`
    <div class="shelf-row ${o?"can-fill":""} ${n===0?"empty-alert":""}"
         ${o?`data-hold-shelf="${t}"`:""}>
      <div class="shelf-meta">
        <span class="shelf-title">${this.t(s.nameZh,s.nameEn)}</span>
        ${o?`<span class="shelf-pill fill-glow">✋ +${a}</span>`:a===0&&n<s.maxShelf?`<button class="shelf-pill buy-quick" data-quick-buy="${t}">+📦 RM${s.crateCost}</button>`:`<span class="shelf-pill">${n}/${s.maxShelf}</span>`}
      </div>
      <div class="shelf-stage">
        <div class="shelf-items">${c}</div>
        <div class="shelf-ledge"><span class="price-tag">RM${s.price.toFixed(1)}</span></div>
      </div>
    </div>`}renderCheckoutTray(){const t=this.game,e=t.getFrontCustomer();if(!e||!e.payment)return"";const s=e.payment;if(!e.bagged)return`
      <div class="checkout-tray">
        <div class="tray-head">
          <span>🧾 ${this.t("扫描装袋","Scan & Bag")} (${e.scanned}/${e.basket.length})</span>
          <span>${u(s.total)}</span>
        </div>
        <div class="scan-row">
          <div class="scan-items">
            ${e.basket.map((n,a)=>`
                <button class="scan-item-btn ${a<e.scanned?"done":""}" data-scan-item ${a<e.scanned?"disabled":""}>
                  ${w(n)}
                </button>`).join("")}
          </div>
          <div class="bag-preview">${G(e.scanned)}</div>
        </div>
      </div>`;if(s.method==="cash"){const n=s.cashTendered??s.total,a=p(n-s.total),o=Math.abs(t.changeGiven-a)<.01;return`
      <div class="checkout-tray">
        <div class="tray-head">
          <span>💵 ${u(n)} → ${this.t("找零","Due")} <b style="color:#c93545">${u(a)}</b></span>
          <span class="given-pill ${o?"exact":""}">${o?"✓ ":""}${u(t.changeGiven)}</span>
        </div>
        <div class="mini-notes">
          ${[50,20,10,5,1,.5].map(c=>`<button class="mini-note-btn" data-add-change="${c}">${j(c)}</button>`).join("")}
        </div>
        <div class="tray-actions">
          <button class="act-btn cream" style="flex:0.45;" data-clear-change>↺</button>
          <button class="act-btn green" data-confirm-cash>✓ ${this.t("找零完成","Done")}</button>
        </div>
      </div>`}const r=t.hasUpgrade("upg_pos");return`
    <div class="checkout-tray">
      <div class="tray-head">
        <span>${s.method==="qr"?"📱 DuitNow QR":"🏦 Bank TRF"}</span>
        <span>${this.t("应收","Due")}: ${u(s.total)}</span>
      </div>
      <div class="mini-slip">
        <div class="amt" style="${s.checked&&r&&s.scam==="short"?"color:#c93545":""}">${u(s.shownAmount)}</div>
        <div class="srow ${s.checked&&r&&s.scam==="wrong_name"?"bad":""}">
          <span>To</span><span>${s.shownName}</span>
        </div>
        <div class="srow ${s.checked&&r&&s.scam==="pending"?"bad":""}">
          <span>Status</span><span>${s.shownStatus}</span>
        </div>
        <div class="srow ${s.checked&&r&&s.scam==="old"?"bad":""}">
          <span>Time</span><span>${s.shownTime}</span>
        </div>
      </div>
      ${s.checked?s.scam==="none"?`<div class="pos-mini-bar ok">✅ POS: ${u(s.total)} ARRIVED</div>`:`<div class="pos-mini-bar bad">❌ POS: ${this.t("未到账！有异常！","NOT RECEIVED!")}</div>`:""}
      <div class="tray-actions">
        ${s.checked?s.scam!=="none"?`<button class="act-btn red" data-catch-scam>🚨 ${this.t("逃单！提醒补付","Catch & Pay!")}</button>`:`<button class="act-btn green" data-confirm-qr>✓ ${this.t("确认收款 +RM1","Confirm +RM1")}</button>`:`<button class="act-btn" data-check-pos>🔍 ${this.t("核对POS","Check POS")}</button>
               <button class="act-btn cream" data-confirm-qr>✓ ${this.t("直接确认","Confirm")}</button>`}
      </div>
    </div>`}renderModal(){const t=this.game;if(t.phase==="summary"&&t.summary){const e=t.summary;return`
      <div class="modal-bg">
        <div class="modal-card" style="max-width:440px;">
          <div class="modal-head">
            <span>🧾 Day ${e.day}</span>
            <span style="display:inline-flex;align-items:center;gap:5px;">${Z()}${u(t.s.money)}</span>
          </div>
          <div class="modal-body">
            <div class="receipt-box">
              <h3>STUPIAK’S PORK BURGER</h3>
              <div class="rc-row"><span>${this.t("顾客数","Shoppers")}</span><span>${e.served}</span></div>
              <div class="rc-row"><span>${this.t("售出件数","Items")}</span><span>${e.itemsSold}</span></div>
              <div class="rc-row"><span>${this.t("营业额","Sales")}</span><span>+${u(e.revenue)}</span></div>
              <div class="rc-row"><span>${this.t("小费","Tips")}</span><span>+${u(e.tips)}</span></div>
              <div class="rc-row"><span>${this.t("进货","Stock")}</span><span>-${u(e.cost)}</span></div>
              ${e.scamCaught>0?`<div class="rc-row" style="color:#267a34"><span>🛡️ ${this.t("识破逃单","Scams Caught")}</span><span>${e.scamCaught}</span></div>`:""}
              ${e.scamMissed>0?`<div class="rc-row" style="color:#c93545"><span>😱 ${this.t("逃单漏账","Unpaid Loss")}</span><span>-${u(e.scamLost)}</span></div>`:""}
              <div class="rc-row tot"><span>${this.t("净赚","Net")}</span><span>${e.net>=0?"+":""}${u(e.net)}</span></div>
            </div>
            <div style="display:flex;gap:8px;margin-top:12px;">
              <button class="act-btn cream" data-open-modal="licenses">📜 ${this.t("许可证","Licenses")}</button>
              <button class="act-btn green" data-next-day>☀️ Day ${e.day+1}</button>
            </div>
          </div>
        </div>
      </div>`}return this.modal==="order"?`
      <div class="modal-bg" data-close-bg>
        <div class="modal-card">
          <div class="modal-head">
            <span>📦 ${this.t("进货清单","Order Stock")}</span>
            <button class="icon-btn" style="width:30px;height:30px;" data-open-modal="none">✕</button>
          </div>
          <div class="modal-body">
            <div class="grid-2">
              ${t.unlockedProducts().map(e=>{const s=g[e],r=t.s.shelf[e]||0,n=t.s.crates[e]||0;return`
                  <div class="item-card">
                    <div class="ic">${w(e)}</div>
                    <div class="info">
                      <b>${this.t(s.nameZh,s.nameEn)}</b>
                      <small>${r}/${s.maxShelf} · 📦 ${n}</small>
                    </div>
                    <button class="act-btn" style="flex:0 0 auto;padding:6px 10px;" data-buy-crate="${e}" ${t.s.money<s.crateCost?"disabled":""}>
                      +${s.crateSize} · RM${s.crateCost}
                    </button>
                  </div>`}).join("")}
            </div>
          </div>
        </div>
      </div>`:this.modal==="licenses"?`
      <div class="modal-bg" data-close-bg>
        <div class="modal-card">
          <div class="modal-head">
            <span>📜 ${this.t("菜单许可证","Licenses")}</span>
            <button class="icon-btn" style="width:30px;height:30px;" data-open-modal="none">✕</button>
          </div>
          <div class="modal-body">
            <div class="grid-2">
              ${S.map(e=>{const s=t.hasLicense(e.id),r=g[e.productId];return`
                <div class="item-card ${s?"owned":""}">
                  <div class="ic">${w(e.productId)}</div>
                  <div class="info">
                    <b>${this.t(e.nameZh,e.nameEn)}</b>
                    <small>${u(r.price)} / pc</small>
                  </div>
                  <button class="act-btn ${s?"cream":"green"}" style="flex:0 0 auto;padding:6px 10px;" data-buy-lic="${e.id}" ${s||t.s.money<e.cost?"disabled":""}>
                    ${s?"✓":`RM${e.cost}`}
                  </button>
                </div>`}).join("")}
            </div>
          </div>
        </div>
      </div>`:this.modal==="upgrades"?`
      <div class="modal-bg" data-close-bg>
        <div class="modal-card">
          <div class="modal-head">
            <span>🎄 ${this.t("设备与圣诞装修","Shop & Staff")}</span>
            <button class="icon-btn" style="width:30px;height:30px;" data-open-modal="none">✕</button>
          </div>
          <div class="modal-body">
            <div class="grid-2">
              ${L.map(e=>{const s=t.hasUpgrade(e.id);return`
                <div class="item-card ${s?"owned":""}">
                  <div class="ic">${e.icon}</div>
                  <div class="info">
                    <b>${this.t(e.nameZh,e.nameEn)}</b>
                    <small>${this.t(e.tagZh,e.tagEn)}</small>
                  </div>
                  <button class="act-btn ${s?"cream":"green"}" style="flex:0 0 auto;padding:6px 10px;" data-buy-upg="${e.id}" ${s||t.s.money<e.cost?"disabled":""}>
                    ${s?"✓":`RM${e.cost}`}
                  </button>
                </div>`}).join("")}
            </div>
          </div>
        </div>
      </div>`:this.modal==="settings"?`
      <div class="modal-bg" data-close-bg>
        <div class="modal-card" style="max-width:360px;">
          <div class="modal-head">
            <span>⚙️ ${this.t("设置","Settings")}</span>
            <button class="icon-btn" style="width:30px;height:30px;" data-open-modal="none">✕</button>
          </div>
          <div class="modal-body" style="display:flex;flex-direction:column;gap:10px;">
            <button class="act-btn cream" data-toggle-lang>${this.zh()?"English":"中文"}</button>
            <button class="act-btn cream" data-toggle-sound>${t.s.sound?"🔊 Sound ON":"🔇 Sound OFF"}</button>
            <button class="act-btn red" data-reset-save>🗑️ ${this.t("重置本机存档","Reset Save")}</button>
          </div>
        </div>
      </div>`:""}render(){const t=this.game,e=t.totalCrates(),s=S.some(a=>!t.hasLicense(a.id)&&t.s.money>=a.cost),r=L.some(a=>!t.hasUpgrade(a.id)&&t.s.money>=a.cost),n=t.dayTime/t.dayDuration>.66?"evening":t.dayTime/t.dayDuration>.3?"noon":"morning";this.root.innerHTML=`
    <div class="portrait-tip ${this.portraitDismissed?"dismissed":""}">
      <div class="phone-icon">📱</div>
      <h3 style="margin:0;">${this.t("横屏游玩体验更好","Rotate to Landscape")}</h3>
      <button class="act-btn" style="flex:0;" data-dismiss-portrait>${this.t("继续","OK")}</button>
    </div>

    <div class="stage-wrap">
      <div class="stage">
        ${this.renderGarland()}

        <header class="topbar">
          <div class="hud-row">
            <div class="pill">🎄 Day ${t.s.day} · <span class="time-txt">${t.timeLabel()}</span>
              <div class="day-bar"><i style="width:${Math.min(100,Math.round(t.dayTime/t.dayDuration*100))}%"></i></div>
            </div>
          </div>
          <div class="hud-row">
            <div class="pill money">${Z()}<span>${u(t.s.money)}</span></div>
            <button class="icon-btn" data-toggle-lang>${this.zh()?"EN":"中"}</button>
            <button class="icon-btn" data-toggle-sound>${t.s.sound?"🔊":"🔇"}</button>
            <button class="icon-btn" data-open-modal="settings">⚙️</button>
          </div>
        </header>

        <main class="shop-floor">
          <!-- Warm Ceiling Pendant Lamps -->
          <div class="pendant-lamps">
            <div class="lamp" style="left:21%;"><i></i></div>
            <div class="lamp" style="left:40.5%;"><i></i></div>
            <div class="lamp" style="left:60%;"><i></i></div>
          </div>

          <!-- Outside Holiday Street Window -->
          <div class="back-window ${n}">
            <svg style="position:absolute;inset:0;width:100%;height:100%;" viewBox="0 0 560 150" preserveAspectRatio="none">
              <rect x="0" y="122" width="560" height="30" fill="#ebe5da"/>
              <!-- Cozy snowy shop houses -->
              <rect x="20" y="56" width="94" height="68" rx="6" fill="#ecc99d" stroke="#5b4335" stroke-width="2.5"/>
              <path d="M14 60 L67 28 L120 60 Z" fill="#c95b53" stroke="#5b4335" stroke-width="2.5"/>
              <path d="M16 58 L67 28 L118 58 Q92 50 67 56 Q42 50 16 58 Z" fill="#fffaf0" opacity="0.9"/>
              <rect x="38" y="74" width="22" height="22" rx="3" fill="#ffe899" stroke="#5b4335" stroke-width="2"/>
              <rect x="72" y="74" width="22" height="22" rx="3" fill="#ffe899" stroke="#5b4335" stroke-width="2"/>

              <rect x="155" y="68" width="110" height="56" rx="6" fill="#f0d9b5" stroke="#5b4335" stroke-width="2.5"/>
              <path d="M150 70 Q210 60 270 70 L270 77 Q210 71 150 77 Z" fill="#fffaf0" stroke="#5b4335" stroke-width="1.6"/>
              <rect x="174" y="84" width="26" height="20" rx="3" fill="#fff0b3" stroke="#5b4335" stroke-width="2"/>
              <rect x="218" y="84" width="26" height="20" rx="3" fill="#fff0b3" stroke="#5b4335" stroke-width="2"/>

              <!-- Snowy pine tree outside -->
              <polygon points="315,64 295,112 335,112" fill="#528c61" stroke="#5b4335" stroke-width="2.2" stroke-linejoin="round"/>
              <polygon points="315,64 303,88 327,88" fill="#fffaf0" opacity="0.88"/>
              <rect x="311" y="112" width="8" height="12" fill="#8b5a38"/>

              <rect x="366" y="48" width="144" height="76" rx="6" fill="#e6b898" stroke="#5b4335" stroke-width="2.5"/>
              <path d="M360 52 L438 20 L516 52 Z" fill="#4f7b60" stroke="#5b4335" stroke-width="2.5"/>
              <path d="M362 50 L438 20 L514 50 Q474 42 438 48 Q402 42 362 50 Z" fill="#fffaf0" opacity="0.9"/>
              <rect x="390" y="72" width="28" height="26" rx="3" fill="#ffe899" stroke="#5b4335" stroke-width="2"/>
              <rect x="444" y="72" width="28" height="26" rx="3" fill="#ffe899" stroke="#5b4335" stroke-width="2"/>
            </svg>
            <div class="window-snow"></div>
            <div class="window-snow slow"></div>
          </div>

          <!-- Brand & Real Formula Wall Plaque -->
          <div class="wall-sign">
            <img src="./brand.jpg" alt="Stupiak's" />
            <div>
              <b>${this.t("阿笨的猪堡店","STUPIAK’S")}</b>
              <span>100% PURE PORK · 猪里脊黄金肥瘦</span>
            </div>
          </div>

          <!-- Entrance Glass Door + Welcome Mat -->
          <div class="shop-door">
            <div class="door-sign">OPEN</div>
            <div class="door-handle"></div>
          </div>
          <div class="welcome-mat">WELCOME</div>

          <!-- Fixture 1: Burger Warmer (Classic & Signature Pineapple) -->
          <div class="fixture warmer" style="left:12.5%;">
            <div class="fixture-head">🔥 ${this.t("现煎猪堡热柜","PORK BURGERS")}</div>
            ${this.renderShelfRow("classicBurger")}
            ${this.renderShelfRow("pineappleBurger")}
            <div class="fixture-glass"></div>
          </div>

          <!-- Fixture 2: Chilled Thai Tea Fridge -->
          <div class="fixture fridge" style="left:32%;">
            <div class="fixture-head">❄️ ${this.t("冰饮冷藏柜","ICED TEAS")}</div>
            ${this.renderShelfRow("thaiGreenTea")}
            ${this.renderShelfRow("thaiMilkTea")}
            <div class="fixture-glass"></div>
          </div>

          <!-- Fixture 3: Hot Fries & Double Burger Warmer -->
          <div class="fixture warmer right-warm" style="left:51.5%;">
            <div class="fixture-head">🍟 ${this.t("明太子脆薯 & 双层","FRIES & DOUBLE")}</div>
            ${this.renderShelfRow("mentaikoFries")}
            ${this.renderShelfRow("doubleBurger")}
            <div class="fixture-glass"></div>
          </div>

          <!-- Cozy Christmas Tree -->
          <div class="corner-tree">${U(t.hasUpgrade("upg_xmas"))}</div>

          <!-- Floor Planks -->
          <div class="floor-planks"></div>

          <!-- Live Walking Customers Layer -->
          <div class="customers-layer"></div>

          <!-- Right Checkout Counter + QR Stand + Stupiak's Santa Piggy! -->
          ${(()=>{const a=t.getFrontCustomer(),o=!!(a&&a.bagged&&a.payment&&a.payment.method!=="cash"&&!a.payment.checked);return`
            <div class="checkout-desk">
              <div class="desk-top-items">
                <button class="desk-pos ${o?"pulse-check":""}" ${o?"data-check-pos":""}>
                  ${_(o)}
                </button>
                <div class="desk-qr">${H()}</div>
                <button class="desk-pig ${t.pigHappy>0?"happy":""}" data-pet-pig>
                  ${B(t.pigHappy>0)}
                </button>
              </div>
              <div class="desk-plaque">STUPIAK’S · 100% PORK</div>
            </div>`})()}

          <!-- Compact In-Scene Scan & Checkout Tray -->
          ${this.renderCheckoutTray()}

          <!-- Floating +RM / -RM / 💗 Popups -->
          <div class="floats-layer"></div>

          <!-- Bottom Fresh Today Square Icon Dock -->
          <nav class="fresh-dock">
            <button class="sq-btn ${this.modal==="order"?"active":""}" data-open-modal="order">
              ${x("order")}<span>${this.t("进货","Stock")}</span>
              ${e>0?`<i class="sq-badge">${e}</i>`:""}
            </button>
            <button class="sq-btn ${this.modal==="licenses"?"active":""}" data-open-modal="licenses">
              ${x("menu")}<span>${this.t("菜单","Menu")}</span>
              ${s?'<i class="sq-dot"></i>':""}
            </button>
            <button class="sq-btn ${this.modal==="upgrades"?"active":""}" data-open-modal="upgrades">
              ${x("shop")}<span>${this.t("升级","Shop")}</span>
              ${r?'<i class="sq-dot"></i>':""}
            </button>
            ${t.phase==="open"?`<button class="sq-btn" data-close-day>${x("close")}<span>${this.t("打烊","Close")}</span></button>`:""}
          </nav>
        </main>

        <!-- Morning Rolling Shutter -->
        ${t.phase==="shutter"?`<div class="shutter">
                ${this.renderGarland()}
                <div class="shutter-box">
                  <div class="shutter-brand">
                    <img src="./brand.jpg" alt="Stupiak's" />
                    <div class="pig">${B(!0)}</div>
                  </div>
                  <h1>${this.t("阿笨的猪堡店","Stupiak’s Pork Burger")}</h1>
                  <div class="sub">🎄 Day ${t.s.day} · 100% Pure Pork</div>
                  <button class="act-btn green" style="padding:11px 30px;font-size:15px;" data-open-day>
                    ${this.t("开店营业","OPEN SHOP")}
                  </button>
                </div>
              </div>`:""}

        ${this.renderModal()}
      </div>
    </div>`,this.bindDOM(),this.tickMotion()}bindDOM(){const t=e=>this.root.querySelectorAll(e);t("[data-dismiss-portrait]").forEach(e=>e.addEventListener("click",()=>{this.portraitDismissed=!0,this.render()})),t("[data-open-day]").forEach(e=>e.addEventListener("click",()=>this.game.openDay())),t("[data-close-day]").forEach(e=>e.addEventListener("click",()=>this.game.closeDayEarly())),t("[data-next-day]").forEach(e=>e.addEventListener("click",()=>{this.modal="none",this.game.nextDay()})),t("[data-open-modal]").forEach(e=>e.addEventListener("click",s=>{s.stopPropagation(),this.stopHold(),this.modal=e.dataset.openModal||"none",this.render()})),t("[data-close-bg]").forEach(e=>e.addEventListener("click",s=>{s.target===e&&(this.modal="none",this.render())})),t("[data-hold-shelf]").forEach(e=>{const s=e.dataset.holdShelf;e.addEventListener("pointerdown",r=>{r.target.closest("button")||(r.preventDefault(),this.stopHold(),this.holdStep=0,this.game.restockOne(s,this.holdStep++)&&(this.holdTimer=window.setInterval(()=>{this.game.restockOne(s,this.holdStep++)||this.stopHold()},145)))})}),t("[data-quick-buy]").forEach(e=>e.addEventListener("click",s=>{s.stopPropagation(),this.game.buyCrate(e.dataset.quickBuy)})),t("[data-buy-crate]").forEach(e=>e.addEventListener("click",()=>this.game.buyCrate(e.dataset.buyCrate))),t("[data-buy-lic]").forEach(e=>e.addEventListener("click",()=>this.game.buyLicense(e.dataset.buyLic))),t("[data-buy-upg]").forEach(e=>e.addEventListener("click",()=>this.game.buyUpgrade(e.dataset.buyUpg))),t("[data-pet-pig]").forEach(e=>e.addEventListener("click",()=>this.game.petPig())),t("[data-scan-item]").forEach(e=>e.addEventListener("click",()=>this.game.scanNextItem())),t("[data-add-change]").forEach(e=>e.addEventListener("click",()=>this.game.addChange(Number(e.dataset.addChange)))),t("[data-clear-change]").forEach(e=>e.addEventListener("click",()=>this.game.clearChange())),t("[data-confirm-cash]").forEach(e=>e.addEventListener("click",()=>this.game.confirmCash())),t("[data-check-pos]").forEach(e=>e.addEventListener("click",()=>this.game.checkQrPos())),t("[data-catch-scam]").forEach(e=>e.addEventListener("click",()=>this.game.catchScam())),t("[data-confirm-qr]").forEach(e=>e.addEventListener("click",()=>this.game.confirmQr())),t("[data-toggle-lang]").forEach(e=>e.addEventListener("click",()=>{this.game.s.lang=this.game.s.lang==="zh"?"en":"zh",this.game.save(),this.render()})),t("[data-toggle-sound]").forEach(e=>e.addEventListener("click",()=>{this.game.s.sound=!this.game.s.sound,f.enabled=this.game.s.sound,f.enabled&&f.tick(4),this.game.save(),this.render()})),t("[data-reset-save]").forEach(e=>e.addEventListener("click",()=>{window.confirm(this.t("确定重置本机存档？","Reset local save?"))&&(this.modal="none",this.game.resetSave())}))}}const N=document.getElementById("root"),I=new A,K=new z(N,I);let Q=performance.now();function F(l){requestAnimationFrame(F);const t=Math.min(.1,(l-Q)/1e3);Q=l,I.step(t),K.tickMotion()}requestAnimationFrame(F);"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>{});
