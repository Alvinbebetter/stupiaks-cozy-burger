(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();class Rc{ctx=null;enabled=!0;ensure(){if(!this.enabled)return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}tone(t,e,n,i="sine",r=.08,a=0){const o=this.ensure();if(!o)return;const l=o.currentTime+a,c=o.createOscillator(),h=o.createGain();c.type=i,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(Math.max(40,e),l+n),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(r,l+.012),h.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(h),h.connect(o.destination),c.start(l),c.stop(l+n+.02)}noise(t,e=.04,n=2200){const i=this.ensure();if(!i)return;const r=Math.floor(i.sampleRate*t),a=i.createBuffer(1,r,i.sampleRate),o=a.getChannelData(0);for(let f=0;f<r;f++)o[f]=(Math.random()*2-1)*(1-f/r);const l=i.createBufferSource();l.buffer=a;const c=i.createBiquadFilter();c.type="bandpass",c.frequency.value=n;const h=i.createGain();h.gain.setValueAtTime(e,i.currentTime),h.gain.exponentialRampToValueAtTime(1e-4,i.currentTime+t),l.connect(c),c.connect(h),h.connect(i.destination),l.start()}tick(t=0){const e=[440,493.88,523.25,587.33,659.25,698.46,783.99,880],n=e[t%e.length];this.tone(n,n*1.12,.085,"triangle",.08)}bell(){this.tone(1046.5,1046.5,.36,"sine",.07,0),this.tone(1318.5,1318.5,.45,"sine",.06,.11)}shutter(){this.noise(.32,.06,850),this.tone(240,420,.25,"triangle",.05)}sizzle(){this.noise(.28,.055,3600),this.tone(280,190,.08,"sine",.04)}flip(){this.tone(360,620,.1,"triangle",.08),this.noise(.14,.035,3200)}plop(){this.tone(310,480,.09,"sine",.09)}squirt(){this.tone(420,740,.14,"sine",.06),this.noise(.12,.025,1600)}poke(){this.tone(660,1180,.11,"triangle",.09)}pour(){this.tone(520,840,.12,"sine",.05),this.noise(.18,.03,2400)}cash(){this.tone(987.77,987.77,.12,"triangle",.08,0),this.tone(1318.5,1318.5,.34,"sine",.09,.09),this.tone(1975.5,1975.5,.24,"sine",.04,.12)}scan(){this.tone(1480,1480,.09,"square",.045)}alert(){this.tone(320,220,.16,"sawtooth",.06,0),this.tone(250,170,.22,"sawtooth",.06,.16)}catchWin(){this.tone(587.33,587.33,.1,"triangle",.08,0),this.tone(783.99,783.99,.1,"triangle",.08,.09),this.tone(1174.66,1174.66,.24,"triangle",.09,.18)}pig(){this.tone(360,540,.08,"triangle",.07,0),this.tone(420,620,.1,"triangle",.07,.09)}unlock(){[523.25,659.25,783.99,1046.5].forEach((t,e)=>this.tone(t,t*1.02,.22,"triangle",.08,e*.08))}receipt(){for(let t=0;t<4;t++)this.tone(260+t*25,220,.04,"square",.02,t*.06)}}const st=new Rc,hn={signaturePork:{id:"signaturePork",nameZh:"招牌菠萝猪堡",nameEn:"Signature Pork",price:19.9,unlockCost:0,patties:1,needsCheese:!0,needsPineapple:!0,needsEgg:!1,sauce:"houseMayo",img:"./assets/food_burger.png"},sweetChilliPork:{id:"sweetChilliPork",nameZh:"甜辣煎蛋猪堡",nameEn:"Sweet Chilli Pork",price:22.9,unlockCost:55,patties:1,needsCheese:!0,needsPineapple:!1,needsEgg:!0,sauce:"sweetChilli",img:"./assets/food_burger.png"},doublePork:{id:"doublePork",nameZh:"双层厚猪堡",nameEn:"Double Pork",price:27.9,unlockCost:95,patties:2,needsCheese:!0,needsPineapple:!0,needsEgg:!1,sauce:"houseMayo",img:"./assets/food_burger.png"}},ir=["signaturePork","sweetChilliPork","doublePork"],Pn={mentaikoFries:{id:"mentaikoFries",nameZh:"明太子脆薯",nameEn:"Mentaiko Fries",price:18.9,unlockCost:0,ingredient:"fries",img:"./assets/food_fries.png"},cheesyBoom:{id:"cheesyBoom",nameZh:"芝士猪球",nameEn:"Cheesy Pork Boom",price:19.9,unlockCost:65,ingredient:"porkPatty",img:"./assets/food_boom.png"}},sr=["mentaikoFries","cheesyBoom"],Yi={thaiGreenTea:{id:"thaiGreenTea",nameZh:"泰式冰绿茶",nameEn:"Thai Iced Green Tea",price:6.5,liquidColor:"#63b86c",foamColor:"#f7f3e6"},icedLemonTea:{id:"icedLemonTea",nameZh:"手标冰柠茶",nameEn:"Iced Lemon Tea",price:5.9,liquidColor:"#c96d28",foamColor:"#ffe57f"}},Ki=["thaiGreenTea","icedLemonTea"],Al=[{id:"porkPatty",nameZh:"纯猪里脊肉饼",nameEn:"Pork Patties",qty:8,cost:34,img:"./assets/food_patty.png"},{id:"bun",nameZh:"芝麻布里欧包",nameEn:"Brioche Buns",qty:10,cost:16,img:"./assets/food_bun.png"},{id:"lettuce",nameZh:"鲜脆珊瑚生菜",nameEn:"Crisp Lettuce",qty:12,cost:11,img:"./assets/food_burger.png"},{id:"cheese",nameZh:"浓郁车打芝士",nameEn:"Cheddar Slices",qty:10,cost:14,img:"./assets/food_cheese.png"},{id:"pineapple",nameZh:"焦糖烤菠萝圈",nameEn:"Pineapple Rings",qty:10,cost:14,img:"./assets/food_pineapple.png"},{id:"egg",nameZh:"农场太阳煎蛋",nameEn:"Farm Eggs",qty:8,cost:12,img:"./assets/food_egg.png"},{id:"fries",nameZh:"粗切鲜炸薯条",nameEn:"Fresh Cut Fries",qty:8,cost:22,img:"./assets/food_fries.png"},{id:"teaCup",nameZh:"现萃冰茶原料杯",nameEn:"Iced Tea Cups",qty:10,cost:15,img:"./assets/food_boom.png"}],Cc={smk_girl:[{zh:"陈嘉欣",en:"Jia Xin"},{zh:"林小敏",en:"Xiao Min"},{zh:"黄芷晴",en:"Zhi Qing"}],smk_boy:[{zh:"张俊杰",en:"Jun Jie"},{zh:"刘子轩",en:"Zi Xuan"},{zh:"王伟伦",en:"Wei Lun"}],uncle:[{zh:"林叔",en:"Uncle Lim"},{zh:"黄伯",en:"Uncle Wong"},{zh:"陈哥",en:"Bro Tan"}],office_lady:[{zh:"阿May",en:"May Ling"},{zh:"周小姐",en:"Ms. Chew"},{zh:"吴佩珊",en:"Pei Shan"}],college_guy:[{zh:"阿豪",en:"Ah Hao"},{zh:"Kelvin",en:"Kelvin"},{zh:"郑凯文",en:"Kai Wen"}],xmas_girl:[{zh:"Chloe",en:"Chloe"},{zh:"李思思",en:"Si Si"},{zh:"Rachel",en:"Rachel"}],rider_green:[{zh:"骑手阿杰",en:"Rider Jay"},{zh:"骑手阿明",en:"Rider Ming"}],rider_pink:[{zh:"骑手小雯",en:"Rider Wen"},{zh:"骑手阿康",en:"Rider Kang"}]},ri=[{id:"v_rm2",kind:"voucher",labelZh:"RM 2 猪堡抵用券",labelEn:"RM 2 Burger Voucher",shortZh:"RM2 抵用券",shortEn:"RM2 OFF",color:"#d9434e",textColor:"#fffdf6",voucherTitleZh:"RM 2 招牌猪堡现金抵用券",voucherTitleEn:"RM 2 OFF Any Pork Burger",voucherDescZh:"到店点任意阿笨猪堡立减 RM 2（满 RM 19 可用 · 堂食外带通用）",voucherDescEn:"RM 2 off any handcrafted Stupiak's Pork Burger (min spend RM 19).",voucherBadge:"RM 2 OFF"},{id:"c_rm25",kind:"cash",labelZh:"经营资金 +RM 25",labelEn:"Shop Fund +RM 25",shortZh:"+RM 25",shortEn:"+RM 25",color:"#fff3d6",textColor:"#4a2f20",cashAmount:25},{id:"v_cheese",kind:"voucher",labelZh:"免费加车打芝士券",labelEn:"Free Extra Cheese",shortZh:"免费加芝士",shortEn:"FREE CHEESE",color:"#f2a922",textColor:"#432816",voucherTitleZh:"免费升级浓郁车打芝士片券",voucherTitleEn:"Free Extra Cheddar Cheese Slice",voucherDescZh:"到店购买任意猪堡，免费加赠浓郁车打芝士一片",voucherDescEn:"Free melted cheddar slice upgrade with any burger purchase.",voucherBadge:"FREE CHEESE"},{id:"c_tip",kind:"tipBoost",labelZh:"秘制酱人气加成",labelEn:"Sauce Tip Boost",shortZh:"小费翻倍",shortEn:"2X TIPS",color:"#57b579",textColor:"#ffffff",cashAmount:15},{id:"v_fries3",kind:"voucher",labelZh:"明太子脆薯减 RM3",labelEn:"RM 3 OFF Fries",shortZh:"脆薯减RM3",shortEn:"FRIES -RM3",color:"#e66c37",textColor:"#fffdf6",voucherTitleZh:"人气明太子脆薯立减 RM 3 券",voucherTitleEn:"RM 3 OFF Mentaiko Coated Fries",voucherDescZh:"搭配任意汉堡加购明太子脆薯立减 RM 3",voucherDescEn:"Save RM 3 on freshly torched Mentaiko Coated Fries with any burger.",voucherBadge:"FRIES -RM3"},{id:"c_rm40",kind:"cash",labelZh:"店长红包 +RM 40",labelEn:"Bonus +RM 40",shortZh:"+RM 40",shortEn:"+RM 40",color:"#fff3d6",textColor:"#4a2f20",cashAmount:40},{id:"v_pineapple",kind:"voucher",labelZh:"免费焦糖烤菠萝券",labelEn:"Free Grilled Pineapple",shortZh:"免费烤菠萝",shortEn:"FREE PINE",color:"#7c58c4",textColor:"#ffffff",voucherTitleZh:"免费加焦糖烤菠萝圈体验券",voucherTitleEn:"Free Caramelized Pineapple Topping",voucherDescZh:"到店点任意猪堡免费加一块阿笨灵魂焦糖烤菠萝",voucherDescEn:"Add a juicy caramelized pineapple ring to any burger for free.",voucherBadge:"FREE TOPPING"},{id:"v_rm5_duo",kind:"voucher",labelZh:"熟客双人减 RM 5 券",labelEn:"RM 5 Duo Voucher",shortZh:"双人减RM5",shortEn:"RM5 DUO",color:"#c72c41",textColor:"#ffe999",voucherTitleZh:"熟客专享 · 双人猪堡套餐立减 RM 5 券",voucherTitleEn:"RM 5 OFF Twin Burger Combo",voucherDescZh:"双人同行满 RM 45 立减 RM 5（Royal Richmond Square 门店出示核销）",voucherDescEn:"RM 5 off orders RM 45+ at Stupiak's Royal Richmond Square Kuching.",voucherBadge:"RM 5 OFF"}];function Rl(s){const t=[{kind:"serve_total",titleZh:"新客首单：亲手出餐 1 份猪堡",titleEn:"First Order: Serve 1 Pork Burger",target:1,cashReward:15},{kind:"fry_sides",titleZh:"现炸人气王：炸制售出 2 份脆薯小食",titleEn:"Crispy Hit: Fry & Serve 2 Sides",target:2,cashReward:22},{kind:"delivery_sealed",titleZh:"严实打包：封口送出 1 单骑手外卖",titleEn:"Seal & Pack: Complete 1 Delivery Bag",target:1,cashReward:25},{kind:"five_star",titleZh:"五星口碑：收获 3 条五星好评",titleEn:"5-Star Reputation: Earn 3 5★ Reviews",target:3,cashReward:30},{kind:"regular_served",titleZh:"熟客回流：招待 2 位回头熟客",titleEn:"Loyal Regulars: Serve 2 Returning Guests",target:2,cashReward:35}];if(s<t.length)return{index:s,progress:0,...t[s]};const e=s-t.length;return{index:s,kind:e%2===0?"serve_total":"five_star",titleZh:e%2===0?`爆单店长：再服务 ${3+e%3} 位顾客`:"口碑狂飙：再拿 3 条五星好评",titleEn:e%2===0?`Busy Grill: Serve ${3+e%3} More Guests`:"Top Rated: Earn 3 More 5★ Reviews",progress:0,target:3+e%2,cashReward:35}}const Pc=["阿笨","笨笨","波波","肉丸","胖胖","团子"],Lc=["Stupiak","Benben","Bobo","Mochi","Chubby","Truffle"];function Bi(){return{version:7,lang:"zh",sound:!0,piggyName:"阿笨",namedPiggy:!1,day:1,money:120,rating:4.9,totalServed:0,stock:{porkPatty:10,bun:10,lettuce:12,cheese:10,pineapple:10,egg:8,fries:8,teaCup:10},unlockedRecipes:["signaturePork"],unlockedSides:["mentaikoFries"],reviews:[{id:1,day:1,authorZh:"古晋吃货团",authorEn:"Kuching Foodie",archetype:"college_guy",isRegular:!0,visitCount:2,stars:5,textZh:"Royal Richmond Square 必吃纯猪肉汉堡！焦糖烤菠萝配秘制白酱超多汁！",textEn:"Best 100% pork burger in Kuching! Juicy patty + grilled pineapple is unbeatable!",orderTagZh:"招牌菠萝猪堡",orderTagEn:"Signature Pork"}],regulars:[],spinTokens:1,totalSpins:0,vouchers:[],quest:Rl(0),tipBoostDays:0,soldCounts:{signaturePork:0,sweetChilliPork:0,doublePork:0,mentaikoFries:0,cheesyBoom:0,thaiGreenTea:0,icedLemonTea:0},pendingCrates:[]}}const ks=[{seatX:6.85,seatZ:.45,tableX:6.85,tableZ:-.6},{seatX:6.85,seatZ:2.85,tableX:6.85,tableZ:1.8}],rr="stupiaks.fresh3d.v7";function ee(s){return Math.round(s*10)/10}function le(s){return`RM ${s.toFixed(2)}`}function di(){return{bunBottom:!1,lettuce:!1,patties:0,seasonedPatties:0,cheeseCount:0,pineapple:!1,egg:!1,sauce:null,bunTop:!1,fryerTarget:null,fryerStage:"idle",fryerProgress:0,sideReady:void 0,drinkTarget:null,drinkStage:"idle",drinkProgress:0,drinkReady:void 0,packStage:"open",bounceAnim:0,sauceAnim:0}}function Dc(s){return s<=20?{tendered:20,bills:[20]}:s<=30?{tendered:30,bills:[20,10]}:s<=40?{tendered:40,bills:[20,20]}:s<=50?{tendered:50,bills:[50]}:s<=60?{tendered:60,bills:[50,10]}:s<=70?{tendered:70,bills:[50,20]}:{tendered:100,bills:[50,50]}}function go(s="STP"){const t="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let e="",n="";for(let i=0;i<4;i++)e+=t[Math.floor(Math.random()*t.length)];for(let i=0;i<2;i++)n+=t[Math.floor(Math.random()*t.length)];return`${s}-${e}-${n}`}class Ic{s;screen="splash";station="exterior";shopState="prep";splashAge=0;loadingPct=0;showPiggyNaming=!1;dayTime=0;dayDuration=125;customers=[];nextCustomerId=1;orderSeq=101;spawnTimer=1;patties=[];nextPattyId=1;assembly=di();dayServed=0;dayDineIn=0;dayDelivery=0;dayRev=0;daySupplyCost=0;dayErrors=0;dayStarSum=0;dayStarCount=0;dayNewRegulars=0;summary=null;floats=[];floatId=1;toast=null;petCooldown=0;spiceShakeAnim=0;drawerHintDenom=null;onTriggerVan;onTriggerPiggyHop;listeners=new Set;constructor(){this.s=this.load(),st.enabled=this.s.sound}onChange(t){return this.listeners.add(t),()=>this.listeners.delete(t)}emit(){for(const t of this.listeners)t()}load(){try{const t=localStorage.getItem(rr);if(!t)return Bi();const e=JSON.parse(t);if(e.version!==7||!e.stock)return Bi();const n=Bi();return{...n,...e,stock:{...n.stock,...e.stock},reviews:Array.isArray(e.reviews)?e.reviews:n.reviews,regulars:Array.isArray(e.regulars)?e.regulars:[],vouchers:Array.isArray(e.vouchers)?e.vouchers:[],quest:e.quest??n.quest,soldCounts:{...n.soldCounts,...e.soldCounts??{}},pendingCrates:Array.isArray(e.pendingCrates)?e.pendingCrates:[]}}catch{return Bi()}}save(){try{localStorage.setItem(rr,JSON.stringify(this.s))}catch{}}setLang(t){this.s.lang=t,st.tick(3),this.save(),this.emit()}toggleSound(){this.s.sound=!this.s.sound,st.enabled=this.s.sound,this.s.sound&&st.tick(4),this.save(),this.emit()}resetSave(){localStorage.removeItem(rr),this.s=Bi(),st.enabled=this.s.sound,this.customers=[],this.patties=[],this.assembly=di(),this.shopState="prep",this.summary=null,this.screen="exterior",this.station="exterior",this.save(),this.emit()}zh(){return this.s.lang==="zh"}t(t,e){return this.zh()?t:e}pushFloat(t,e="#2c7a36"){this.floats.push({id:this.floatId++,text:t,color:e,age:0})}showToast(t,e="ok"){this.toast={text:t,kind:e,ttl:2.3},this.emit()}timeLabel(){if(this.shopState==="prep")return this.t("准备中","PREP");const t=Math.floor(660+Math.min(1,this.dayTime/this.dayDuration)*10*60),e=Math.floor(t/60),n=t%60,i=e>=12?"PM":"AM";return`${e>12?e-12:e}:${String(n).padStart(2,"0")} ${i}`}enterShopFromExterior(){st.shutter(),this.screen="play",this.station="overview",this.shopState="prep",this.customers=[],this.patties=[],this.assembly=di(),this.s.namedPiggy||(this.showPiggyNaming=!0),this.emit()}confirmPiggyName(t){const e=t.trim().slice(0,12);this.s.piggyName=e||(this.zh()?"阿笨":"Stupiak"),this.s.namedPiggy=!0,this.showPiggyNaming=!1,st.pig(),this.onTriggerPiggyHop?.(),this.save(),this.emit()}openDoorsForBusiness(){this.shopState==="prep"&&(this.shopState="open",this.dayTime=0,this.spawnTimer=.7,this.dayServed=0,this.dayDineIn=0,this.dayDelivery=0,this.dayRev=0,this.daySupplyCost=0,this.dayErrors=0,this.dayStarSum=0,this.dayStarCount=0,this.dayNewRegulars=0,this.summary=null,st.bell(),this.emit())}setStation(t){this.screen==="play"&&this.station!==t&&(this.station=t,st.tick(2),this.emit())}petPiggy(){st.pig(),this.onTriggerPiggyHop?.(),this.petCooldown<=0&&(this.s.money=ee(this.s.money+1),this.petCooldown=5,this.pushFloat("+RM 1.00","#d93b60"),this.save(),this.emit())}getCounterCustomer(){return this.customers.find(t=>t.phase==="ordering"||t.phase==="paying")??null}advanceQuest(t,e=1){this.s.quest.kind===t&&(this.s.quest.progress>=this.s.quest.target||(this.s.quest.progress=Math.min(this.s.quest.target,this.s.quest.progress+e),this.s.quest.progress>=this.s.quest.target&&(st.unlock(),this.showToast(this.t("目标达成！点击左上角领幸运转盘","Goal Met! Claim Lucky Spin"),"ok")),this.save()))}claimQuestReward(){if(this.s.quest.progress<this.s.quest.target)return!1;const t=this.s.quest.cashReward;return this.s.money=ee(this.s.money+t),this.s.spinTokens+=1,this.pushFloat(`+${le(t)} · +1`,"#d98218"),this.s.quest=Rl(this.s.quest.index+1),st.unlock(),this.save(),this.emit(),!0}pickWheelWinnerIndex(){if(this.s.spinTokens<=0)return-1;this.s.spinTokens-=1,this.s.totalSpins+=1;const t=ri.map((n,i)=>n.kind==="voucher"?i:-1).filter(n=>n>=0);let e;return this.s.totalSpins<=2||Math.random()<.65?e=t[Math.floor(Math.random()*t.length)]:e=Math.floor(Math.random()*ri.length),this.save(),e}commitWheelPrize(t){if(t.kind==="cash"&&t.cashAmount)return this.s.money=ee(this.s.money+t.cashAmount),this.pushFloat(`+${le(t.cashAmount)}`,"#2c7a36"),this.save(),this.emit(),null;if(t.kind==="tipBoost")return this.s.tipBoostDays+=2,t.cashAmount&&(this.s.money=ee(this.s.money+t.cashAmount)),this.pushFloat(this.t("小费加成已激活！","2x Tips Active!"),"#2c7a36"),this.save(),this.emit(),null;const e=new Date,n=`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`,i={id:`${Date.now()}_${Math.random().toString(36).slice(2,6)}`,code:go("STP"),titleZh:t.voucherTitleZh??t.labelZh,titleEn:t.voucherTitleEn??t.labelEn,descZh:t.voucherDescZh??"",descEn:t.voucherDescEn??"",badgeText:t.voucherBadge??"VOUCHER",accentColor:t.color,wonAt:n,redeemed:!1};return this.s.vouchers.unshift(i),this.pushFloat(this.t("获得阿笨门店礼券！","Store Voucher Won!"),"#d93b60"),this.save(),this.emit(),i}redeemStoreVoucher(t){const e=this.s.vouchers.find(i=>i.id===t);if(!e||e.redeemed)return;e.redeemed=!0;const n=new Date;e.redeemedAt=`${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}`,st.cash(),this.save(),this.emit()}spawnCustomer(){if(this.customers.some(g=>g.phase==="entering"||g.phase==="ordering"||g.phase==="paying"))return;const e=this.dayServed>0&&Math.random()<.36,n=["smk_girl","smk_boy","uncle","office_lady","college_guy","xmas_girl"],i=["rider_green","rider_pink"],r=!e&&this.s.regulars.length>0&&Math.random()<.45;let a,o,l,c=!1,h=1,f,u;if(r){const g=this.s.regulars[Math.floor(Math.random()*this.s.regulars.length)];a=g.archetype,o=g.nameZh,l=g.nameEn,c=!0,h=g.visits+1,f=g.id,u=this.s.unlockedRecipes.includes(g.favBurger)?g.favBurger:void 0}else{a=e?i[Math.floor(Math.random()*i.length)]:n[Math.floor(Math.random()*n.length)];const g=Cc[a],S=g[Math.floor(Math.random()*g.length)];o=S.zh,l=S.en}const d=u??this.s.unlockedRecipes[Math.floor(Math.random()*this.s.unlockedRecipes.length)]??"signaturePork",v=c&&Math.random()<.45,p=this.s.unlockedSides.length>0&&(this.dayServed===1||Math.random()<.56)?this.s.unlockedSides[Math.floor(Math.random()*this.s.unlockedSides.length)]:void 0,_=this.dayServed>=1&&Math.random()<.5?Ki[Math.floor(Math.random()*Ki.length)]:void 0,w=ee(hn[d].price+(v?2.5:0)+(p?Pn[p].price:0)+(_?Yi[_].price:0)),A={code:`#A${this.orderSeq++}`,burger:d,extraCheese:v,side:p,drink:_,service:e?"delivery":"dinein",total:w},T=e?64:74;this.customers.push({id:this.nextCustomerId++,archetype:a,nameZh:o,nameEn:l,isRegular:c,visitCount:h,regularId:f,service:A.service,phase:"entering",order:A,patience:1,maxPatienceSec:T,x:0,z:-5.4,targetX:-2.25,targetZ:-1.05,rotY:0,eatTimer:0,seatIndex:-1,hasFood:!1,seasonedBonus:!1}),st.bell(),this.emit()}orderSupply(t){const e=Al.find(n=>n.id===t);return e?this.s.money<e.cost?(st.alert(),this.showToast(this.t("经营资金不足","Low RM"),"warn"),!1):(this.s.money=ee(this.s.money-e.cost),this.daySupplyCost=ee(this.daySupplyCost+e.cost),st.cash(),this.onTriggerVan?.(),this.station==="overview"?(this.s.pendingCrates.push({id:t,qty:e.qty,nameZh:e.nameZh,nameEn:e.nameEn}),this.pushFloat(this.t("货箱已送达门口木托盘！","Crate delivered to pallet!"),"#c76c16")):(this.s.stock[t]=(this.s.stock[t]||0)+e.qty,this.pushFloat(`+${e.qty} ${this.zh()?e.nameZh:e.nameEn}`,"#c76c16")),this.save(),this.emit(),!0):!1}unpackPalletCrate(){if(this.s.pendingCrates.length===0)return;const t=this.s.pendingCrates.shift();this.s.stock[t.id]=(this.s.stock[t.id]||0)+t.qty,st.plop(),this.pushFloat(`+${t.qty} ${this.zh()?t.nameZh:t.nameEn}`,"#2c7a36"),this.save(),this.emit()}handleKitchenTap(t){if(!(this.assembly.packStage!=="open"&&t!=="pack")){if(t==="bun"){if(this.assembly.bunBottom)this.assembly.patties>0&&!this.assembly.bunTop?(this.assembly.bunTop=!0,this.assembly.bounceAnim=1,st.poke(),this.emit()):st.tick(1);else{if((this.s.stock.bun||0)<=0){st.alert(),this.showToast(this.t("面包用完啦，快打开手机进货","Out of Buns! Order in Phone"),"warn");return}this.s.stock.bun--,this.assembly.bunBottom=!0,this.assembly.bounceAnim=1,st.plop(),this.save(),this.emit()}return}if(t==="lettuce"){if(!this.assembly.bunBottom){this.showToast(this.t("请先放底层汉堡面包","Place Bottom Bun First"),"warn"),st.tick(0);return}if(this.assembly.lettuce||this.assembly.bunTop)return;if((this.s.stock.lettuce||0)<=0){st.alert(),this.showToast(this.t("生菜缺货，请手机补货","Out of Lettuce!"),"warn");return}this.s.stock.lettuce--,this.assembly.lettuce=!0,this.assembly.bounceAnim=1,st.plop(),this.save(),this.emit();return}if(t==="patty"){this.dropPatty();return}if(t==="spice"){if(this.patties.length===0){st.tick(0);return}let e=!1;for(const n of this.patties)n.seasoned||(n.seasoned=!0,e=!0);this.spiceShakeAnim=1,e?(st.sizzle(),this.pushFloat(this.t("秘制黑椒提香","Secret Spice!"),"#c77816")):st.tick(4),this.emit();return}if(t==="cheese"){if(!this.assembly.bunBottom||this.assembly.bunTop||this.assembly.cheeseCount>=2)return;if((this.s.stock.cheese||0)<=0){st.alert(),this.showToast(this.t("芝士片缺货","No Cheddar!"),"warn");return}this.s.stock.cheese--,this.assembly.cheeseCount++,this.assembly.bounceAnim=1,st.plop(),this.save(),this.emit();return}if(t==="pineapple"){if(!this.assembly.bunBottom||this.assembly.bunTop||this.assembly.pineapple)return;if((this.s.stock.pineapple||0)<=0){st.alert(),this.showToast(this.t("烤菠萝缺货","No Pineapple!"),"warn");return}this.s.stock.pineapple--,this.assembly.pineapple=!0,this.assembly.bounceAnim=1,st.plop(),this.save(),this.emit();return}if(t==="egg"){if(!this.assembly.bunBottom||this.assembly.bunTop||this.assembly.egg)return;if((this.s.stock.egg||0)<=0){st.alert(),this.showToast(this.t("鸡蛋缺货","No Eggs!"),"warn");return}this.s.stock.egg--,this.assembly.egg=!0,this.assembly.bounceAnim=1,st.plop(),this.save(),this.emit();return}if(t==="sauce_mayo"||t==="sauce_chilli"){if(!this.assembly.bunBottom||this.assembly.bunTop)return;const e=t==="sauce_mayo"?"houseMayo":"sweetChilli";this.assembly.sauce=e,this.assembly.sauceAnim=1,this.assembly.bounceAnim=.8,st.squirt(),this.emit();return}if(t==="fryer"){this.interactFryer(!1);return}if(t==="mentaiko"){this.interactFryer(!0);return}if(t==="drink"){this.interactDrinkDispenser();return}t==="pack"&&this.advancePackagingOrServe()}}dropPatty(){if((this.s.stock.porkPatty||0)<=0)return st.alert(),this.showToast(this.t("缺纯猪里脊肉饼，请手机进货","Out of Pork Patties!"),"warn"),!1;const t=new Set(this.patties.map(n=>n.slot)),e=[0,1,2,3].find(n=>!t.has(n));return e===void 0?!1:(this.s.stock.porkPatty--,this.patties.push({id:this.nextPattyId++,slot:e,sideA:0,sideB:0,seasoned:!1,flipped:!1,flipAnim:0,dropAnim:.01}),st.sizzle(),this.save(),this.emit(),!0)}interactPatty(t){const e=this.patties.findIndex(i=>i.id===t);if(e<0)return;const n=this.patties[e];if(!(n.dropAnim<.9)){if(n.sideA>1.28||n.sideB>1.28){this.patties.splice(e,1),st.alert(),this.showToast(this.t("肉饼煎焦已丢弃","Burnt Patty Cleared"),"warn"),this.emit();return}if(!n.flipped){if(n.sideA<.55){st.tick(1);return}n.flipped=!0,n.flipAnim=.01,st.flip(),this.emit();return}if(n.sideB>=.68){if(!this.assembly.bunBottom){if((this.s.stock.bun||0)<=0){st.alert(),this.showToast(this.t("请先补货汉堡面包","No Buns!"),"warn");return}this.s.stock.bun--,this.assembly.bunBottom=!0}if(this.assembly.bunTop||this.assembly.patties>=2)return;this.assembly.patties++,n.seasoned&&this.assembly.seasonedPatties++,this.assembly.bounceAnim=1,this.patties.splice(e,1),st.plop(),this.save(),this.emit()}else st.tick(1)}}interactFryer(t){const n=this.getCounterCustomer()?.order.side??this.s.unlockedSides[0]??"mentaikoFries";if(this.assembly.fryerStage==="idle"&&!t){const i=Pn[n];if((this.s.stock[i.ingredient]||0)<=0){st.alert(),this.showToast(this.t("炸物原料不足，请进货","Out of Fries Stock!"),"warn");return}this.s.stock[i.ingredient]--,this.assembly.fryerTarget=n,this.assembly.fryerStage="frying",this.assembly.fryerProgress=.02,st.sizzle(),this.save(),this.emit();return}this.assembly.fryerStage==="fried_plain"?(this.assembly.fryerStage="ready",this.assembly.sideReady=this.assembly.fryerTarget??n,this.assembly.bounceAnim=.9,st.squirt(),this.emit()):st.tick(2)}interactDrinkDispenser(){if(this.assembly.drinkStage!=="idle")return;const e=this.getCounterCustomer()?.order.drink??"thaiGreenTea";if((this.s.stock.teaCup||0)<=0){st.alert(),this.showToast(this.t("冰茶杯缺货，请进货","Out of Tea Cups!"),"warn");return}this.s.stock.teaCup--,this.assembly.drinkTarget=e,this.assembly.drinkStage="pouring",this.assembly.drinkProgress=.02,st.pour(),this.save(),this.emit()}clearAssembly(){this.assembly=di(),st.tick(0),this.emit()}isFoodCraftedForCustomer(t){const e=hn[t.order.burger],n=e.needsCheese?t.order.extraCheese?2:1:0;return!(!this.assembly.bunBottom||!this.assembly.bunTop||!this.assembly.lettuce||this.assembly.patties<e.patties||this.assembly.cheeseCount<n||e.needsPineapple&&!this.assembly.pineapple||e.needsEgg&&!this.assembly.egg||this.assembly.sauce!==e.sauce||t.order.side&&this.assembly.sideReady!==t.order.side||t.order.drink&&this.assembly.drinkReady!==t.order.drink)}isOrderReadyToHandOver(t){return this.isFoodCraftedForCustomer(t)?t.service==="delivery"?this.assembly.packStage==="sealed_delivery":!0:!1}advancePackagingOrServe(){const t=this.getCounterCustomer();if(t){if(!this.isFoodCraftedForCustomer(t)){st.alert(),this.showToast(this.t("请按顶部订单图标补齐汉堡/酱汁/配餐","Complete all order items first!"),"warn");return}if(t.service==="dinein"){this.assembly.packStage="on_tray",st.plop(),this.serveBuiltOrder();return}if(this.assembly.packStage==="open"){this.assembly.packStage="wrapped_box",this.assembly.bounceAnim=1,st.flip(),this.emit();return}if(this.assembly.packStage==="wrapped_box"){this.assembly.packStage="in_bag",this.assembly.bounceAnim=1,st.shutter(),this.emit();return}this.assembly.packStage==="in_bag"&&(this.assembly.packStage="sealed_delivery",this.assembly.bounceAnim=1,st.poke(),this.advanceQuest("delivery_sealed",1),this.serveBuiltOrder())}}getNextHighlightKey(){const t=this.getCounterCustomer();if(!t||this.station!=="kitchen")return null;const e=hn[t.order.burger],n=e.needsCheese?t.order.extraCheese?2:1:0;return this.assembly.bunBottom?this.assembly.lettuce?this.assembly.patties<e.patties&&this.patties.length===0?"tray_patty":this.patties.some(i=>!i.seasoned&&i.dropAnim>=.9)?"tray_spice":t.order.side&&this.assembly.fryerStage==="idle"?"tray_fryer":this.assembly.fryerStage==="fried_plain"?"tray_mentaiko":t.order.drink&&this.assembly.drinkStage==="idle"?"tray_drink":this.assembly.patties<e.patties?null:this.assembly.cheeseCount<n?"tray_cheese":e.needsPineapple&&!this.assembly.pineapple?"tray_pineapple":e.needsEgg&&!this.assembly.egg?"tray_egg":this.assembly.sauce!==e.sauce?e.sauce==="houseMayo"?"tray_sauce_mayo":"tray_sauce_chilli":this.assembly.bunTop?t.order.side&&!this.assembly.sideReady||t.order.drink&&!this.assembly.drinkReady?null:"tray_pack":"tray_bun":"tray_lettuce":"tray_bun"}serveBuiltOrder(){const t=this.getCounterCustomer();if(!t||!this.isFoodCraftedForCustomer(t)){st.alert();return}if(t.service==="delivery"&&this.assembly.packStage!=="sealed_delivery"){this.advancePackagingOrServe();return}t.seasonedBonus=this.assembly.seasonedPatties>0,t.phase="paying";const e=Math.random(),n=this.s.day===1&&this.dayServed===0?"cash":t.service==="delivery"?"qr":e<.45?"cash":e<.8?"qr":"card";let i,r,a;if(n==="cash"){const o=Dc(t.order.total);i=o.tendered,r=o.bills}else if(n==="qr"){const o=!t.isRegular&&this.dayServed>=1&&Math.random()<.34;let l="none",c=t.order.total,h="✓ 已到账 · Successful",f="✓ Successful Transfer",u=`今天 ${this.timeLabel()}`,d=`Today ${this.timeLabel()}`;if(o){const v=Math.random();v<.45?(l="underpaid",c=ee(Math.max(1.9,Number((t.order.total/10).toFixed(2))))):v<.78?(l="pending",h="! 处理中 · Pending (未扣款)",f="! Pending (Unpaid)"):(l="old_date",u="2025-11-14 · 历史旧截图",d="14 Nov 2025 · Old Screenshot")}a={flaw:l,shownAmount:c,statusTextZh:h,statusTextEn:f,timeTextZh:u,timeTextEn:d,refCode:go("DNW"),retried:!1}}t.payment={method:n,total:t.order.total,cashTendered:i,cashBills:r,cashTaken:!1,changeGiven:0,givenDenoms:[],keypadInput:"",qrReceipt:a},this.station="cashier",st.bell(),this.emit()}takeCustomerCashBill(){const t=this.getCounterCustomer();!t?.payment||t.payment.method!=="cash"||t.payment.cashTaken||(t.payment.cashTaken=!0,this.station="drawer",st.shutter(),this.emit())}addDrawerDenom(t){const e=this.getCounterCustomer();!e?.payment||e.payment.method!=="cash"||!e.payment.cashTaken||(e.payment.changeGiven=ee(e.payment.changeGiven+t),e.payment.givenDenoms.push(t),e.payment.feedback=void 0,this.drawerHintDenom=null,st.tick(3),this.emit())}requestDrawerHint(){const t=this.getCounterCustomer();if(!t?.payment||t.payment.method!=="cash")return;const e=ee((t.payment.cashTendered??t.payment.total)-t.payment.total),n=ee(e-t.payment.changeGiven);if(n<-.01){this.drawerHintDenom="undo",st.tick(1),this.emit();return}const i=[50,20,10,5,1,.5,.2,.1];this.drawerHintDenom=i.find(r=>r<=n+.001)??null,st.tick(5),this.emit()}undoLastDrawerDenom(){const t=this.getCounterCustomer();if(!t?.payment||t.payment.method!=="cash"||t.payment.givenDenoms.length===0)return;const e=t.payment.givenDenoms.pop();t.payment.changeGiven=Math.max(0,ee(t.payment.changeGiven-e)),t.payment.feedback=void 0,this.drawerHintDenom=null,st.tick(1),this.emit()}clearDrawerChange(){const t=this.getCounterCustomer();!t?.payment||t.payment.method!=="cash"||(t.payment.changeGiven=0,t.payment.givenDenoms=[],t.payment.feedback=void 0,st.tick(0),this.emit())}confirmCashCheckout(){const t=this.getCounterCustomer();if(!t?.payment||t.payment.method!=="cash")return;const e=t.payment,n=ee((e.cashTendered??e.total)-e.total),i=ee(e.changeGiven-n);if(i<-.01){st.alert(),this.dayErrors++,e.feedback={text:this.t(`少找了 ${le(Math.abs(i))}`,`Short ${le(Math.abs(i))}`),kind:"warn"},this.emit();return}if(i>.01){st.alert(),this.dayErrors++,this.completeOrder(t,Math.max(0,ee(e.total-i)),`-${le(i)}`,!0);return}this.completeOrder(t,e.total,void 0,!1)}verifyQrPayment(t){const e=this.getCounterCustomer();if(!e?.payment||e.payment.method!=="qr"||!e.payment.qrReceipt)return;const n=e.payment.qrReceipt;if(t){if(n.flaw==="none")st.scan(),this.completeOrder(e,e.payment.total,void 0,!1);else{st.alert(),this.dayErrors++;const i=n.flaw==="underpaid"?n.shownAmount:0,r=ee(e.payment.total-i);this.showToast(this.t(`未核验截图被逃单！损失 ${le(r)}`,`Missed fake QR! Lost ${le(r)}`),"warn"),this.completeOrder(e,i,`逃单 -${le(r)}`,!0)}return}n.flaw!=="none"?(st.catchWin(),n.flaw="none",n.shownAmount=e.payment.total,n.statusTextZh="✓ 重新付款已到账",n.statusTextEn="✓ Re-paid & Verified",n.timeTextZh=`今天 ${this.timeLabel()}`,n.timeTextEn=`Today ${this.timeLabel()}`,n.retried=!0,this.s.money=ee(this.s.money+3),this.pushFloat(this.t("识破逃单 +RM 3.00","Caught Scam +RM 3"),"#2c7a36"),e.payment.feedback={text:this.t("已让顾客重新全额转账，请确认收款","Customer re-paid full amount!"),kind:"ok"},this.emit()):(st.alert(),e.patience=Math.max(.15,e.patience-.18),e.payment.feedback={text:this.t("这笔转账已经到账无误哦！","This transfer is already valid!"),kind:"warn"},this.emit())}pressKeypad(t){const e=this.getCounterCustomer();if(!e?.payment||e.payment.method!=="card")return;const n=e.payment;if(n.feedback=void 0,t==="C")n.keypadInput="",st.tick(0);else if(t==="BS")n.keypadInput=n.keypadInput.slice(0,-1),st.tick(1);else if(t===".")n.keypadInput.includes(".")||(n.keypadInput=n.keypadInput===""?"0.":n.keypadInput+".",st.tick(2));else if(/^[0-9]$/.test(t)&&n.keypadInput.length<6){const i=n.keypadInput.split(".");(!i[1]||i[1].length<2)&&(n.keypadInput+=t,st.tick(3))}this.emit()}confirmKeypadCheckout(){const t=this.getCounterCustomer();if(!t?.payment||t.payment.method!=="card")return;const e=t.payment,n=Number(e.keypadInput);if(!Number.isFinite(n)||n<=0){st.alert();return}const i=ee(n-e.total);if(i>.01){st.alert(),this.dayErrors++,e.feedback={text:this.t(`多输了 ${le(i)}`,`Overcharged ${le(i)}`),kind:"warn"},this.emit();return}if(i<-.01){st.alert(),this.dayErrors++,this.completeOrder(t,n,`-${le(Math.abs(i))}`,!0);return}this.completeOrder(t,e.total,void 0,!1)}recordCustomerReview(t,e,n){const i=hn[t.order.burger];let r="",a="";e===5?t.service==="delivery"?(r="防油盒加牛皮袋封口贴超严实，送到手上猪堡还是滚烫多汁的！",a="Tamper-sealed kraft bag kept the pork burger piping hot & juicy!"):t.isRegular?(r=`第 ${t.visitCount} 次来阿笨吃${i.nameZh}了，黑椒肉汁配秘制酱永远吃不腻！`,a=`Visit #${t.visitCount}! Juicy seasoned pork patty & house sauce never miss!`):(r=`${i.nameZh}现煎猪肉饼太香了，出餐又快，已收藏下次再来！`,a=`Freshly seared ${i.nameEn} was super juicy and fast—definitely coming back!`):e===4?(r=`${i.nameZh}味道很正宗，就是高峰期稍微等了一下下。`,a=`Great ${i.nameEn} flavor, just a slight wait during rush hour.`):(r=n?"猪堡好吃但结账收银有点小失误，希望店长留意核对哦。":"等餐等得有点久，希望出餐速度再快一点！",a=n?"Tasty burger, though checkout had a small mix-up.":"Waited quite long for the food, hope service gets faster!");const o={id:Date.now()+Math.floor(Math.random()*999),day:this.s.day,authorZh:t.nameZh,authorEn:t.nameEn,archetype:t.archetype,isRegular:t.isRegular,visitCount:t.visitCount,stars:e,textZh:r,textEn:a,orderTagZh:i.nameZh+(t.order.side?` + ${Pn[t.order.side].nameZh}`:""),orderTagEn:i.nameEn+(t.order.side?` + ${Pn[t.order.side].nameEn}`:"")};this.s.reviews.unshift(o),this.s.reviews.length>24&&(this.s.reviews.length=24),this.dayStarSum+=e,this.dayStarCount+=1,this.s.rating=Number(Math.min(5,Math.max(3.5,this.s.rating*.86+e*.14)).toFixed(1))}completeOrder(t,e,n,i=!1){let r=0;i||(t.patience>=.6&&(r+=1.5),t.seasonedBonus&&(r+=1),t.isRegular&&(r+=2),this.s.tipBoostDays>0&&(r*=2),r=ee(r));const a=ee(e+r);this.s.money=ee(this.s.money+a),this.s.totalServed++,this.dayServed++,t.service==="dinein"?this.dayDineIn++:this.dayDelivery++,this.dayRev=ee(this.dayRev+a);const o=i?3:t.patience>=.42?5:4;if(t.headBubble={stars:o,ttl:3.6},this.s.soldCounts[t.order.burger]=(this.s.soldCounts[t.order.burger]||0)+1,t.order.side&&(this.s.soldCounts[t.order.side]=(this.s.soldCounts[t.order.side]||0)+1),t.order.drink&&(this.s.soldCounts[t.order.drink]=(this.s.soldCounts[t.order.drink]||0)+1),this.recordCustomerReview(t,o,i),this.advanceQuest("serve_total",1),t.order.side&&this.advanceQuest("fry_sides",1),o===5&&this.advanceQuest("five_star",1),t.isRegular&&!i&&this.advanceQuest("regular_served",1),t.service==="dinein"&&!i&&o>=4){if(t.isRegular&&t.regularId){const l=this.s.regulars.find(c=>c.id===t.regularId);l&&(l.visits+=1,l.totalSpent=ee(l.totalSpent+a))}else if(this.s.regulars.length<12){const l=this.s.regulars.find(c=>c.nameZh===t.nameZh);l?(l.visits+=1,l.totalSpent=ee(l.totalSpent+a)):(this.s.regulars.push({id:`reg_${Date.now()}_${t.id}`,archetype:t.archetype,nameZh:t.nameZh,nameEn:t.nameEn,visits:1,favBurger:t.order.burger,totalSpent:a}),this.dayNewRegulars++)}}if(this.assembly=di(),t.hasFood=!0,t.payment=void 0,n)this.pushFloat(n,"#d43b4a");else{st.cash();const l=r>0?` (+小费 ${le(r)})`:"";this.pushFloat(`+${le(a)}${this.zh()?l:""}`,"#2c7a36")}if(t.service==="dinein"){const l=new Set(this.customers.map(h=>h.seatIndex)),c=[0,1].find(h=>!l.has(h));if(c!==void 0){const h=ks[c];t.seatIndex=c,t.phase="dining",t.targetX=h.seatX,t.targetZ=h.seatZ,t.eatTimer=8.5}else t.phase="leaving",t.targetX=.2,t.targetZ=-5.6}else t.phase="leaving",t.targetX=.2,t.targetZ=-5.6;this.station="overview",this.save(),this.emit()}unlockRecipe(t){const e=hn[t];this.s.unlockedRecipes.includes(t)||this.s.money<e.unlockCost||(this.s.money=ee(this.s.money-e.unlockCost),this.s.unlockedRecipes.push(t),st.unlock(),this.save(),this.emit())}unlockSide(t){const e=Pn[t];this.s.unlockedSides.includes(t)||this.s.money<e.unlockCost||(this.s.money=ee(this.s.money-e.unlockCost),this.s.unlockedSides.push(t),st.unlock(),this.save(),this.emit())}finishDay(){this.shopState="summary",this.station="overview",this.s.tipBoostDays>0&&this.s.tipBoostDays--;const t=this.dayStarCount>0?Number((this.dayStarSum/this.dayStarCount).toFixed(1)):5;this.summary={day:this.s.day,served:this.dayServed,dineIn:this.dayDineIn,delivery:this.dayDelivery,revenue:this.dayRev,supplyCost:this.daySupplyCost,errors:this.dayErrors,avgStars:t,newRegulars:this.dayNewRegulars,net:ee(this.dayRev-this.daySupplyCost)},this.dayServed>=2&&t>=4.5&&(this.s.spinTokens+=1),st.cash(),this.save(),this.emit()}nextDay(){this.s.day++,this.summary=null,this.shopState="prep",this.screen="exterior",this.station="exterior",this.save(),this.emit()}step(t){if(this.screen==="splash"){this.splashAge+=t,this.splashAge>=1.15&&(this.screen="loading",this.splashAge=0,this.emit());return}if(this.screen==="loading"){this.loadingPct=Math.min(100,this.loadingPct+t*85),this.loadingPct>=100&&(this.screen="exterior",this.station="exterior",this.emit());return}this.petCooldown>0&&(this.petCooldown=Math.max(0,this.petCooldown-t)),this.spiceShakeAnim>0&&(this.spiceShakeAnim=Math.max(0,this.spiceShakeAnim-t*3.2)),this.assembly.bounceAnim>0&&(this.assembly.bounceAnim=Math.max(0,this.assembly.bounceAnim-t*4.5)),this.assembly.sauceAnim>0&&(this.assembly.sauceAnim=Math.max(0,this.assembly.sauceAnim-t*3)),this.toast&&(this.toast.ttl-=t,this.toast.ttl<=0&&(this.toast=null,this.emit()));for(let r=this.floats.length-1;r>=0;r--)this.floats[r].age+=t,this.floats[r].age>1.55&&this.floats.splice(r,1);let e=!1;for(const r of this.patties){if(r.dropAnim<1){r.dropAnim=Math.min(1,r.dropAnim+t*4);continue}r.flipAnim>0&&r.flipAnim<1&&(r.flipAnim=Math.min(1,r.flipAnim+t*4.5),r.flipAnim>=1&&(r.flipAnim=0));const a=r.sideA,o=r.sideB;r.flipped?r.sideB=Math.min(1.42,r.sideB+t*.32):r.sideA=Math.min(1.42,r.sideA+t*.32),(a<.72&&r.sideA>=.72||o<.68&&r.sideB>=.68)&&(st.tick(6),e=!0),(a<1.28&&r.sideA>=1.28||o<1.28&&r.sideB>=1.28)&&(st.alert(),e=!0)}if(this.assembly.fryerStage==="frying"&&(this.assembly.fryerProgress=Math.min(1,this.assembly.fryerProgress+t*.52),this.assembly.fryerProgress>=1&&(this.assembly.fryerStage="fried_plain",st.bell(),e=!0)),this.assembly.drinkStage==="pouring"&&(this.assembly.drinkProgress=Math.min(1,this.assembly.drinkProgress+t*.68),this.assembly.drinkProgress>=1&&(this.assembly.drinkStage="ready",this.assembly.drinkReady=this.assembly.drinkTarget??"thaiGreenTea",st.tick(7),e=!0)),e&&this.emit(),this.shopState!=="open")return;this.dayTime+=t,this.dayTime<this.dayDuration&&(this.spawnTimer-=t,this.spawnTimer<=0&&(this.spawnCustomer(),this.spawnTimer=2.6));let n=!1;for(const r of this.customers){if(r.headBubble&&(r.headBubble.ttl-=t,r.headBubble.ttl<=0&&(r.headBubble=void 0)),r.phase==="ordering"&&(r.patience=Math.max(0,r.patience-t/r.maxPatienceSec),r.patience<=0)){r.phase="angry_leaving",r.headBubble={stars:1,ttl:3.6},r.targetX=0,r.targetZ=-5.8,this.dayErrors++,this.assembly=di(),(this.station==="kitchen"||this.station==="cashier")&&(this.station="overview"),st.alert(),this.showToast(this.t(`${r.nameZh} 等太久生气离开，留下 1★ 差评！`,`${r.nameEn} left angry (1★)!`),"warn"),this.s.reviews.unshift({id:Date.now()+r.id,day:this.s.day,authorZh:r.nameZh,authorEn:r.nameEn,archetype:r.archetype,isRegular:r.isRegular,visitCount:r.visitCount,stars:1,textZh:"站在柜台等了半天都没出餐，饿扁了直接走人！",textEn:"Waited forever at the counter with no burger in sight. Walked out hungry!",orderTagZh:hn[r.order.burger].nameZh,orderTagEn:hn[r.order.burger].nameEn}),this.dayStarSum+=1,this.dayStarCount+=1,this.s.rating=Number(Math.max(3.5,this.s.rating-.2).toFixed(1)),this.save(),n=!0;continue}const a=r.targetX-r.x,o=r.targetZ-r.z,l=Math.hypot(a,o),c=r.phase==="angry_leaving"?3.5:2.75;if(l>.08){const h=Math.min(l,c*t);r.x+=a/l*h,r.z+=o/l*h,r.rotY=Math.atan2(a,o)}else r.phase==="entering"?(r.phase="ordering",r.rotY=-Math.PI/2,n=!0):r.phase==="dining"&&(r.eatTimer-=t,r.eatTimer<=0&&(r.phase="leaving",r.seatIndex=-1,r.hasFood=!1,r.targetX=0,r.targetZ=-5.6,n=!0))}const i=this.customers.length;if(this.customers=this.customers.filter(r=>!((r.phase==="leaving"||r.phase==="angry_leaving")&&r.z<-5.3)),this.customers.length!==i&&(n=!0),this.dayTime>=this.dayDuration&&this.customers.length===0){this.finishDay();return}n&&this.emit()}}const Da="187",Nc=0,vo=1,Uc=2,Bs=1,Cl=2,qi=3,Nn=0,qe=1,Ge=2,Ai=0,Ji=1,_o=2,xo=3,yo=4,Fc=5,Ti=100,Oc=101,kc=102,Bc=103,zc=104,Gc=200,Hc=201,Vc=202,Wc=203,Pl=204,Ll=205,$c=206,Xc=207,qc=208,Zc=209,Yc=210,Kc=211,Jc=212,Qc=213,jc=214,Hr=0,Vr=1,Wr=2,es=3,$r=4,Xr=5,qr=6,Zr=7,Dl=0,th=1,eh=2,Dn=0,Il=1,Nl=2,Ul=3,Ia=4,Fl=5,Ol=6,kl=7,Bl=300,Pi=301,ns=302,ar=303,or=304,Li=1e3,Ln=1001,Yr=1002,Ne=1003,nh=1004,fs=1005,Xe=1006,lr=1007,Xn=1008,Ke=1009,zl=1010,Gl=1011,is=1012,Na=1013,Sn=1014,xn=1015,bn=1016,Ua=1017,Fa=1018,Di=1020,Hl=35902,Vl=35899,Wl=1021,$l=1022,yn=1023,Yn=1026,qn=1027,Xl=1028,Oa=1029,li=1030,ka=1031,Ba=1033,zs=33776,Gs=33777,Hs=33778,Vs=33779,Kr=35840,Jr=35841,Qr=35842,jr=35843,ta=36196,ea=37492,na=37496,ia=37488,sa=37489,$s=37490,ra=37491,aa=37808,oa=37809,la=37810,ca=37811,ha=37812,da=37813,ua=37814,fa=37815,pa=37816,ma=37817,ga=37818,va=37819,_a=37820,xa=37821,ya=36492,Ma=36494,Sa=36495,ba=36283,wa=36284,Xs=36285,Ea=36286,ih=3200,Ta=0,sh=1,$n="",pe="srgb",qs="srgb-linear",Zs="linear",se="srgb",cr=7680,rh=519,ah=512,oh=513,lh=514,ql=515,ch=516,hh=517,Zl=518,Yl=519,dh=35044,Mo="300 es",un=2e3,ss=2001;function uh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function rs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function fh(){const s=rs("canvas");return s.style.display="block",s}const So={};function bo(...s){const t="THREE."+s.shift();console.log(t,...s)}function Kl(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ut(...s){s=Kl(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function jt(...s){s=Kl(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Ri(...s){const t=s.join(" ");t in So||(So[t]=!0,Ut(...s))}function ph(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const mh={[Hr]:Hr,[Wr]:qr,[$r]:$r,[es]:Xr,[Vr]:Vr,[qr]:Wr,[Zr]:Zr,[Xr]:es};class hi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hr=Math.PI/180,Aa=180/Math.PI;function os(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[s&255]+Be[s>>8&255]+Be[s>>16&255]+Be[s>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function $t(s,t,e){return Math.max(t,Math.min(e,s))}function gh(s,t){return(s%t+t)%t}function dr(s,t,e){return(1-e)*s+e*t}function vh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function za(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _h(s,t){if(t.constructor===Float32Array)return s;const e=za(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function xh(s,t){if(t.constructor===Float32Array)return s;const e=za(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const to=class to{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};to.prototype.isVector2=!0;let At=to;class Ui{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=r[a+0],d=r[a+1],v=r[a+2],y=r[a+3];if(f!==y||l!==u||c!==d||h!==v){let p=l*u+c*d+h*v+f*y;p<0&&(u=-u,d=-d,v=-v,y=-y,p=-p);let m=1-o;if(p<.9995){const _=Math.acos(p),w=Math.sin(_);m=Math.sin(m*_)/w,o=Math.sin(o*_)/w,l=l*m+u*o,c=c*m+d*o,h=h*m+v*o,f=f*m+y*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+v*o,f=f*m+y*o;const _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[a],u=r[a+1],d=r[a+2],v=r[a+3];return t[e]=o*v+h*f+l*d-c*u,t[e+1]=l*v+h*u+c*f-o*d,t[e+2]=c*v+h*d+o*u-l*f,t[e+3]=h*v-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(r/2),u=l(n/2),d=l(i/2),v=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f-u*d*v;break;case"YXZ":this._x=u*h*f+c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f+u*d*v;break;case"ZXY":this._x=u*h*f-c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f-u*d*v;break;case"ZYX":this._x=u*h*f-c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f+u*d*v;break;case"YZX":this._x=u*h*f+c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f-u*d*v;break;case"XZY":this._x=u*h*f-c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f+u*d*v;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const eo=class eo{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=i+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ur.copy(this).projectOnVector(t),this.sub(ur)}reflect(t){return this.sub(ur.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};eo.prototype.isVector3=!0;let U=eo;const ur=new U,wo=new Ui,no=class no{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],v=n[8],y=i[0],p=i[3],m=i[6],_=i[1],w=i[4],b=i[7],A=i[2],T=i[5],g=i[8];return r[0]=a*y+o*_+l*A,r[3]=a*p+o*w+l*T,r[6]=a*m+o*b+l*g,r[1]=c*y+h*_+f*A,r[4]=c*p+h*w+f*T,r[7]=c*m+h*b+f*g,r[2]=u*y+d*_+v*A,r[5]=u*p+d*w+v*T,r[8]=u*m+d*b+v*g,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,v=e*f+n*u+i*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/v;return t[0]=f*y,t[1]=(i*c-h*n)*y,t[2]=(o*n-i*a)*y,t[3]=u*y,t[4]=(h*e-i*l)*y,t[5]=(i*r-o*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fr.makeScale(t,e)),this}rotate(t){return Ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fr.makeRotation(-t)),this}translate(t,e){return Ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};no.prototype.isMatrix3=!0;let Ot=no;const fr=new Ot,Eo=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),To=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yh(){const s={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===se&&(i.r=In(i.r),i.g=In(i.g),i.b=In(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===se&&(i.r=Ci(i.r),i.g=Ci(i.g),i.b=Ci(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$n?Zs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[qs]:{primaries:t,whitePoint:n,transfer:Zs,toXYZ:Eo,fromXYZ:To,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pe},outputColorSpaceConfig:{drawingBufferColorSpace:pe}},[pe]:{primaries:t,whitePoint:n,transfer:se,toXYZ:Eo,fromXYZ:To,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pe}}}),s}const Yt=yh();function In(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ci(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ui;class Mh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ui===void 0&&(ui=rs("canvas")),ui.width=t.width,ui.height=t.height;const i=ui.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ui}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=rs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=In(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(In(e[n]/255)*255):e[n]=In(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Sh=0;class Ga{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=os(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(pr(i[a].image)):r.push(pr(i[a]))}else r=pr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function pr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Mh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}let bh=0;const mr=new U;class Ue extends hi{constructor(t=Ue.DEFAULT_IMAGE,e=Ue.DEFAULT_MAPPING,n=Ln,i=Ln,r=Xe,a=Xn,o=yn,l=Ke,c=Ue.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=os(),this.name="",this.source=new Ga(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mr).x}get height(){return this.source.getSize(mr).y}get depth(){return this.source.getSize(mr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Li:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case Yr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Li:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case Yr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=Bl;Ue.DEFAULT_ANISOTROPY=1;const io=class io{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],v=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(v+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,b=(d+1)/2,A=(m+1)/2,T=(h+u)/4,g=(f+y)/4,S=(v+p)/4;return w>b&&w>A?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=T/n,r=g/n):b>A?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=T/i,r=S/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=g/r,i=S/r),this.set(n,i,r,e),this}let _=Math.sqrt((p-v)*(p-v)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-v)/_,this.y=(f-y)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};io.prototype.isVector4=!0;let ve=io;class wh extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Ue({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ga(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mn extends wh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Jl extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Eh extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Js=class Js{constructor(t,e,n,i,r,a,o,l,c,h,f,u,d,v,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,f,u,d,v,y,p)}set(t,e,n,i,r,a,o,l,c,h,f,u,d,v,y,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=v,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Js().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/fi.setFromMatrixColumn(t,0).length(),r=1/fi.setFromMatrixColumn(t,1).length(),a=1/fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*h,d=a*f,v=o*h,y=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+v*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=v+d*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,d=l*f,v=c*h,y=c*f;e[0]=u+y*o,e[4]=v*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-v,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,d=l*f,v=c*h,y=c*f;e[0]=u-y*o,e[4]=-a*f,e[8]=v+d*o,e[1]=d+v*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,d=a*f,v=o*h,y=o*f;e[0]=l*h,e[4]=v*c-d,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=d*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,d=a*c,v=o*l,y=o*c;e[0]=l*h,e[4]=y-u*f,e[8]=v*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+v,e[10]=u-y*f}else if(t.order==="XZY"){const u=a*l,d=a*c,v=o*l,y=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=a*h,e[9]=d*f-v,e[2]=v*f-d,e[6]=o*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Th,t,Ah)}lookAt(t,e,n){const i=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),kn.crossVectors(n,Ze),kn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),kn.crossVectors(n,Ze)),kn.normalize(),ps.crossVectors(Ze,kn),i[0]=kn.x,i[4]=ps.x,i[8]=Ze.x,i[1]=kn.y,i[5]=ps.y,i[9]=Ze.y,i[2]=kn.z,i[6]=ps.z,i[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],v=n[2],y=n[6],p=n[10],m=n[14],_=n[3],w=n[7],b=n[11],A=n[15],T=i[0],g=i[4],S=i[8],I=i[12],E=i[1],C=i[5],L=i[9],G=i[13],D=i[2],O=i[6],z=i[10],B=i[14],q=i[3],H=i[7],K=i[11],Z=i[15];return r[0]=a*T+o*E+l*D+c*q,r[4]=a*g+o*C+l*O+c*H,r[8]=a*S+o*L+l*z+c*K,r[12]=a*I+o*G+l*B+c*Z,r[1]=h*T+f*E+u*D+d*q,r[5]=h*g+f*C+u*O+d*H,r[9]=h*S+f*L+u*z+d*K,r[13]=h*I+f*G+u*B+d*Z,r[2]=v*T+y*E+p*D+m*q,r[6]=v*g+y*C+p*O+m*H,r[10]=v*S+y*L+p*z+m*K,r[14]=v*I+y*G+p*B+m*Z,r[3]=_*T+w*E+b*D+A*q,r[7]=_*g+w*C+b*O+A*H,r[11]=_*S+w*L+b*z+A*K,r[15]=_*I+w*G+b*B+A*Z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],v=t[3],y=t[7],p=t[11],m=t[15],_=l*d-c*u,w=o*d-c*f,b=o*u-l*f,A=a*d-c*h,T=a*u-l*h,g=a*f-o*h;return e*(y*_-p*w+m*b)-n*(v*_-p*A+m*T)+i*(v*w-y*A+m*g)-r*(v*b-y*T+p*g)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],v=t[12],y=t[13],p=t[14],m=t[15],_=e*o-n*a,w=e*l-i*a,b=e*c-r*a,A=n*l-i*o,T=n*c-r*o,g=i*c-r*l,S=h*y-f*v,I=h*p-u*v,E=h*m-d*v,C=f*p-u*y,L=f*m-d*y,G=u*m-d*p,D=_*G-w*L+b*C+A*E-T*I+g*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/D;return t[0]=(o*G-l*L+c*C)*O,t[1]=(i*L-n*G-r*C)*O,t[2]=(y*g-p*T+m*A)*O,t[3]=(u*T-f*g-d*A)*O,t[4]=(l*E-a*G-c*I)*O,t[5]=(e*G-i*E+r*I)*O,t[6]=(p*b-v*g-m*w)*O,t[7]=(h*g-u*b+d*w)*O,t[8]=(a*L-o*E+c*S)*O,t[9]=(n*E-e*L-r*S)*O,t[10]=(v*T-y*b+m*_)*O,t[11]=(f*b-h*T-d*_)*O,t[12]=(o*I-a*C-l*S)*O,t[13]=(e*C-n*I+i*S)*O,t[14]=(y*w-v*A-p*_)*O,t[15]=(h*A-f*w+u*_)*O,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,v=r*f,y=a*h,p=a*f,m=o*f,_=l*c,w=l*h,b=l*f,A=n.x,T=n.y,g=n.z;return i[0]=(1-(y+m))*A,i[1]=(d+b)*A,i[2]=(v-w)*A,i[3]=0,i[4]=(d-b)*T,i[5]=(1-(u+m))*T,i[6]=(p+_)*T,i[7]=0,i[8]=(v+w)*g,i[9]=(p-_)*g,i[10]=(1-(u+y))*g,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=fi.set(i[0],i[1],i[2]).length();const o=fi.set(i[4],i[5],i[6]).length(),l=fi.set(i[8],i[9],i[10]).length();r<0&&(a=-a),an.copy(this);const c=1/a,h=1/o,f=1/l;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=f,an.elements[9]*=f,an.elements[10]*=f,e.setFromRotationMatrix(an),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=un,l=!1){const c=this.elements,h=2*r/(e-t),f=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let v,y;if(l)v=r/(a-r),y=a*r/(a-r);else if(o===un)v=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ss)v=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=un,l=!1){const c=this.elements,h=2/(e-t),f=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i);let v,y;if(l)v=1/(a-r),y=a/(a-r);else if(o===un)v=-2/(a-r),y=-(a+r)/(a-r);else if(o===ss)v=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Js.prototype.isMatrix4=!0;let de=Js;const fi=new U,an=new de,Th=new U(0,0,0),Ah=new U(1,1,1),kn=new U,ps=new U,Ze=new U,Ao=new de,Ro=new Ui;class Kn{constructor(t=0,e=0,n=0,i=Kn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ao.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ao,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ro.setFromEuler(this),this.setFromQuaternion(Ro,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Kn.DEFAULT_ORDER="XYZ";class Ha{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Rh=0;const Co=new U,pi=new Ui,En=new de,ms=new U,zi=new U,Ch=new U,Ph=new Ui,Po=new U(1,0,0),Lo=new U(0,1,0),Do=new U(0,0,1),Io={type:"added"},Lh={type:"removed"},mi={type:"childadded",child:null},gr={type:"childremoved",child:null};class Le extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Le.DEFAULT_UP.clone();const t=new U,e=new Kn,n=new Ui,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new de},normalMatrix:{value:new Ot}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.multiply(pi),this}rotateOnWorldAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.premultiply(pi),this}rotateX(t){return this.rotateOnAxis(Po,t)}rotateY(t){return this.rotateOnAxis(Lo,t)}rotateZ(t){return this.rotateOnAxis(Do,t)}translateOnAxis(t,e){return Co.copy(t).applyQuaternion(this.quaternion),this.position.add(Co.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Po,t)}translateY(t){return this.translateOnAxis(Lo,t)}translateZ(t){return this.translateOnAxis(Do,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ms.copy(t):ms.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(zi,ms,this.up):En.lookAt(ms,zi,this.up),this.quaternion.setFromRotationMatrix(En),i&&(En.extractRotation(i.matrixWorld),pi.setFromRotationMatrix(En),this.quaternion.premultiply(pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Io),mi.child=t,this.dispatchEvent(mi),mi.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lh),gr.child=t,this.dispatchEvent(gr),gr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Io),mi.child=t,this.dispatchEvent(mi),mi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,t,Ch),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,Ph,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Le.DEFAULT_UP=new U(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Et extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Dh={type:"move"};class vr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const y of t.hand.values()){const p=e.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,v=.005;c.inputState.pinching&&u>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dh)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Ql={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},gs={h:0,s:0,l:0};function _r(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Yt.workingColorSpace){if(t=gh(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=_r(a,r,t+1/3),this.g=_r(a,r,t),this.b=_r(a,r,t-1/3)}return Yt.colorSpaceToWorking(this,i),this}setStyle(t,e=pe){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pe){const n=Ql[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pe){return Yt.workingToColorSpace(ze.copy(this),t),Math.round($t(ze.r*255,0,255))*65536+Math.round($t(ze.g*255,0,255))*256+Math.round($t(ze.b*255,0,255))}getHexString(t=pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(ze.copy(this),e);const n=ze.r,i=ze.g,r=ze.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=pe){Yt.workingToColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,i=ze.b;return t!==pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Bn),this.setHSL(Bn.h+t,Bn.s+e,Bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bn),t.getHSL(gs);const n=dr(Bn.h,gs.h,e),i=dr(Bn.s,gs.s,e),r=dr(Bn.l,gs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new Wt;Wt.NAMES=Ql;class Va{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=n}clone(){return new Va(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ih extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const on=new U,Tn=new U,xr=new U,An=new U,gi=new U,vi=new U,No=new U,yr=new U,Mr=new U,Sr=new U,br=new ve,wr=new ve,Er=new ve;class dn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),on.subVectors(t,e),i.cross(on);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){on.subVectors(i,e),Tn.subVectors(n,e),xr.subVectors(t,e);const a=on.dot(on),o=on.dot(Tn),l=on.dot(xr),c=Tn.dot(Tn),h=Tn.dot(xr),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(c*l-o*h)*u,v=(a*h-o*l)*u;return r.set(1-d-v,v,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return br.setScalar(0),wr.setScalar(0),Er.setScalar(0),br.fromBufferAttribute(t,e),wr.fromBufferAttribute(t,n),Er.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(br,r.x),a.addScaledVector(wr,r.y),a.addScaledVector(Er,r.z),a}static isFrontFacing(t,e,n,i){return on.subVectors(n,e),Tn.subVectors(t,e),on.cross(Tn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return on.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),on.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return dn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;gi.subVectors(i,n),vi.subVectors(r,n),yr.subVectors(t,n);const l=gi.dot(yr),c=vi.dot(yr);if(l<=0&&c<=0)return e.copy(n);Mr.subVectors(t,i);const h=gi.dot(Mr),f=vi.dot(Mr);if(h>=0&&f<=h)return e.copy(i);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(gi,a);Sr.subVectors(t,r);const d=gi.dot(Sr),v=vi.dot(Sr);if(v>=0&&d<=v)return e.copy(r);const y=d*c-l*v;if(y<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(vi,o);const p=h*v-d*f;if(p<=0&&f-h>=0&&d-v>=0)return No.subVectors(r,i),o=(f-h)/(f-h+(d-v)),e.copy(i).addScaledVector(No,o);const m=1/(p+y+u);return a=y*m,o=u*m,e.copy(n).addScaledVector(gi,a).addScaledVector(vi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ls{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vs.copy(n.boundingBox)),vs.applyMatrix4(t.matrixWorld),this.union(vs)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gi),_s.subVectors(this.max,Gi),_i.subVectors(t.a,Gi),xi.subVectors(t.b,Gi),yi.subVectors(t.c,Gi),zn.subVectors(xi,_i),Gn.subVectors(yi,xi),ti.subVectors(_i,yi);let e=[0,-zn.z,zn.y,0,-Gn.z,Gn.y,0,-ti.z,ti.y,zn.z,0,-zn.x,Gn.z,0,-Gn.x,ti.z,0,-ti.x,-zn.y,zn.x,0,-Gn.y,Gn.x,0,-ti.y,ti.x,0];return!Tr(e,_i,xi,yi,_s)||(e=[1,0,0,0,1,0,0,0,1],!Tr(e,_i,xi,yi,_s))?!1:(xs.crossVectors(zn,Gn),e=[xs.x,xs.y,xs.z],Tr(e,_i,xi,yi,_s))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Rn=[new U,new U,new U,new U,new U,new U,new U,new U],ln=new U,vs=new ls,_i=new U,xi=new U,yi=new U,zn=new U,Gn=new U,ti=new U,Gi=new U,_s=new U,xs=new U,ei=new U;function Tr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ei.fromArray(s,r);const o=i.x*Math.abs(ei.x)+i.y*Math.abs(ei.y)+i.z*Math.abs(ei.z),l=t.dot(ei),c=e.dot(ei),h=n.dot(ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Me=new U,ys=new At;let Nh=0;class Zn extends hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dh,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=t!==void 0?za(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ys.fromBufferAttribute(this,e),ys.applyMatrix3(t),this.setXY(e,ys.x,ys.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_h(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):xh(t,this.array)}}class jl extends Zn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class tc extends Zn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Jt extends Zn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Uh=new ls,Hi=new U,Ar=new U;class Qs{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Uh.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hi.subVectors(t,this.center);const e=Hi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Hi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ar.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hi.copy(t.center).add(Ar)),this.expandByPoint(Hi.copy(t.center).sub(Ar))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Fh=0;const en=new de,Rr=new Le,Mi=new U,Ye=new ls,Vi=new ls,Pe=new U;class Fe extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uh(t)?tc:jl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return Rr.lookAt(t),Rr.updateMatrix(),this.applyMatrix4(Rr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ls);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Vi.setFromBufferAttribute(o),this.morphTargetsRelative?(Pe.addVectors(Ye.min,Vi.min),Ye.expandByPoint(Pe),Pe.addVectors(Ye.max,Vi.max),Ye.expandByPoint(Pe)):(Ye.expandByPoint(Vi.min),Ye.expandByPoint(Vi.max))}Ye.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Pe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Pe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pe.fromBufferAttribute(o,c),l&&(Mi.fromBufferAttribute(t,c),Pe.add(Mi)),i=Math.max(i,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Zn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new U,l[I]=new U;const h=new U,f=new U,u=new U,d=new At,v=new At,y=new At,p=new U,m=new U;function _(I,E,C){c[I]=c[E]=c[C]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,C),d.fromBufferAttribute(r,I),v.fromBufferAttribute(r,E),y.fromBufferAttribute(r,C),f.sub(h),u.sub(h),v.sub(d),y.sub(d);const L=1/(v.x*y.y-y.x*v.y);isFinite(L)&&(p.copy(f).multiplyScalar(y.y).addScaledVector(u,-v.y).multiplyScalar(L),m.copy(u).multiplyScalar(v.x).addScaledVector(f,-y.x).multiplyScalar(L),o[I].add(p),o[E].add(p),o[C].add(p),l[I].add(m),l[E].add(m),l[C].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,E=w.length;I<E;++I){const C=w[I],L=C.start,G=C.count;for(let D=L,O=L+G;D<O;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const b=new U,A=new U,T=new U,g=new U;function S(I){T.fromBufferAttribute(i,I),g.copy(T);const E=o[I];b.copy(E),b.sub(T.multiplyScalar(T.dot(E))).normalize(),A.crossVectors(g,E);const L=A.dot(l[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,L)}for(let I=0,E=n.count;I<E;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Zn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const i=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,f=new U;if(t)for(let u=0,d=t.count;u<d;u+=3){const v=t.getX(u+0),y=t.getX(u+1),p=t.getX(u+2);i.fromBufferAttribute(e,v),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h);let d=0,v=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let m=0;m<h;m++)u[v++]=c[d++]}return new Zn(u,h,f)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fe,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cr=new U,Oh=new U,kh=new Ot;class Vn{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Cr.subVectors(n,e).cross(Oh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(Cr),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||kh.getNormalMatrix(t),i=this.coplanarPoint(Cr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Bh=0;class Fi extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=os(),this.name="",this.type="Material",this.blending=Ji,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Ll,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cr,this.stencilZFail=cr,this.stencilZPass=cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new At().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Cn=new U,Pr=new U,Ms=new U,Ss=new U;class Wa{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Pr.copy(t).add(e).multiplyScalar(.5),Ms.copy(e).sub(t).normalize(),Ss.copy(this.origin).sub(Pr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ms),o=Ss.dot(this.direction),l=-Ss.dot(Ms),c=Ss.lengthSq(),h=Math.abs(1-a*a);let f,u,d,v;if(h>0)if(f=a*l-o,u=a*o-l,v=r*h,f>=0)if(u>=-v)if(u<=v){const y=1/h;f*=y,u*=y,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-v?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=v?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Pr).addScaledVector(Ms,u),d}intersectSphere(t,e){if(t.radius<0)return null;Cn.subVectors(t.center,this.origin);const n=Cn.dot(this.direction),i=Cn.dot(Cn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,n,i,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,v=e.x-a.x,y=e.y-a.y,p=e.z-a.z,m=n.x-a.x,_=n.y-a.y,w=n.z-a.z,b=Math.abs(l),A=Math.abs(c),T=Math.abs(h);let g,S,I,E,C,L,G,D,O,z,B,q;if(b>=A&&b>=T?(I=l,L=f,O=v,q=m,l>=0?(g=c,S=h,E=u,C=d,G=y,D=p,z=_,B=w):(g=h,S=c,E=d,C=u,G=p,D=y,z=w,B=_)):A>=T?(I=c,L=u,O=y,q=_,c>=0?(g=h,S=l,E=d,C=f,G=p,D=v,z=w,B=m):(g=l,S=h,E=f,C=d,G=v,D=p,z=m,B=w)):(I=h,L=d,O=p,q=w,h>=0?(g=l,S=c,E=f,C=u,G=v,D=y,z=m,B=_):(g=c,S=l,E=u,C=f,G=y,D=v,z=_,B=m)),I===0)return null;const H=g/I,K=S/I,Z=1/I,ot=E-H*L,Ct=C-K*L,Q=G-H*O,gt=D-K*O,St=z-H*q,Lt=B-K*q,xt=St*gt-Lt*Q,zt=ot*Lt-Ct*St,xe=Q*Ct-gt*ot;if(i){if(xt<0||zt<0||xe<0)return null}else if((xt<0||zt<0||xe<0)&&(xt>0||zt>0||xe>0))return null;const Nt=xt+zt+xe;if(Nt===0)return null;const ne=Z*(xt*L+zt*O+xe*q);return(Nt>0?ne<0:ne>0)?null:this.at(ne/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Uo=new de,ni=new Wa,bs=new Qs,Fo=new U,ws=new U,Es=new U,Ts=new U,Lr=new U,As=new U,Oo=new U,Rs=new U;class P extends Le{constructor(t=new Fe,e=new _e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){As.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(Lr.fromBufferAttribute(f,t),a?As.addScaledVector(Lr,h):As.addScaledVector(Lr.sub(e),h))}e.add(As)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bs.copy(n.boundingSphere),bs.applyMatrix4(r),ni.copy(t.ray).recast(t.near),!(bs.containsPoint(ni.origin)===!1&&(ni.intersectSphere(bs,Fo)===null||ni.origin.distanceToSquared(Fo)>(t.far-t.near)**2))&&(Uo.copy(r).invert(),ni.copy(t.ray).applyMatrix4(Uo),!(n.boundingBox!==null&&ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ni)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=u.length;v<y;v++){const p=u[v],m=a[p.materialIndex],_=Math.max(p.start,d.start),w=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let b=_,A=w;b<A;b+=3){const T=o.getX(b),g=o.getX(b+1),S=o.getX(b+2);i=Cs(this,m,t,n,c,h,f,T,g,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const v=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let p=v,m=y;p<m;p+=3){const _=o.getX(p),w=o.getX(p+1),b=o.getX(p+2);i=Cs(this,a,t,n,c,h,f,_,w,b),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,y=u.length;v<y;v++){const p=u[v],m=a[p.materialIndex],_=Math.max(p.start,d.start),w=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let b=_,A=w;b<A;b+=3){const T=b,g=b+1,S=b+2;i=Cs(this,m,t,n,c,h,f,T,g,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const v=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let p=v,m=y;p<m;p+=3){const _=p,w=p+1,b=p+2;i=Cs(this,a,t,n,c,h,f,_,w,b),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function zh(s,t,e,n,i,r,a,o){let l;if(t.side===qe?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Nn,o),l===null)return null;Rs.copy(o),Rs.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Rs);return c<e.near||c>e.far?null:{distance:c,point:Rs.clone(),object:s}}function Cs(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,ws),s.getVertexPosition(l,Es),s.getVertexPosition(c,Ts);const h=zh(s,t,e,n,ws,Es,Ts,Oo);if(h){const f=new U;dn.getBarycoord(Oo,ws,Es,Ts,f),i&&(h.uv=dn.getInterpolatedAttribute(i,o,l,c,f,new At)),r&&(h.uv1=dn.getInterpolatedAttribute(r,o,l,c,f,new At)),a&&(h.normal=dn.getInterpolatedAttribute(a,o,l,c,f,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new U,materialIndex:0};dn.getNormal(ws,Es,Ts,u.normal),h.face=u,h.barycoord=f}return h}class Gh extends Ue{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Ne,h=Ne,f,u){super(null,a,o,l,c,h,i,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ii=new Qs,Hh=new At(.5,.5),Ps=new U;class as{constructor(t=new Vn,e=new Vn,n=new Vn,i=new Vn,r=new Vn,a=new Vn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=un,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],v=r[8],y=r[9],p=r[10],m=r[11],_=r[12],w=r[13],b=r[14],A=r[15];if(i[0].setComponents(c-a,d-h,m-v,A-_).normalize(),i[1].setComponents(c+a,d+h,m+v,A+_).normalize(),i[2].setComponents(c+o,d+f,m+y,A+w).normalize(),i[3].setComponents(c-o,d-f,m-y,A-w).normalize(),n)i[4].setComponents(l,u,p,b).normalize(),i[5].setComponents(c-l,d-u,m-p,A-b).normalize();else if(i[4].setComponents(c-l,d-u,m-p,A-b).normalize(),e===un)i[5].setComponents(c+l,d+u,m+p,A+b).normalize();else if(e===ss)i[5].setComponents(l,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(t){ii.center.set(0,0,0);const e=Hh.distanceTo(t.center);return ii.radius=.7071067811865476+e,ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ps.x=i.normal.x>0?t.max.x:t.min.x,Ps.y=i.normal.y>0?t.max.y:t.min.y,Ps.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ps)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ko=new de;class $a{constructor(){this.coordinateSystem=un,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const r=e[i];ko.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new as),n[i].setFromProjectionMatrix(ko,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new as),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new $a().copy(this)}}class ec extends Fi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Bo=new de,Ra=new Wa,Ls=new Qs,Ds=new U;class Vh extends Le{constructor(t=new Fe,e=new ec){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ls.copy(n.boundingSphere),Ls.applyMatrix4(i),Ls.radius+=r,t.ray.intersectsSphere(Ls)===!1)return;Bo.copy(i).invert(),Ra.copy(t.ray).applyMatrix4(Bo);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let v=u,y=d;v<y;v++){const p=c.getX(v);Ds.fromBufferAttribute(f,p),zo(Ds,p,l,i,t,e,this)}}else{const u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let v=u,y=d;v<y;v++)Ds.fromBufferAttribute(f,v),zo(Ds,v,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function zo(s,t,e,n,i,r,a){const o=Ra.distanceSqToPoint(s);if(o<e){const l=new U;Ra.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class nc extends Ue{constructor(t=[],e=Pi,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class fn extends Ue{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ii extends Ue{constructor(t,e,n=Sn,i,r,a,o=Ne,l=Ne,c,h=Yn,f=1){if(h!==Yn&&h!==qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ga(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class ic extends Ii{constructor(t,e=Sn,n=Pi,i,r,a=Ne,o=Ne,l,c=Yn){const h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class sc extends Ue{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class he extends Fe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let u=0,d=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,i,a,2),v("x","z","y",1,-1,t,n,-e,i,a,3),v("x","y","z",1,-1,t,e,n,i,r,4),v("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2));function v(y,p,m,_,w,b,A,T,g,S,I){const E=b/g,C=A/S,L=b/2,G=A/2,D=T/2,O=g+1,z=S+1;let B=0,q=0;const H=new U;for(let K=0;K<z;K++){const Z=K*C-G;for(let ot=0;ot<O;ot++){const Ct=ot*E-L;H[y]=Ct*_,H[p]=Z*w,H[m]=D,c.push(H.x,H.y,H.z),H[y]=0,H[p]=0,H[m]=T>0?1:-1,h.push(H.x,H.y,H.z),f.push(ot/g),f.push(1-K/S),B+=1}}for(let K=0;K<S;K++)for(let Z=0;Z<g;Z++){const ot=u+Z+O*K,Ct=u+Z+O*(K+1),Q=u+(Z+1)+O*(K+1),gt=u+(Z+1)+O*K;l.push(ot,Ct,gt),l.push(Ct,Q,gt),q+=6}o.addGroup(d,q,I),d+=q,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new he(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ys extends Fe{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,v=n*2+r,y=i+1,p=new U,m=new U;for(let _=0;_<=v;_++){let w=0,b=0,A=0,T=0;if(_<=n){const I=_/n,E=I*Math.PI/2;b=-h-t*Math.cos(E),A=t*Math.sin(E),T=-t*Math.cos(E),w=I*f}else if(_<=n+r){const I=(_-n)/r;b=-h+I*e,A=t,T=0,w=f+I*u}else{const I=(_-n-r)/n,E=I*Math.PI/2;b=h+t*Math.sin(E),A=t*Math.cos(E),T=t*Math.sin(E),w=f+u+I*f}const g=Math.max(0,Math.min(1,w/d));let S=0;_===0?S=.5/i:_===v&&(S=-.5/i);for(let I=0;I<=i;I++){const E=I/i,C=E*Math.PI*2,L=Math.sin(C),G=Math.cos(C);m.x=-A*G,m.y=b,m.z=A*L,o.push(m.x,m.y,m.z),p.set(-A*G,T,A*L),p.normalize(),l.push(p.x,p.y,p.z),c.push(E+S,g)}if(_>0){const I=(_-1)*y;for(let E=0;E<i;E++){const C=I+E,L=I+E+1,G=_*y+E,D=_*y+E+1;a.push(C,L,G),a.push(L,D,G)}}}this.setIndex(a),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ys(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class vn extends Fe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new U,h=new At;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=n+f/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(o,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class It extends Fe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],f=[],u=[],d=[];let v=0;const y=[],p=n/2;let m=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(d,2));function _(){const b=new U,A=new U;let T=0;const g=(e-t)/n;for(let S=0;S<=r;S++){const I=[],E=S/r,C=E*(e-t)+t;for(let L=0;L<=i;L++){const G=L/i,D=G*l+o,O=Math.sin(D),z=Math.cos(D);A.x=C*O,A.y=-E*n+p,A.z=C*z,f.push(A.x,A.y,A.z),b.set(O,g,z).normalize(),u.push(b.x,b.y,b.z),d.push(G,1-E),I.push(v++)}y.push(I)}for(let S=0;S<i;S++)for(let I=0;I<r;I++){const E=y[I][S],C=y[I+1][S],L=y[I+1][S+1],G=y[I][S+1];(t>0||I!==0)&&(h.push(E,C,G),T+=3),(e>0||I!==r-1)&&(h.push(C,L,G),T+=3)}c.addGroup(m,T,0),m+=T}function w(b){const A=v,T=new At,g=new U;let S=0;const I=b===!0?t:e,E=b===!0?1:-1;for(let L=1;L<=i;L++)f.push(0,p*E,0),u.push(0,E,0),d.push(.5,.5),v++;const C=v;for(let L=0;L<=i;L++){const D=L/i*l+o,O=Math.cos(D),z=Math.sin(D);g.x=I*z,g.y=p*E,g.z=I*O,f.push(g.x,g.y,g.z),u.push(0,E,0),T.x=O*.5+.5,T.y=z*.5*E+.5,d.push(T.x,T.y),v++}for(let L=0;L<i;L++){const G=A+L,D=C+L;b===!0?h.push(D,D+1,G):h.push(D+1,D,G),S+=3}c.addGroup(m,S,b===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new It(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ai extends It{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ai(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xa extends Fe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const w=new U,b=new U,A=new U;for(let T=0;T<e.length;T+=3)d(e[T+0],w),d(e[T+1],b),d(e[T+2],A),l(w,b,A,_)}function l(_,w,b,A){const T=A+1,g=[];for(let S=0;S<=T;S++){g[S]=[];const I=_.clone().lerp(b,S/T),E=w.clone().lerp(b,S/T),C=T-S;for(let L=0;L<=C;L++)L===0&&S===T?g[S][L]=I:g[S][L]=I.clone().lerp(E,L/C)}for(let S=0;S<T;S++)for(let I=0;I<2*(T-S)-1;I++){const E=Math.floor(I/2);I%2===0?(u(g[S][E+1]),u(g[S+1][E]),u(g[S][E])):(u(g[S][E+1]),u(g[S+1][E+1]),u(g[S+1][E]))}}function c(_){const w=new U;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(_),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function h(){const _=new U;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];const b=p(_)/2/Math.PI+.5,A=m(_)/Math.PI+.5;a.push(b,1-A)}v(),f()}function f(){for(let _=0;_<a.length;_+=6){const w=a[_+0],b=a[_+2],A=a[_+4],T=Math.max(w,b,A),g=Math.min(w,b,A);T>.9&&g<.1&&(w<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,w){const b=_*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function v(){const _=new U,w=new U,b=new U,A=new U,T=new At,g=new At,S=new At;for(let I=0,E=0;I<r.length;I+=9,E+=6){_.set(r[I+0],r[I+1],r[I+2]),w.set(r[I+3],r[I+4],r[I+5]),b.set(r[I+6],r[I+7],r[I+8]),T.set(a[E+0],a[E+1]),g.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),A.copy(_).add(w).add(b).divideScalar(3);const C=p(A);y(T,E+0,_,C),y(g,E+2,w,C),y(S,E+4,b,C)}}function y(_,w,b,A){A<0&&_.x===1&&(a[w]=_.x-1),b.x===0&&b.z===0&&(a[w]=A/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xa(t.vertices,t.indices,t.radius,t.detail)}}class Qi extends Xa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Qi(t.radius,t.detail)}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ut("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],u=n[i+1]-h,d=(a-h)/u;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new At:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new U,i=[],r=[],a=[],o=new U,l=new de;for(let d=0;d<=t;d++){const v=d/t;i[d]=this.getTangentAt(v,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos($t(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,v))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos($t(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(i[v],d*v)),a[v].crossVectors(i[v],r[v])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class rc extends Un{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new At){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Wh extends rc{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function qa(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,i(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Go=new U,Ho=new U,Dr=new qa,Ir=new qa,Nr=new qa;class Za extends Un{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Ho.subVectors(i[0],i[1]).add(i[0]),c=Ho);const f=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Go.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Go),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),v<1e-4&&(v=y),p<1e-4&&(p=y),Dr.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,v,y,p),Ir.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,v,y,p),Nr.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,v,y,p)}else this.curveType==="catmullrom"&&(Dr.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ir.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Nr.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Dr.calc(l),Ir.calc(l),Nr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Vo(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function $h(s,t){const e=1-s;return e*e*t}function Xh(s,t){return 2*(1-s)*s*t}function qh(s,t){return s*s*t}function ji(s,t,e,n){return $h(s,t)+Xh(s,e)+qh(s,n)}function Zh(s,t){const e=1-s;return e*e*e*t}function Yh(s,t){const e=1-s;return 3*e*e*s*t}function Kh(s,t){return 3*(1-s)*s*s*t}function Jh(s,t){return s*s*s*t}function ts(s,t,e,n,i){return Zh(s,t)+Yh(s,e)+Kh(s,n)+Jh(s,i)}class Qh extends Un{constructor(t=new At,e=new At,n=new At,i=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new At){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ts(t,i.x,r.x,a.x,o.x),ts(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class jh extends Un{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ts(t,i.x,r.x,a.x,o.x),ts(t,i.y,r.y,a.y,o.y),ts(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class td extends Un{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ed extends Un{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nd extends Un{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ji(t,i.x,r.x,a.x),ji(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ya extends Un{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ji(t,i.x,r.x,a.x),ji(t,i.y,r.y,a.y),ji(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class id extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(Vo(o,l.x,c.x,h.x,f.x),Vo(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new At().fromArray(i))}return this}}var sd=Object.freeze({__proto__:null,ArcCurve:Wh,CatmullRomCurve3:Za,CubicBezierCurve:Qh,CubicBezierCurve3:jh,EllipseCurve:rc,LineCurve:td,LineCurve3:ed,QuadraticBezierCurve:nd,QuadraticBezierCurve3:Ya,SplineCurve:id});class we extends Fe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=t/o,u=e/l,d=[],v=[],y=[],p=[];for(let m=0;m<h;m++){const _=m*u-a;for(let w=0;w<c;w++){const b=w*f-r;v.push(b,-_,0),y.push(0,0,1),p.push(w/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){const w=_+c*m,b=_+c*(m+1),A=_+1+c*(m+1),T=_+1+c*m;d.push(w,b,T),d.push(b,A,T)}this.setIndex(d),this.setAttribute("position",new Jt(v,3)),this.setAttribute("normal",new Jt(y,3)),this.setAttribute("uv",new Jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.width,t.height,t.widthSegments,t.heightSegments)}}class oi extends Fe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let f=t;const u=(e-t)/i,d=new U,v=new At;for(let y=0;y<=i;y++){for(let p=0;p<=n;p++){const m=r+p/n*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),v.x=(d.x/e+1)/2,v.y=(d.y/e+1)/2,h.push(v.x,v.y)}f+=u}for(let y=0;y<i;y++){const p=y*(n+1);for(let m=0;m<n;m++){const _=m+p,w=_,b=_+n+1,A=_+n+2,T=_+1;o.push(w,b,T),o.push(b,A,T)}}this.setIndex(o),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Qt extends Fe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new U,u=new U,d=[],v=[],y=[],p=[];for(let m=0;m<=n;m++){const _=[],w=m/n,b=a+w*o,A=t*Math.cos(b),T=Math.sqrt(t*t-A*A);let g=0;m===0&&a===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){const I=S/e,E=i+I*r;f.x=-T*Math.cos(E),f.y=A,f.z=T*Math.sin(E),v.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),p.push(I+g,1-w),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){const w=h[m][_+1],b=h[m][_],A=h[m+1][_],T=h[m+1][_+1];(m!==0||a>0)&&d.push(w,b,T),(m!==n-1||l<Math.PI)&&d.push(b,A,T)}this.setIndex(d),this.setAttribute("position",new Jt(v,3)),this.setAttribute("normal",new Jt(y,3)),this.setAttribute("uv",new Jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Wn extends Fe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],f=[],u=new U,d=new U,v=new U;for(let y=0;y<=n;y++){const p=a+y/n*o;for(let m=0;m<=i;m++){const _=m/i*r;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),v.subVectors(d,u).normalize(),h.push(v.x,v.y,v.z),f.push(m/i),f.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=i;p++){const m=(i+1)*y+p-1,_=(i+1)*(y-1)+p-1,w=(i+1)*(y-1)+p,b=(i+1)*y+p;l.push(m,_,b),l.push(_,w,b)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class cs extends Fe{constructor(t=new Ya(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new U,l=new U,c=new At;let h=new U;const f=[],u=[],d=[],v=[];y(),this.setIndex(v),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(d,2));function y(){for(let w=0;w<e;w++)p(w);p(r===!1?e:0),_(),m()}function p(w){h=t.getPointAt(w/e,h);const b=a.normals[w],A=a.binormals[w];for(let T=0;T<=i;T++){const g=T/i*Math.PI*2,S=Math.sin(g),I=-Math.cos(g);l.x=I*b.x+S*A.x,l.y=I*b.y+S*A.y,l.z=I*b.z+S*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let w=1;w<=e;w++)for(let b=1;b<=i;b++){const A=(i+1)*(w-1)+(b-1),T=(i+1)*w+(b-1),g=(i+1)*w+b,S=(i+1)*(w-1)+b;v.push(A,T,S),v.push(T,g,S)}}function _(){for(let w=0;w<=e;w++)for(let b=0;b<=i;b++)c.x=w/e,c.y=b/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new cs(new sd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Ni(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(Wo(i))i.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Wo(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Ve(s){const t={};for(let e=0;e<s.length;e++){const n=Ni(s[e]);for(const i in n)t[i]=n[i]}return t}function Wo(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function rd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ac(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}const ad={clone:Ni,merge:Ve};var od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ci extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=od,this.fragmentShader=ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ni(t.uniforms),this.uniformsGroups=rd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Wt().setHex(i.value);break;case"v2":this.uniforms[n].value=new At().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ot().fromArray(i.value);break;case"m4":this.uniforms[n].value=new de().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class cd extends ci{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Bt extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class oc extends Bt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new At(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ri('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ri('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class hd extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ih,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class dd extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ur={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&($o(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!$o(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function $o(s){try{const t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class ud{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){const f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){const d=c[f],v=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const fd=new ud;class Ka{constructor(t){this.manager=t!==void 0?t:fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";const Si=new WeakMap;class pd extends Ka{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Ur.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Si.get(a);f===void 0&&(f=[],Si.set(a,f)),f.push({onLoad:e,onError:i})}return a}const o=rs("img");function l(){h(),e&&e(this);const f=Si.get(this)||[];for(let u=0;u<f.length;u++){const d=f[u];d.onLoad&&d.onLoad(this)}Si.delete(this),r.manager.itemEnd(t)}function c(f){h(),i&&i(f),Ur.remove(`image:${t}`);const u=Si.get(this)||[];for(let d=0;d<u.length;d++){const v=u[d];v.onError&&v.onError(f)}Si.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ur.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}}class md extends Ka{constructor(t){super(t)}load(t,e,n,i){const r=new Ue,a=new pd(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Ja extends Le{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class gd extends Ja{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Fr=new de,Xo=new U,qo=new U;class lc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=Ke,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Xo.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xo),qo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qo),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Fr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Fr,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===ss||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Fr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Is=new U,Ns=new Ui,mn=new U;class cc extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Is,Ns,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Is,Ns,mn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Is,Ns,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Is,Ns,mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Hn=new U,Zo=new At,Yo=new At;class sn extends cc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Aa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z)}getViewSize(t,e){return this.getViewBounds(t,Zo,Yo),e.subVectors(Yo,Zo)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(hr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class vd extends lc{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}}class _d extends Ja{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new vd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class hc extends cc{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class xd extends lc{constructor(){super(new hc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yd extends Ja{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new xd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const bi=-90,wi=1;class Ca extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new sn(bi,wi,t,e);i.layers=this.layers,this.add(i);const r=new sn(bi,wi,t,e);r.layers=this.layers,this.add(r);const a=new sn(bi,wi,t,e);a.layers=this.layers,this.add(a);const o=new sn(bi,wi,t,e);o.layers=this.layers,this.add(o);const l=new sn(bi,wi,t,e);l.layers=this.layers,this.add(l);const c=new sn(bi,wi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===un)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Md extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const Ko=new de;class Sd{constructor(t,e,n=0,i=1/0){this.ray=new Wa(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Ha,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ko.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ko),this}intersectObject(t,e=!0,n=[]){return Pa(t,this,n,e),n.sort(Jo),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Pa(t[i],this,n,e);return n.sort(Jo),n}}function Jo(s,t){return s.distance-t.distance}function Pa(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)Pa(r[a],t,e,!0)}}function Qo(s,t,e,n){const i=bd(n);switch(e){case Wl:return s*t;case Xl:return s*t/i.components*i.byteLength;case Oa:return s*t/i.components*i.byteLength;case li:return s*t*2/i.components*i.byteLength;case ka:return s*t*2/i.components*i.byteLength;case $l:return s*t*3/i.components*i.byteLength;case yn:return s*t*4/i.components*i.byteLength;case Ba:return s*t*4/i.components*i.byteLength;case zs:case Gs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Hs:case Vs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jr:case jr:return Math.max(s,16)*Math.max(t,8)/4;case Kr:case Qr:return Math.max(s,8)*Math.max(t,8)/2;case ta:case ea:case ia:case sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case na:case $s:case ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case aa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case oa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case la:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ca:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ha:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case da:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ua:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case fa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case pa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ma:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ga:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case va:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case _a:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case xa:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ya:case Ma:case Sa:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ba:case wa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Xs:case Ea:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bd(s){switch(s){case Ke:case zl:return{byteLength:1,components:1};case is:case Gl:case bn:return{byteLength:2,components:1};case Ua:case Fa:return{byteLength:2,components:4};case Sn:case Na:case xn:return{byteLength:4,components:1};case Hl:case Vl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Da}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Da);function dc(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function wd(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,f=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(s.bindBuffer(c,o),f.length===0)s.bufferSubData(c,0,h);else{f.sort((d,v)=>d.start-v.start);let u=0;for(let d=1;d<f.length;d++){const v=f[u],y=f[d];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,v=f.length;d<v;d++){const y=f[d];s.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Td=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ld=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Id=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ud=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Od=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,kd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Bd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Zd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Yd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tu="gl_FragColor = linearToOutputTexel( gl_FragColor );",eu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,iu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,su=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ru=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,au=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ou=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,du=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,uu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pu=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,gu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,vu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_u=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yu=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Su=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,bu=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Eu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tu=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Au=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ru=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Du=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Iu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Nu=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ou=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ku=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zu=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Gu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Vu=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$u=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qu=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Zu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ku=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ju=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ju=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,tf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ef=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,af=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,of=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,lf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,hf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,df=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ff=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,mf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_f=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,wf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ef=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rf=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Df=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,If=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Nf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ff=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Of=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Wf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$f=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Xf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,qf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Kf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,tp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ep=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,np=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ip=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Vt={alphahash_fragment:Ed,alphahash_pars_fragment:Td,alphamap_fragment:Ad,alphamap_pars_fragment:Rd,alphatest_fragment:Cd,alphatest_pars_fragment:Pd,aomap_fragment:Ld,aomap_pars_fragment:Dd,batching_pars_vertex:Id,batching_vertex:Nd,begin_vertex:Ud,beginnormal_vertex:Fd,bsdfs:Od,iridescence_fragment:kd,bumpmap_pars_fragment:Bd,clipping_planes_fragment:zd,clipping_planes_pars_fragment:Gd,clipping_planes_pars_vertex:Hd,clipping_planes_vertex:Vd,color_fragment:Wd,color_pars_fragment:$d,color_pars_vertex:Xd,color_vertex:qd,common:Zd,defaultnormal_vertex:Yd,displacementmap_pars_vertex:Kd,displacementmap_vertex:Jd,emissivemap_fragment:Qd,emissivemap_pars_fragment:jd,colorspace_fragment:tu,colorspace_pars_fragment:eu,envmap_fragment:nu,envmap_common_pars_fragment:iu,envmap_pars_fragment:su,envmap_pars_vertex:ru,envmap_physical_pars_fragment:gu,envmap_vertex:au,fog_vertex:ou,fog_pars_vertex:lu,fog_fragment:cu,fog_pars_fragment:hu,gradientmap_pars_fragment:du,lightmap_pars_fragment:uu,lights_lambert_fragment:fu,lights_lambert_pars_fragment:pu,lights_pars_begin:mu,lights_toon_fragment:vu,lights_toon_pars_fragment:_u,lights_phong_fragment:xu,lights_phong_pars_fragment:yu,lights_physical_fragment:Mu,lights_physical_pars_fragment:Su,lights_fragment_begin:bu,lights_fragment_maps:wu,lights_fragment_end:Eu,lightprobes_pars_fragment:Tu,logdepthbuf_fragment:Au,logdepthbuf_pars_fragment:Ru,logdepthbuf_pars_vertex:Cu,logdepthbuf_vertex:Pu,map_fragment:Lu,map_pars_fragment:Du,map_particle_fragment:Iu,map_particle_pars_fragment:Nu,metalnessmap_fragment:Uu,metalnessmap_pars_fragment:Fu,morphinstance_vertex:Ou,morphcolor_vertex:ku,morphnormal_vertex:Bu,morphtarget_pars_vertex:zu,morphtarget_vertex:Gu,normal_fragment_begin:Hu,normal_fragment_maps:Vu,normal_pars_fragment:Wu,normal_pars_vertex:$u,normal_vertex:Xu,normalmap_pars_fragment:qu,clearcoat_normal_fragment_begin:Zu,clearcoat_normal_fragment_maps:Yu,clearcoat_pars_fragment:Ku,iridescence_pars_fragment:Ju,opaque_fragment:Qu,packing:ju,premultiplied_alpha_fragment:tf,project_vertex:ef,dithering_fragment:nf,dithering_pars_fragment:sf,roughnessmap_fragment:rf,roughnessmap_pars_fragment:af,shadowmap_pars_fragment:of,shadowmap_pars_vertex:lf,shadowmap_vertex:cf,shadowmask_pars_fragment:hf,skinbase_vertex:df,skinning_pars_vertex:uf,skinning_vertex:ff,skinnormal_vertex:pf,specularmap_fragment:mf,specularmap_pars_fragment:gf,tonemapping_fragment:vf,tonemapping_pars_fragment:_f,transmission_fragment:xf,transmission_pars_fragment:yf,uv_pars_fragment:Mf,uv_pars_vertex:Sf,uv_vertex:bf,worldpos_vertex:wf,background_vert:Ef,background_frag:Tf,backgroundCube_vert:Af,backgroundCube_frag:Rf,cube_vert:Cf,cube_frag:Pf,depth_vert:Lf,depth_frag:Df,distance_vert:If,distance_frag:Nf,equirect_vert:Uf,equirect_frag:Ff,linedashed_vert:Of,linedashed_frag:kf,meshbasic_vert:Bf,meshbasic_frag:zf,meshlambert_vert:Gf,meshlambert_frag:Hf,meshmatcap_vert:Vf,meshmatcap_frag:Wf,meshnormal_vert:$f,meshnormal_frag:Xf,meshphong_vert:qf,meshphong_frag:Zf,meshphysical_vert:Yf,meshphysical_frag:Kf,meshtoon_vert:Jf,meshtoon_frag:Qf,points_vert:jf,points_frag:tp,shadow_vert:ep,shadow_frag:np,sprite_vert:ip,sprite_frag:sp},_t={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},_n={basic:{uniforms:Ve([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Ve([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Ve([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Ve([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Ve([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Ve([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Ve([_t.points,_t.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Ve([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Ve([_t.common,_t.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Ve([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Ve([_t.sprite,_t.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:Ve([_t.common,_t.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:Ve([_t.lights,_t.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};_n.physical={uniforms:Ve([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const Us={r:0,b:0,g:0},rp=new de,uc=new Ot;uc.set(-1,0,0,0,1,0,0,0,1);function ap(s,t,e,n,i,r){const a=new Wt(0);let o=i===!0?0:1,l,c,h=null,f=0,u=null;function d(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){const b=_.backgroundBlurriness>0;w=t.get(w,b)}return w}function v(_){let w=!1;const b=d(_);b===null?p(a,o):b&&b.isColor&&(p(b,1),w=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(_,w){const b=d(w);b&&b.isCubeTexture?(c===void 0&&(c=new P(new he(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Ni(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rp.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(uc),c.material.toneMapped=Yt.getTransfer(b.colorSpace)!==se,(h!==b||f!==b.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new P(new we(2,2),new ci({name:"BackgroundMaterial",uniforms:Ni(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(b.colorSpace)!==se,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,u=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,w){_.getRGB(Us,ac(s)),e.buffers.color.setClear(Us.r,Us.g,Us.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,w=1){a.set(_),o=w,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:v,addToRenderList:y,dispose:m}}function op(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(C,L,G,D,O){let z=!1;const B=f(C,D,G,L);r!==B&&(r=B,c(r.object)),z=d(C,D,G,O),z&&v(C,D,G,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,b(C,L,G,D),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function f(C,L,G,D){const O=D.wireframe===!0;let z=n[L.id];z===void 0&&(z={},n[L.id]=z);const B=C.isInstancedMesh===!0?C.id:0;let q=z[B];q===void 0&&(q={},z[B]=q);let H=q[G.id];H===void 0&&(H={},q[G.id]=H);let K=H[O];return K===void 0&&(K=u(l()),H[O]=K),K}function u(C){const L=[],G=[],D=[];for(let O=0;O<e;O++)L[O]=0,G[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:D,object:C,attributes:{},index:null}}function d(C,L,G,D){const O=r.attributes,z=L.attributes;let B=0;const q=G.getAttributes();for(const H in q)if(q[H].location>=0){const Z=O[H];let ot=z[H];if(ot===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(ot=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(ot=C.instanceColor)),Z===void 0||Z.attribute!==ot||ot&&Z.data!==ot.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function v(C,L,G,D){const O={},z=L.attributes;let B=0;const q=G.getAttributes();for(const H in q)if(q[H].location>=0){let Z=z[H];Z===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor));const ot={};ot.attribute=Z,Z&&Z.data&&(ot.data=Z.data),O[H]=ot,B++}r.attributes=O,r.attributesNum=B,r.index=D}function y(){const C=r.newAttributes;for(let L=0,G=C.length;L<G;L++)C[L]=0}function p(C){m(C,0)}function m(C,L){const G=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;G[C]=1,D[C]===0&&(s.enableVertexAttribArray(C),D[C]=1),O[C]!==L&&(s.vertexAttribDivisor(C,L),O[C]=L)}function _(){const C=r.newAttributes,L=r.enabledAttributes;for(let G=0,D=L.length;G<D;G++)L[G]!==C[G]&&(s.disableVertexAttribArray(G),L[G]=0)}function w(C,L,G,D,O,z,B){B===!0?s.vertexAttribIPointer(C,L,G,O,z):s.vertexAttribPointer(C,L,G,D,O,z)}function b(C,L,G,D){y();const O=D.attributes,z=G.getAttributes(),B=L.defaultAttributeValues;for(const q in z){const H=z[q];if(H.location>=0){let K=O[q];if(K===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(K=C.instanceColor)),K!==void 0){const Z=K.normalized,ot=K.itemSize,Ct=t.get(K);if(Ct===void 0)continue;const Q=Ct.buffer,gt=Ct.type,St=Ct.bytesPerElement,Lt=gt===s.INT||gt===s.UNSIGNED_INT||K.gpuType===Na;if(K.isInterleavedBufferAttribute){const xt=K.data,zt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,xe=K.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Nt=0;Nt<H.locationSize;Nt++)m(H.location+Nt,xt.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Nt=0;Nt<H.locationSize;Nt++)p(H.location+Nt);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let Nt=0;Nt<H.locationSize;Nt++)w(H.location+Nt,ot/H.locationSize,gt,Z,zt*St,(xe+ot/H.locationSize*Nt)*St,Lt)}else{if(K.isInstancedBufferAttribute){for(let xt=0;xt<H.locationSize;xt++)m(H.location+xt,K.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let xt=0;xt<H.locationSize;xt++)p(H.location+xt);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let xt=0;xt<H.locationSize;xt++)w(H.location+xt,ot/H.locationSize,gt,Z,ot*St,ot/H.locationSize*xt*St,Lt)}}else if(B!==void 0){const Z=B[q];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(H.location,Z);break;case 3:s.vertexAttrib3fv(H.location,Z);break;case 4:s.vertexAttrib4fv(H.location,Z);break;default:s.vertexAttrib1fv(H.location,Z)}}}}_()}function A(){I();for(const C in n){const L=n[C];for(const G in L){const D=L[G];for(const O in D){const z=D[O];for(const B in z)h(z[B].object),delete z[B];delete D[O]}}delete n[C]}}function T(C){if(n[C.id]===void 0)return;const L=n[C.id];for(const G in L){const D=L[G];for(const O in D){const z=D[O];for(const B in z)h(z[B].object),delete z[B];delete D[O]}}delete n[C.id]}function g(C){for(const L in n){const G=n[L];for(const D in G){const O=G[D];if(O[C.id]===void 0)continue;const z=O[C.id];for(const B in z)h(z[B].object),delete z[B];delete O[C.id]}}}function S(C){for(const L in n){const G=n[L],D=C.isInstancedMesh===!0?C.id:0,O=G[D];if(O!==void 0){for(const z in O){const B=O[z];for(const q in B)h(B[q].object),delete B[q];delete O[z]}delete G[D],Object.keys(G).length===0&&delete n[L]}}}function I(){E(),a=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:p,disableUnusedAttributes:_}}function lp(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function cp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const g=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(g){return!(g!==yn&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const S=g===bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Ke&&g!==xn&&!S&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:b,maxSamples:A,samples:T}}function hp(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Vn,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const v=f.clippingPlanes,y=f.clipIntersection,p=f.clipShadows,m=s.get(f);if(!i||v===null||v.length===0||r&&!p)r?h(null):c();else{const _=r?0:n,w=_*4;let b=m.clippingState||null;l.value=b,b=h(v,u,w,d);for(let A=0;A!==w;++A)b[A]=e[A];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,v){const y=f!==null?f.length:0;let p=null;if(y!==0){if(p=l.value,v!==!0||p===null){const m=d+y*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,b=d;w!==y;++w,b+=4)a.copy(f[w]).applyMatrix4(_,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}class Qa extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new nc(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new he(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Ai});r.uniforms.tEquirect.value=e;const a=new P(i,r),o=e.minFilter;return e.minFilter===Xn&&(e.minFilter=Xe),new Ca(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const jo=256,dp=3,up=20,fc=256,pc=16,fp=3,pp=new U,mp=new Wt;class Ks{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ca(1,10,null),this._boxMesh=new P(new he(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=pp}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(mp));const p=new Ca(n,i,h);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=v,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=el(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(jo,vh(t))}_fromTexture(t,e){t.mapping===Pi||t.mapping===ns?this._setSize(t.image.length===0?jo:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=tl(t,!1,!1),n=Math.log2(t)-dp;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tl(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Pi||t.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=nl()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=el()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gp(),this._integrationMaterial=vp());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pc);for(let a=0;a<=n;a++){const o=Ks.lodToRoughness(a,n);if(a>n-fp)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(fc*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_p());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}}function tl(s,t,e){return new Qa(s,{minFilter:Xn,generateMipmaps:t,type:bn,colorSpace:qs,depthBuffer:e})}function hs(s,t,e){return new ci({name:s,uniforms:t,vertexShader:Vt.cube_vert,fragmentShader:e,side:qe,blending:Ai,depthTest:!1,depthWrite:!1})}function gp(){return hs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vp(){return hs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _p(){return hs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${up}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function el(){return hs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function nl(){return hs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xp(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===ar||d===or)if(t.has(u)){const v=t.get(u).texture;return o(v,u.mapping)}else{const v=u.image;if(v&&v.height>0){const y=new Qa(v.height);return y.fromEquirectangularTexture(s,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const d=u.mapping,v=d===ar||d===or,y=d===Pi||d===ns;if(v||y){let p=e.get(u);const m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Ks(s)),p=v?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{const _=u.image;return v&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new Ks(s)),p=v?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===ar?u.mapping=Pi:d===or&&(u.mapping=ns),u}function l(u){let d=0;const v=6;for(let y=0;y<v;y++)u[y]!==void 0&&d++;return d===v}function c(u){const d=u.target;d.removeEventListener("dispose",c);const v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function h(u){const d=u.target;d.removeEventListener("dispose",h);const v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function yp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ri("WebGLRenderer: "+n+" extension not supported."),i}}}function Mp(s,t,e,n){const i={},r=new WeakMap,a=new FinalizationRegistry(v=>delete i[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(const p in v.attributes)t.remove(v.attributes[p]);v.removeEventListener("dispose",o),delete i[v.id],a.unregister(v);const y=r.get(v);y&&(t.remove(y),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,y){return i[y.id]!==void 0||(y.addEventListener("dispose",o),i[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(v){const y=v.attributes;for(const p in y)t.update(y[p],s.ARRAY_BUFFER)}function f(v){const y=v.index,p=v.attributes.position;let m=0;if(p===void 0)return;const _=y!==null?y.array.length:p.array.length/3-1,w=p.count>=65535?tc:jl,b=new w(Math.ceil(_/3)*6,1),A=b.array;if(y!==null){const g=y.array;m=y.version;for(let S=0,I=0;S<_;S+=3){const E=g[S+0],C=g[S+1],L=g[S+2];A[I++]=E,A[I++]=C,A[I++]=C,A[I++]=L,A[I++]=L,A[I++]=E}}else{m=p.version;for(let g=0,S=0;g<_;g+=3){const I=g+0,E=g+1,C=g+2;A[S++]=I,A[S++]=E,A[S++]=E,A[S++]=C,A[S++]=C,A[S++]=I}}b.version=m;const T=r.get(v);T&&t.remove(T),r.set(v,b)}function u(v){const y=r.get(v);if(y){const p=v.index;p!==null&&y.version<p.version&&f(v)}else f(v);return r.get(v)}function d(){for(const v in i){const y=i[v].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Sp(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){s.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(s.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let y=0;for(let p=0;p<d;p++)y+=u[p];e.update(y,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function bp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function wp(s,t,e){const n=new WeakMap,i=new ve;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let E=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",E)};var d=E;u!==void 0&&u.texture.dispose();const v=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let b=0;v===!0&&(b=1),y===!0&&(b=2),p===!0&&(b=3);let A=o.attributes.position.count*b,T=1;A>t.maxTextureSize&&(T=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const g=new Float32Array(A*T*4*f),S=new Jl(g,A,T,f);S.type=xn,S.needsUpdate=!0;const I=b*4;for(let C=0;C<f;C++){const L=m[C],G=_[C],D=w[C],O=A*T*4*C;for(let z=0;z<L.count;z++){const B=z*I;v===!0&&(i.fromBufferAttribute(L,z),g[O+B+0]=i.x,g[O+B+1]=i.y,g[O+B+2]=i.z,g[O+B+3]=0),y===!0&&(i.fromBufferAttribute(G,z),g[O+B+4]=i.x,g[O+B+5]=i.y,g[O+B+6]=i.z,g[O+B+7]=0),p===!0&&(i.fromBufferAttribute(D,z),g[O+B+8]=i.x,g[O+B+9]=i.y,g[O+B+10]=i.z,g[O+B+11]=D.itemSize===4?i.w:1)}}u={count:f,texture:S,size:new At(A,T)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let v=0;for(let p=0;p<c.length;p++)v+=c[p];const y=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(s,"morphTargetBaseInfluence",y),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Ep(s,t,e,n,i){let r=new WeakMap;function a(c){const h=i.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const Tp={[Il]:"LINEAR_TONE_MAPPING",[Nl]:"REINHARD_TONE_MAPPING",[Ul]:"CINEON_TONE_MAPPING",[Ia]:"ACES_FILMIC_TONE_MAPPING",[Ol]:"AGX_TONE_MAPPING",[kl]:"NEUTRAL_TONE_MAPPING",[Fl]:"CUSTOM_TONE_MAPPING"};function Ap(s,t,e,n,i,r){const a=new Mn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Fe;h.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Jt([0,2,0,0,2,0],2));const f=new cd({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new P(h,f),d=new hc(-1,1,1,-1,0,1);let v=null,y=null,p=!1,m,_=null,w=[],b=!1;this.setSize=function(A,T){a.setSize(A,T),o!==null&&o.setSize(A,T),l!==null&&l.setSize(A,T);for(let g=0;g<w.length;g++){const S=w[g];S.setSize&&S.setSize(A,T)}},this.setEffects=function(A){w=A,b=w.length>0&&w[0].isRenderPass===!0;const T=a.width,g=a.height;w.length>0&&o===null&&(o=new Mn(T,g,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(T,g,{type:bn,depthBuffer:!1,stencilBuffer:!1}));const S=i===!0&&w.some(I=>I.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ii(T,g),r===!0&&(c.format=qn,c.type=Di)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let I=0;I<w.length;I++){const E=w[I];E.setSize&&E.setSize(T,g),S&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(A,T){if(p||A.toneMapping===Dn&&w.length===0)return!1;if(_=T,T!==null){const g=T.width,S=T.height;(a.width!==g||a.height!==S)&&this.setSize(g,S)}return b===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=Dn,!0},this.hasRenderPass=function(){return b},this.end=function(A,T){A.toneMapping=m,p=!0;let g=a,S=o;for(let I=0;I<w.length;I++){const E=w[I];E.enabled!==!1&&(E.render(A,S,g,T),E.needsSwap!==!1&&(g=S,S=S===o?l:o))}if(v!==A.outputColorSpace||y!==A.toneMapping){v=A.outputColorSpace,y=A.toneMapping,f.defines={},Yt.getTransfer(v)===se&&(f.defines.SRGB_TRANSFER="");const I=Tp[y];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=g.texture,A.setRenderTarget(_),A.render(u,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}const mc=new Ue,gc=new Ii(1,1),vc=new ic(1),_c=new Jl,xc=new Eh,yc=new nc,il=[],sl=[],rl=new Float32Array(16),al=new Float32Array(9),ol=new Float32Array(4);function Oi(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=il[i];if(r===void 0&&(r=new Float32Array(i),il[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ee(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Te(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function js(s,t){let e=sl[t];e===void 0&&(e=new Int32Array(t),sl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Rp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Cp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2fv(this.addr,t),Te(e,t)}}function Pp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;s.uniform3fv(this.addr,t),Te(e,t)}}function Lp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4fv(this.addr,t),Te(e,t)}}function Dp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;ol.set(n),s.uniformMatrix2fv(this.addr,!1,ol),Te(e,n)}}function Ip(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;al.set(n),s.uniformMatrix3fv(this.addr,!1,al),Te(e,n)}}function Np(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;rl.set(n),s.uniformMatrix4fv(this.addr,!1,rl),Te(e,n)}}function Up(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Fp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2iv(this.addr,t),Te(e,t)}}function Op(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;s.uniform3iv(this.addr,t),Te(e,t)}}function kp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4iv(this.addr,t),Te(e,t)}}function Bp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function zp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2uiv(this.addr,t),Te(e,t)}}function Gp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;s.uniform3uiv(this.addr,t),Te(e,t)}}function Hp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4uiv(this.addr,t),Te(e,t)}}function tr(s){return s.version===0&&(s.compareFunction=Yl,s.needsUpdate=!0),s}function Vp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=tr(gc):r=mc,e.setTexture2D(t||r,i)}function Wp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||xc,i)}function $p(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=tr(vc):r=yc,e.setTextureCube(t||r,i)}function Xp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||_c,i)}function qp(s){switch(s){case 5126:return Rp;case 35664:return Cp;case 35665:return Pp;case 35666:return Lp;case 35674:return Dp;case 35675:return Ip;case 35676:return Np;case 5124:case 35670:return Up;case 35667:case 35671:return Fp;case 35668:case 35672:return Op;case 35669:case 35673:return kp;case 5125:return Bp;case 36294:return zp;case 36295:return Gp;case 36296:return Hp;case 35678:case 36198:case 36298:case 36306:case 35682:return Vp;case 35679:case 36299:case 36307:return Wp;case 35680:case 36300:case 36308:case 36293:return $p;case 36289:case 36303:case 36311:case 36292:return Xp}}function Zp(s,t){s.uniform1fv(this.addr,t)}function Yp(s,t){const e=Oi(t,this.size,2);s.uniform2fv(this.addr,e)}function Kp(s,t){const e=Oi(t,this.size,3);s.uniform3fv(this.addr,e)}function Jp(s,t){const e=Oi(t,this.size,4);s.uniform4fv(this.addr,e)}function Qp(s,t){const e=Oi(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function jp(s,t){const e=Oi(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function tm(s,t){const e=Oi(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function em(s,t){s.uniform1iv(this.addr,t)}function nm(s,t){s.uniform2iv(this.addr,t)}function im(s,t){s.uniform3iv(this.addr,t)}function sm(s,t){s.uniform4iv(this.addr,t)}function rm(s,t){s.uniform1uiv(this.addr,t)}function am(s,t){s.uniform2uiv(this.addr,t)}function om(s,t){s.uniform3uiv(this.addr,t)}function lm(s,t){s.uniform4uiv(this.addr,t)}function cm(s,t,e){const n=this.cache,i=t.length,r=js(e,i);Ee(n,r)||(s.uniform1iv(this.addr,r),Te(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=tr(gc):a=mc;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function hm(s,t,e){const n=this.cache,i=t.length,r=js(e,i);Ee(n,r)||(s.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||xc,r[a])}function dm(s,t,e){const n=this.cache,i=t.length,r=js(e,i);Ee(n,r)||(s.uniform1iv(this.addr,r),Te(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=tr(vc):a=yc;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function um(s,t,e){const n=this.cache,i=t.length,r=js(e,i);Ee(n,r)||(s.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||_c,r[a])}function fm(s){switch(s){case 5126:return Zp;case 35664:return Yp;case 35665:return Kp;case 35666:return Jp;case 35674:return Qp;case 35675:return jp;case 35676:return tm;case 5124:case 35670:return em;case 35667:case 35671:return nm;case 35668:case 35672:return im;case 35669:case 35673:return sm;case 5125:return rm;case 36294:return am;case 36295:return om;case 36296:return lm;case 35678:case 36198:case 36298:case 36306:case 35682:return cm;case 35679:case 36299:case 36307:return hm;case 35680:case 36300:case 36308:case 36293:return dm;case 36289:case 36303:case 36311:case 36292:return um}}class pm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qp(e.type)}}class mm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fm(e.type)}}class gm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Or=/(\w+)(\])?(\[|\.)?/g;function ll(s,t){s.seq.push(t),s.map[t.id]=t}function vm(s,t,e){const n=s.name,i=n.length;for(Or.lastIndex=0;;){const r=Or.exec(n),a=Or.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){ll(e,c===void 0?new pm(o,s,t):new mm(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new gm(o),ll(e,f)),e=f}}}class Ws{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);vm(o,l,this)}const i=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function cl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const _m=37297;let xm=0;function ym(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const hl=new Ot;function Mm(s){Yt._getMatrix(hl,Yt.workingColorSpace,s);const t=`mat3( ${hl.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(s)){case Zs:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function dl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ym(s.getShaderSource(t),o)}else return r}function Sm(s,t){const e=Mm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const bm={[Il]:"Linear",[Nl]:"Reinhard",[Ul]:"Cineon",[Ia]:"ACESFilmic",[Ol]:"AgX",[kl]:"Neutral",[Fl]:"Custom"};function wm(s,t){const e=bm[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fs=new U;function Em(){Yt.getLuminanceCoefficients(Fs);const s=Fs.x.toFixed(4),t=Fs.y.toFixed(4),e=Fs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zi).join(`
`)}function Am(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Zi(s){return s!==""}function ul(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Cm=/^[ \t]*#include +<([\w\d./]+)>/gm;function La(s){return s.replace(Cm,Pm)}function Pm(s,t){const e=Vt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return La(e)}const Lm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pl(s){return s.replace(Lm,Dm)}function Dm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ml(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Im={[Bs]:"SHADOWMAP_TYPE_PCF",[qi]:"SHADOWMAP_TYPE_VSM"};function Nm(s){return Im[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Um={[ns]:"ENVMAP_MODE_REFRACTION"};function Fm(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Um[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Om={[Dl]:"ENVMAP_BLENDING_MULTIPLY",[th]:"ENVMAP_BLENDING_MIX",[eh]:"ENVMAP_BLENDING_ADD"};function km(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Om[s.combine]||"ENVMAP_BLENDING_NONE"}function Bm(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Nm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Fm(e),f=km(e),u=Tm(e),d=Am(r),v=i.createProgram();let y,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Zi).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Zi).join(`
`),p.length>0&&(p+=`
`)):(y=[ml(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zi).join(`
`),p=[ml(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Dn?"#define TONE_MAPPING":"",e.toneMapping!==Dn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Dn?wm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,Sm("linearToOutputTexel",e.outputColorSpace),Em(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zi).join(`
`)),a=La(a),a=ul(a,e),a=fl(a,e),o=La(o),o=ul(o,e),o=fl(o,e),a=pl(a),o=pl(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===Mo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=m+y+a,w=m+p+o,b=cl(i,i.VERTEX_SHADER,_),A=cl(i,i.FRAGMENT_SHADER,w);i.attachShader(v,b),i.attachShader(v,A),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(E){if(s.debug.checkShaderErrors){const C=i.getProgramInfoLog(v)||"",L=i.getShaderInfoLog(b)||"",G=i.getShaderInfoLog(A)||"",D=C.trim(),O=L.trim(),z=G.trim();let B=!0,q=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,b,A);else{const H=dl(i,b,"vertex"),K=dl(i,A,"fragment");jt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+H+`
`+K)}else D!==""?Ut("WebGLProgram: Program Info Log:",D):(O===""||z==="")&&(q=!1);q&&(E.diagnostics={runnable:B,programLog:D,vertexShader:{log:O,prefix:y},fragmentShader:{log:z,prefix:p}})}i.deleteShader(b),i.deleteShader(A),g=new Ws(i,v),S=Rm(i,v)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(v,_m)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=A,this}let zm=0;class Gm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Hm(t),e.set(t,n)),n}}class Hm{constructor(t){this.id=zm++,this.code=t,this.usedTimes=0}}function Vm(s){return s===li||s===$s||s===Xs}function Wm(s,t,e,n,i,r){const a=new Ha,o=new Gm,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,S,I,E,C,L){const G=E.fog,D=C.geometry,O=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=t.get(g.envMap||O,z),q=u[g.type];let H=n.precision;g.precision!==null&&(H=n.getMaxPrecision(g.precision),H!==g.precision&&Ut("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead."));const K=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Z=K!==void 0?K.length:0;let ot=0;D.morphAttributes.position!==void 0&&(ot=1),D.morphAttributes.normal!==void 0&&(ot=2),D.morphAttributes.color!==void 0&&(ot=3);let Ct,Q,gt,St;if(q){const vt=_n[q];Ct=vt.vertexShader,Q=vt.fragmentShader}else{Ct=g.vertexShader,Q=g.fragmentShader;const vt=o.getVertexShaderStage(g),ie=o.getFragmentShaderStage(g);o.update(g,vt,ie),gt=vt.id,St=ie.id}const Lt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),zt=C.isInstancedMesh===!0,xe=C.isBatchedMesh===!0,Nt=!!g.map,ne=!!g.matcap,ae=!!B,Xt=ae&&B.isPMREMTexture===!0,De=!!g.aoMap,Se=!!g.lightMap,$e=!!g.bumpMap&&g.wireframe===!1,me=!!g.normalMap,pn=!!g.displacementMap,Ae=!!g.emissiveMap,Je=!!g.metalnessMap,Qe=!!g.roughnessMap,je=g.anisotropy>0,k=g.clearcoat>0,tn=g.diffuseRoughness>0,ue=g.dispersion>0,fe=g.retroreflectivity>0,mt=g.iridescence>0,be=g.sheen>0,Dt=g.transmission>0,Ft=je&&!!g.anisotropyMap,R=k&&!!g.clearcoatMap,x=k&&!!g.clearcoatNormalMap,W=k&&!!g.clearcoatRoughnessMap,nt=tn&&!!g.diffuseRoughnessMap,et=mt&&!!g.iridescenceMap,lt=mt&&!!g.iridescenceThicknessMap,ft=be&&!!g.sheenColorMap,J=be&&!!g.sheenRoughnessMap,j=!!g.specularMap,ht=!!g.specularColorMap,N=!!g.specularIntensityMap,tt=Dt&&!!g.transmissionMap,Y=Dt&&!!g.thicknessMap,dt=!!g.gradientMap,at=!!g.alphaMap,ct=g.alphaTest>0,Rt=!!g.alphaHash,Ht=!!g.extensions;let it=Dn;g.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(it=s.toneMapping);const Pt=Xt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Gt={shaderID:q,shaderType:g.type,shaderName:g.name,vertexShader:Ct,fragmentShader:Q,defines:g.defines,customVertexShaderID:gt,customFragmentShaderID:St,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:xe,batchingColor:xe&&C._colorsTexture!==null,instancing:zt,instancingColor:zt&&C.instanceColor!==null,instancingMorph:zt&&C.morphTexture!==null,outputColorSpace:Lt===null?s.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Nt,matcap:ne,envMap:ae,envMapMode:ae&&B.mapping,envMapPMREM:Xt,envMapMaxLod:Xt?Pt.length-1:null,envMapSize:Xt?Pt[0].width:null,aoMap:De,lightMap:Se,bumpMap:$e,normalMap:me,displacementMap:pn,emissiveMap:Ae,normalMapObjectSpace:me&&g.normalMapType===sh,normalMapTangentSpace:me&&g.normalMapType===Ta,packedNormalMap:me&&g.normalMapType===Ta&&Vm(g.normalMap.format),metalnessMap:Je,roughnessMap:Qe,anisotropy:je,anisotropyMap:Ft,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:x,clearcoatRoughnessMap:W,diffuseRoughness:tn,diffuseRoughnessMap:nt,dispersion:ue,retroreflection:fe,iridescence:mt,iridescenceMap:et,iridescenceThicknessMap:lt,sheen:be,sheenColorMap:ft,sheenRoughnessMap:J,specularMap:j,specularColorMap:ht,specularIntensityMap:N,transmission:Dt,transmissionMap:tt,thicknessMap:Y,gradientMap:dt,opaque:g.transparent===!1&&g.blending===Ji&&g.alphaToCoverage===!1,alphaMap:at,alphaTest:ct,alphaHash:Rt,combine:g.combine,mapUv:Nt&&d(g.map.channel),aoMapUv:De&&d(g.aoMap.channel),lightMapUv:Se&&d(g.lightMap.channel),bumpMapUv:$e&&d(g.bumpMap.channel),normalMapUv:me&&d(g.normalMap.channel),displacementMapUv:pn&&d(g.displacementMap.channel),emissiveMapUv:Ae&&d(g.emissiveMap.channel),metalnessMapUv:Je&&d(g.metalnessMap.channel),roughnessMapUv:Qe&&d(g.roughnessMap.channel),anisotropyMapUv:Ft&&d(g.anisotropyMap.channel),clearcoatMapUv:R&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(g.sheenRoughnessMap.channel),specularMapUv:j&&d(g.specularMap.channel),specularColorMapUv:ht&&d(g.specularColorMap.channel),specularIntensityMapUv:N&&d(g.specularIntensityMap.channel),transmissionMapUv:tt&&d(g.transmissionMap.channel),thicknessMapUv:Y&&d(g.thicknessMap.channel),alphaMapUv:at&&d(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(me||je),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(Nt||at),fog:!!G,useFog:g.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&me===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ot,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:Nt&&g.map.isVideoTexture===!0&&Yt.getTransfer(g.map.colorSpace)===se,decodeVideoTextureEmissive:Ae&&g.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(g.emissiveMap.colorSpace)===se,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ge,flipSided:g.side===qe,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ht&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&g.extensions.multiDraw===!0||xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function y(g){const S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(const I in g.defines)S.push(I),S.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(p(S,g),m(S,g),S.push(s.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function p(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function m(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function _(g){const S=u[g.type];let I;if(S){const E=_n[S];I=ad.clone(E.uniforms)}else I=g.uniforms;return I}function w(g,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new Bm(s,S,g,i),c.push(I),h.set(S,I)),I}function b(g){if(--g.usedTimes===0){const S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:y,getUniforms:_,acquireProgram:w,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:T}}function $m(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Xm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function gl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function vl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,v,y,p,m){let _=s[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:v,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:m},s[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=v,_.materialVariant=a(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=p,_.group=m),t++,_}function l(u,d,v,y,p,m,_){_.reversedDepth===!0&&(p=-p);const w=o(u,d,v,y,p,m);v.transmission>0?n.push(w):v.transparent===!0?i.push(w):e.push(w)}function c(u,d,v,y,p,m){const _=o(u,d,v,y,p,m);v.transmission>0?n.unshift(_):v.transparent===!0?i.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||Xm),n.length>1&&n.sort(d||gl),i.length>1&&i.sort(d||gl)}function f(){for(let u=t,d=s.length;u<d;u++){const v=s[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function qm(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new vl,s.set(n,[a])):i>=r.length?(a=new vl,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Zm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Wt};break;case"SpotLight":e={position:new U,direction:new U,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function Ym(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Km=0;function Jm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Qm(s){const t=new Zm,e=Ym(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const i=new U,r=new de,a=new de;function o(c){let h=0,f=0,u=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let d=0,v=0,y=0,p=0,m=0,_=0,w=0,b=0,A=0,T=0,g=0,S=0,I=0,E=0;c.sort(Jm);for(let L=0,G=c.length;L<G;L++){const D=c[L],O=D.color,z=D.intensity,B=D.distance;let q=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===li?q=D.shadow.map.texture:q=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=O.r*z,f+=O.g*z,u+=O.b*z;else if(D.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(D.sh.coefficients[H],z);E++}else if(D.isSunLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const K=D.shadow,Z=e.get(D);Z.shadowIntensity=K.intensity,Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[v]=Z,n.sunShadowMap[v]=q;const ot=K.getViewportCount();for(let Ct=0;Ct<ot;Ct++)n.sunShadowMatrix[y+Ct]=K.getMatrix(Ct),n.sunShadowCascade[y+Ct]=K._cascadeData[Ct];y+=ot,v++}n.sun[d]=H,d++}else if(D.isDirectionalLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const K=D.shadow,Z=e.get(D);Z.shadowIntensity=K.intensity,Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize=K.mapSize,n.directionalShadow[p]=Z,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=D.shadow.matrix,A++}n.directional[p]=H,p++}else if(D.isSpotLight){const H=t.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(O).multiplyScalar(z),H.distance=B,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[_]=H;const K=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,K.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[_]=K.matrix,D.castShadow){const Z=e.get(D);Z.shadowIntensity=K.intensity,Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize=K.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=q,g++}_++}else if(D.isRectAreaLight){const H=t.get(D);H.color.copy(O).multiplyScalar(z),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=H,w++}else if(D.isPointLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){const K=D.shadow,Z=e.get(D);Z.shadowIntensity=K.intensity,Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize=K.mapSize,Z.shadowCameraNear=K.camera.near,Z.shadowCameraFar=K.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=D.shadow.matrix,T++}n.point[m]=H,m++}else if(D.isHemisphereLight){const H=t.get(D);H.skyColor.copy(D.color).multiplyScalar(z),H.groundColor.copy(D.groundColor).multiplyScalar(z),n.hemi[b]=H,b++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const C=n.hash;(C.sunLength!==d||C.directionalLength!==p||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==w||C.hemiLength!==b||C.numSunShadows!==v||C.numDirectionalShadows!==A||C.numPointShadows!==T||C.numSpotShadows!==g||C.numSpotMaps!==S||C.numLightProbes!==E)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=w,n.point.length=m,n.hemi.length=b,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=E,C.sunLength=d,C.directionalLength=p,C.pointLength=m,C.spotLength=_,C.rectAreaLength=w,C.hemiLength=b,C.numSunShadows=v,C.numDirectionalShadows=A,C.numPointShadows=T,C.numSpotShadows=g,C.numSpotMaps=S,C.numLightProbes=E,n.version=Km++)}function l(c,h){let f=0,u=0,d=0,v=0,y=0,p=0;const m=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){const b=c[_];if(b.isSunLight){const A=n.sun[f];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),f++}else if(b.isDirectionalLight){const A=n.directional[u];A.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),u++}else if(b.isSpotLight){const A=n.spot[v];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),v++}else if(b.isRectAreaLight){const A=n.rectArea[y];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){const A=n.point[d];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const A=n.hemi[p];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function _l(s){const t=new Qm(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jm(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new _l(s),t.set(i,[o])):r>=a.length?(o=new _l(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const t0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,n0=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],i0=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],xl=new de,Wi=new U,kr=new U;function s0(s,t,e){let n=new as;const i=new At,r=new At,a=new ve,o=new hd,l=new dd,c={},h=e.maxTextureSize,f={[Nn]:qe,[qe]:Nn,[Ge]:Ge},u=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:t0,fragmentShader:e0}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const v=new Fe;v.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new P(v,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bs;let m=this.type;this.render=function(T,g,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Cl&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bs);const I=s.getRenderTarget(),E=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Ai),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const G=m!==this.type;G&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(O=>O.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,O=T.length;D<O;D++){const z=T[D],B=z.shadow;if(B===void 0){Ut("WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const q=B.getFrameExtents();i.multiply(q),r.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/q.x),i.x=r.x*q.x,B.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/q.y),i.y=r.y*q.y,B.mapSize.y=r.y));const H=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||G===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===qi){if(z.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Mn(i.x,i.y,{format:li,type:bn,minFilter:Xe,magFilter:Xe,generateMipmaps:!1}),B.map.texture.name=z.name+".shadowMap",B.map.depthTexture=new Ii(i.x,i.y,xn),B.map.depthTexture.name=z.name+".shadowMapDepth",B.map.depthTexture.format=Yn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ne,B.map.depthTexture.magFilter=Ne}else z.isPointLight?(B.map=new Qa(i.x),B.map.depthTexture=new ic(i.x,Sn)):(B.map=new Mn(i.x,i.y),B.map.depthTexture=new Ii(i.x,i.y,Sn)),B.map.depthTexture.name=z.name+".shadowMap",B.map.depthTexture.format=Yn,this.type===Bs?(B.map.depthTexture.compareFunction=H?Zl:ql,B.map.depthTexture.minFilter=Xe,B.map.depthTexture.magFilter=Xe):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ne,B.map.depthTexture.magFilter=Ne);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);const K=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();z.isPointLight!==!0&&B.updateMatrices(z,S);const Z=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let ot=0;ot<K;ot++){const Ct=B.getCamera(ot);if(z.isPointLight){const Q=B.camera,gt=B.matrix,St=z.distance||Q.far;St!==Q.far&&(Q.far=St,Q.updateProjectionMatrix()),Wi.setFromMatrixPosition(z.matrixWorld),Q.position.copy(Wi),kr.copy(Q.position),kr.add(n0[ot]),Q.up.copy(i0[ot]),Q.lookAt(kr),Q.updateMatrixWorld(),gt.makeTranslation(-Wi.x,-Wi.y,-Wi.z),xl.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(xl,Q.coordinateSystem,Q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,ot),s.clear();else{ot===0&&(s.setRenderTarget(B.map),s.clear());const Q=B.getViewport(ot);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),L.viewport(a)}n=B.getFrustum(ot),b(g,S,Ct,z,Z,this.type)}B.isPointLightShadow!==!0&&this.type===qi&&_(B,S),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(I,E,C)};function _(T,g){const S=t.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Mn(i.x,i.y,{format:li,type:bn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(g,null,S,u,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(g,null,S,d,y,null)}function w(T,g,S,I){let E=null;const C=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)E=C;else if(E=S.isPointLight===!0?l:o,s.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const L=E.uuid,G=g.uuid;let D=c[L];D===void 0&&(D={},c[L]=D);let O=D[G];O===void 0&&(O=E.clone(),D[G]=O,g.addEventListener("dispose",A)),E=O}if(E.visible=g.visible,E.wireframe=g.wireframe,I===qi?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:f[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const L=s.properties.get(E);L.light=S}return E}function b(T,g,S,I,E,C){if(T.visible===!1)return;if(T.layers.test(E)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===qi)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const D=t.update(T),O=T.material;if(Array.isArray(O)){const z=D.groups;for(let B=0,q=z.length;B<q;B++){const H=z[B],K=O[H.materialIndex];if(K&&K.visible){const Z=w(T,K,I,C);T.onBeforeShadow(s,T,g,S,D,Z,H),s.renderBufferDirect(S,null,D,Z,T,H),T.onAfterShadow(s,T,g,S,D,Z,H)}}}else if(O.visible){const z=w(T,O,I,C);T.onBeforeShadow(s,T,g,S,D,z,null),s.renderBufferDirect(S,null,D,z,T,null),T.onAfterShadow(s,T,g,S,D,z,null)}}const G=T.children;for(let D=0,O=G.length;D<O;D++)b(G[D],g,S,I,E,C)}function A(T){T.target.removeEventListener("dispose",A);for(const S in c){const I=c[S],E=T.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function r0(s,t){function e(){let N=!1;const tt=new ve;let Y=null;const dt=new ve(0,0,0,0);return{setMask:function(at){Y!==at&&!N&&(s.colorMask(at,at,at,at),Y=at)},setLocked:function(at){N=at},setClear:function(at,ct,Rt,Ht,it){it===!0&&(at*=Ht,ct*=Ht,Rt*=Ht),tt.set(at,ct,Rt,Ht),dt.equals(tt)===!1&&(s.clearColor(at,ct,Rt,Ht),dt.copy(tt))},reset:function(){N=!1,Y=null,dt.set(-1,0,0,0)}}}function n(){let N=!1,tt=!1,Y=null,dt=null,at=null;return{setReversed:function(ct){if(tt!==ct){const Rt=t.get("EXT_clip_control");ct?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),tt=ct;const Ht=at;at=null,this.setClear(Ht)}},getReversed:function(){return tt},setTest:function(ct){ct?xt(s.DEPTH_TEST):zt(s.DEPTH_TEST)},setMask:function(ct){Y!==ct&&!N&&(s.depthMask(ct),Y=ct)},setFunc:function(ct){if(tt&&(ct=mh[ct]),dt!==ct){switch(ct){case Hr:s.depthFunc(s.NEVER);break;case Vr:s.depthFunc(s.ALWAYS);break;case Wr:s.depthFunc(s.LESS);break;case es:s.depthFunc(s.LEQUAL);break;case $r:s.depthFunc(s.EQUAL);break;case Xr:s.depthFunc(s.GEQUAL);break;case qr:s.depthFunc(s.GREATER);break;case Zr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}dt=ct}},setLocked:function(ct){N=ct},setClear:function(ct){at!==ct&&(at=ct,tt&&(ct=1-ct),s.clearDepth(ct))},reset:function(){N=!1,Y=null,dt=null,at=null,tt=!1}}}function i(){let N=!1,tt=null,Y=null,dt=null,at=null,ct=null,Rt=null,Ht=null,it=null;return{setTest:function(Pt){N||(Pt?xt(s.STENCIL_TEST):zt(s.STENCIL_TEST))},setMask:function(Pt){tt!==Pt&&!N&&(s.stencilMask(Pt),tt=Pt)},setFunc:function(Pt,Gt,vt){(Y!==Pt||dt!==Gt||at!==vt)&&(s.stencilFunc(Pt,Gt,vt),Y=Pt,dt=Gt,at=vt)},setOp:function(Pt,Gt,vt){(ct!==Pt||Rt!==Gt||Ht!==vt)&&(s.stencilOp(Pt,Gt,vt),ct=Pt,Rt=Gt,Ht=vt)},setLocked:function(Pt){N=Pt},setClear:function(Pt){it!==Pt&&(s.clearStencil(Pt),it=Pt)},reset:function(){N=!1,tt=null,Y=null,dt=null,at=null,ct=null,Rt=null,Ht=null,it=null}}}const r=new e,a=new n,o=new i;let l={};const c=new WeakMap;let h={},f={},u={},d=new WeakMap,v=[],y=null,p=!1,m=null,_=null,w=null,b=null,A=null,T=null,g=null,S=new Wt(0,0,0),I=0,E=!1,C=null,L=null,G=null,D=null,O=null;const z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,q=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=q>=2);let K=null,Z={};const ot=s.getParameter(s.SCISSOR_BOX),Ct=s.getParameter(s.VIEWPORT),Q=new ve().fromArray(ot),gt=new ve().fromArray(Ct);function St(N,tt,Y,dt){const at=new Uint8Array(4),ct=s.createTexture();s.bindTexture(N,ct),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Rt=0;Rt<Y;Rt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(tt,0,s.RGBA,1,1,dt,0,s.RGBA,s.UNSIGNED_BYTE,at):s.texImage2D(tt+Rt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,at);return ct}const Lt={};Lt[s.TEXTURE_2D]=St(s.TEXTURE_2D,s.TEXTURE_2D,1),Lt[s.TEXTURE_CUBE_MAP]=St(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[s.TEXTURE_2D_ARRAY]=St(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Lt[s.TEXTURE_3D]=St(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(s.DEPTH_TEST),a.setFunc(es),$e(!1),me(vo),xt(s.CULL_FACE),De(Ai);function xt(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function zt(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function xe(N,tt){return u[N]!==tt?(s.bindFramebuffer(N,tt),u[N]=tt,N===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=tt),N===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=tt),!0):!1}function Nt(N,tt){let Y=v,dt=!1;if(N){Y=d.get(tt),Y===void 0&&(Y=[],d.set(tt,Y));const at=N.textures;if(Y.length!==at.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let ct=0,Rt=at.length;ct<Rt;ct++)Y[ct]=s.COLOR_ATTACHMENT0+ct;Y.length=at.length,dt=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,dt=!0);dt&&s.drawBuffers(Y)}function ne(N){return y!==N?(s.useProgram(N),y=N,!0):!1}const ae={[Ti]:s.FUNC_ADD,[Oc]:s.FUNC_SUBTRACT,[kc]:s.FUNC_REVERSE_SUBTRACT};ae[Bc]=s.MIN,ae[zc]=s.MAX;const Xt={[Gc]:s.ZERO,[Hc]:s.ONE,[Vc]:s.SRC_COLOR,[Pl]:s.SRC_ALPHA,[Yc]:s.SRC_ALPHA_SATURATE,[qc]:s.DST_COLOR,[$c]:s.DST_ALPHA,[Wc]:s.ONE_MINUS_SRC_COLOR,[Ll]:s.ONE_MINUS_SRC_ALPHA,[Zc]:s.ONE_MINUS_DST_COLOR,[Xc]:s.ONE_MINUS_DST_ALPHA,[Kc]:s.CONSTANT_COLOR,[Jc]:s.ONE_MINUS_CONSTANT_COLOR,[Qc]:s.CONSTANT_ALPHA,[jc]:s.ONE_MINUS_CONSTANT_ALPHA};function De(N,tt,Y,dt,at,ct,Rt,Ht,it,Pt){if(N===Ai){p===!0&&(zt(s.BLEND),p=!1);return}if(p===!1&&(xt(s.BLEND),p=!0),N!==Fc){if(N!==m||Pt!==E){if((_!==Ti||A!==Ti)&&(s.blendEquation(s.FUNC_ADD),_=Ti,A=Ti),Pt)switch(N){case Ji:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _o:s.blendFunc(s.ONE,s.ONE);break;case xo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case yo:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:jt("WebGLState: Invalid blending: ",N);break}else switch(N){case Ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _o:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case xo:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yo:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",N);break}w=null,b=null,T=null,g=null,S.set(0,0,0),I=0,m=N,E=Pt}return}at=at||tt,ct=ct||Y,Rt=Rt||dt,(tt!==_||at!==A)&&(s.blendEquationSeparate(ae[tt],ae[at]),_=tt,A=at),(Y!==w||dt!==b||ct!==T||Rt!==g)&&(s.blendFuncSeparate(Xt[Y],Xt[dt],Xt[ct],Xt[Rt]),w=Y,b=dt,T=ct,g=Rt),(Ht.equals(S)===!1||it!==I)&&(s.blendColor(Ht.r,Ht.g,Ht.b,it),S.copy(Ht),I=it),m=N,E=!1}function Se(N,tt){N.side===Ge?zt(s.CULL_FACE):xt(s.CULL_FACE);let Y=N.side===qe;tt&&(Y=!Y),$e(Y),N.blending===Ji&&N.transparent===!1?De(Ai):De(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const dt=N.stencilWrite;o.setTest(dt),dt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ae(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):zt(s.SAMPLE_ALPHA_TO_COVERAGE)}function $e(N){C!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),C=N)}function me(N){N!==Nc?(xt(s.CULL_FACE),N!==L&&(N===vo?s.cullFace(s.BACK):N===Uc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):zt(s.CULL_FACE),L=N}function pn(N){N!==G&&(B&&s.lineWidth(N),G=N)}function Ae(N,tt,Y){N?(xt(s.POLYGON_OFFSET_FILL),(D!==tt||O!==Y)&&(D=tt,O=Y,a.getReversed()&&(tt=-tt,Y=-Y),s.polygonOffset(tt,Y))):zt(s.POLYGON_OFFSET_FILL)}function Je(N){N?xt(s.SCISSOR_TEST):zt(s.SCISSOR_TEST)}function Qe(N){N===void 0&&(N=s.TEXTURE0+z-1),K!==N&&(s.activeTexture(N),K=N)}function je(N,tt,Y){Y===void 0&&(K===null?Y=s.TEXTURE0+z-1:Y=K);let dt=Z[Y];dt===void 0&&(dt={type:void 0,texture:void 0},Z[Y]=dt),(dt.type!==N||dt.texture!==tt)&&(K!==Y&&(s.activeTexture(Y),K=Y),s.bindTexture(N,tt||Lt[N]),dt.type=N,dt.texture=tt)}function k(){const N=Z[K];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function tn(){try{s.compressedTexImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function ue(){try{s.compressedTexImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function fe(){try{s.texSubImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function mt(){try{s.texSubImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function be(){try{s.compressedTexSubImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function Dt(){try{s.compressedTexSubImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function Ft(){try{s.texStorage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function R(){try{s.texStorage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function x(){try{s.texImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function W(){try{s.texImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function nt(N){return f[N]!==void 0?f[N]:s.getParameter(N)}function et(N,tt){f[N]!==tt&&(s.pixelStorei(N,tt),f[N]=tt)}function lt(N){Q.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Q.copy(N))}function ft(N){gt.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),gt.copy(N))}function J(N,tt){let Y=c.get(tt);Y===void 0&&(Y=new WeakMap,c.set(tt,Y));let dt=Y.get(N);dt===void 0&&(dt=s.getUniformBlockIndex(tt,N.name),s.uniformBlockBinding(tt,dt,dt),Y.set(N,dt))}function j(N,tt,Y){const at=c.get(tt).get(N);l[at]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,at,Y),l[at]=Y)}function ht(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,Z={},u={},l={},d=new WeakMap,v=[],y=null,p=!1,m=null,_=null,w=null,b=null,A=null,T=null,g=null,S=new Wt(0,0,0),I=0,E=!1,C=null,L=null,G=null,D=null,O=null,Q.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:zt,bindFramebuffer:xe,drawBuffers:Nt,useProgram:ne,setBlending:De,setMaterial:Se,setFlipSided:$e,setCullFace:me,setLineWidth:pn,setPolygonOffset:Ae,setScissorTest:Je,activeTexture:Qe,bindTexture:je,unbindTexture:k,compressedTexImage2D:tn,compressedTexImage3D:ue,texImage2D:x,texImage3D:W,pixelStorei:et,getParameter:nt,updateUBOMapping:J,uniformBlockBinding:j,texStorage2D:Ft,texStorage3D:R,texSubImage2D:fe,texSubImage3D:mt,compressedTexSubImage2D:be,compressedTexSubImage3D:Dt,scissor:lt,viewport:ft,reset:ht}}function a0(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,f=new Set;let u;const d=new WeakMap,v=new Set,y=new FinalizationRegistry(R=>v.delete(R));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,x){return p?new OffscreenCanvas(R,x):rs("canvas")}function _(R,x,W){let nt=1;const et=Ft(R);if((et.width>W||et.height>W)&&(nt=W/Math.max(et.width,et.height)),nt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const lt=Math.floor(nt*et.width),ft=Math.floor(nt*et.height);u===void 0&&(u=m(lt,ft));const J=x?m(lt,ft):u;return J.width=lt,J.height=ft,J.getContext("2d").drawImage(R,0,0,lt,ft),Ut("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+lt+"x"+ft+")."),J}else return"data"in R&&Ut("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function w(R){return R.generateMipmaps}function b(R){s.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(R,x,W,nt,et,lt=!1){if(R!==null){if(s[R]!==void 0)return s[R];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ft;nt&&(ft=t.get("EXT_texture_norm16"),ft||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=x;if(x===s.RED&&(W===s.FLOAT&&(J=s.R32F),W===s.HALF_FLOAT&&(J=s.R16F),W===s.UNSIGNED_BYTE&&(J=s.R8),W===s.UNSIGNED_SHORT&&ft&&(J=ft.R16_EXT),W===s.SHORT&&ft&&(J=ft.R16_SNORM_EXT)),x===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.R8UI),W===s.UNSIGNED_SHORT&&(J=s.R16UI),W===s.UNSIGNED_INT&&(J=s.R32UI),W===s.BYTE&&(J=s.R8I),W===s.SHORT&&(J=s.R16I),W===s.INT&&(J=s.R32I)),x===s.RG&&(W===s.FLOAT&&(J=s.RG32F),W===s.HALF_FLOAT&&(J=s.RG16F),W===s.UNSIGNED_BYTE&&(J=s.RG8),W===s.UNSIGNED_SHORT&&ft&&(J=ft.RG16_EXT),W===s.SHORT&&ft&&(J=ft.RG16_SNORM_EXT)),x===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RG8UI),W===s.UNSIGNED_SHORT&&(J=s.RG16UI),W===s.UNSIGNED_INT&&(J=s.RG32UI),W===s.BYTE&&(J=s.RG8I),W===s.SHORT&&(J=s.RG16I),W===s.INT&&(J=s.RG32I)),x===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RGB8UI),W===s.UNSIGNED_SHORT&&(J=s.RGB16UI),W===s.UNSIGNED_INT&&(J=s.RGB32UI),W===s.BYTE&&(J=s.RGB8I),W===s.SHORT&&(J=s.RGB16I),W===s.INT&&(J=s.RGB32I)),x===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),W===s.UNSIGNED_INT&&(J=s.RGBA32UI),W===s.BYTE&&(J=s.RGBA8I),W===s.SHORT&&(J=s.RGBA16I),W===s.INT&&(J=s.RGBA32I)),x===s.RGB&&(W===s.UNSIGNED_SHORT&&ft&&(J=ft.RGB16_EXT),W===s.SHORT&&ft&&(J=ft.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),x===s.RGBA){const j=lt?Zs:Yt.getTransfer(et);W===s.FLOAT&&(J=s.RGBA32F),W===s.HALF_FLOAT&&(J=s.RGBA16F),W===s.UNSIGNED_BYTE&&(J=j===se?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&ft&&(J=ft.RGBA16_EXT),W===s.SHORT&&ft&&(J=ft.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function g(R,x){let W;return R?x===null||x===Sn||x===Di?W=s.DEPTH24_STENCIL8:x===xn?W=s.DEPTH32F_STENCIL8:x===is&&(W=s.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Sn||x===Di?W=s.DEPTH_COMPONENT24:x===xn?W=s.DEPTH_COMPONENT32F:x===is&&(W=s.DEPTH_COMPONENT16),W}function S(R,x){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ne&&R.minFilter!==Xe?Math.log2(Math.max(x.width,x.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?x.mipmaps.length:1}function I(R){const x=new WeakRef(R);n.get(R).__ref=x,v.add(x),y.register(R,x,x)}function E(R){const x=n.get(R).__ref;x!==void 0&&(v.delete(x),y.unregister(x))}function C(R){G(R.target)}function L(R){D(R.target)}function G(R){R.removeEventListener("dispose",C),E(R),z(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function D(R){R.removeEventListener("dispose",L),E(R),q(R)}function O(){for(const R of v){const x=R.deref();x!==void 0&&(x.isRenderTarget===!0?D(x):G(x))}v.clear(),f.clear()}function z(R){const x=n.get(R);if(x.__webglInit===void 0)return;const W=R.source,nt=d.get(W);if(nt){const et=nt[x.__cacheKey];et.usedTimes--,et.usedTimes===0&&B(R),Object.keys(nt).length===0&&d.delete(W)}n.remove(R)}function B(R){const x=n.get(R);s.deleteTexture(x.__webglTexture);const W=R.source,nt=d.get(W);delete nt[x.__cacheKey],a.memory.textures--}function q(R){const x=n.get(R);x.__depthDisposeCallback&&x.__depthDisposeCallback();const W=R.depthTexture;if(W&&W.renderTarget===R&&G(W),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(x.__webglFramebuffer[et]))for(let lt=0;lt<x.__webglFramebuffer[et].length;lt++)s.deleteFramebuffer(x.__webglFramebuffer[et][lt]);else s.deleteFramebuffer(x.__webglFramebuffer[et]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[et])}else{if(Array.isArray(x.__webglFramebuffer))for(let et=0;et<x.__webglFramebuffer.length;et++)s.deleteFramebuffer(x.__webglFramebuffer[et]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let et=0;et<x.__webglColorRenderbuffer.length;et++)x.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[et]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const nt=R.textures;for(let et=0,lt=nt.length;et<lt;et++){const ft=n.get(nt[et]);ft.__webglTexture&&(s.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(nt[et])}n.remove(R)}let H=0;function K(){H=0}function Z(){return H}function ot(R){H=R}function Ct(){const R=H;return R>=i.maxTextures&&Ut("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),H+=1,R}function Q(R){const x=[];return x.push(R.wrapS),x.push(R.wrapT),x.push(R.wrapR||0),x.push(R.magFilter),x.push(R.minFilter),x.push(R.anisotropy),x.push(R.internalFormat),x.push(R.format),x.push(R.type),x.push(R.generateMipmaps),x.push(R.mipmapsAutoUpdate),x.push(R.premultiplyAlpha),x.push(R.flipY),x.push(R.unpackAlignment),x.push(R.colorSpace),x.join()}function gt(R,x){const W=n.get(R);if(R.isVideoTexture&&be(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){const nt=R.image;if(nt===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(W,R,x);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+x)}function St(R,x){const W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Se(W,R,x);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+x)}function Lt(R,x){const W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Se(W,R,x);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+x)}function xt(R,x){const W=n.get(R);if(R.version>0&&W.__version!==R.version){$e(W,R,x);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+x)}const zt={[Li]:s.REPEAT,[Ln]:s.CLAMP_TO_EDGE,[Yr]:s.MIRRORED_REPEAT},xe={[Ne]:s.NEAREST,[nh]:s.NEAREST_MIPMAP_NEAREST,[fs]:s.NEAREST_MIPMAP_LINEAR,[Xe]:s.LINEAR,[lr]:s.LINEAR_MIPMAP_NEAREST,[Xn]:s.LINEAR_MIPMAP_LINEAR},Nt={[ah]:s.NEVER,[Yl]:s.ALWAYS,[oh]:s.LESS,[ql]:s.LEQUAL,[lh]:s.EQUAL,[Zl]:s.GEQUAL,[ch]:s.GREATER,[hh]:s.NOTEQUAL};function ne(R,x){if(x.type===xn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Xe||x.magFilter===lr||x.magFilter===fs||x.magFilter===Xn||x.minFilter===Xe||x.minFilter===lr||x.minFilter===fs||x.minFilter===Xn)&&Ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,zt[x.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,zt[x.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,zt[x.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,xe[x.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,xe[x.minFilter]),x.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Nt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ne||x.minFilter!==fs&&x.minFilter!==Xn||x.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ae(R,x){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,x.addEventListener("dispose",C),I(x));const nt=x.source;let et=d.get(nt);et===void 0&&(et={},d.set(nt,et));const lt=Q(x);if(lt!==R.__cacheKey){et[lt]===void 0&&(et[lt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),et[lt].usedTimes++;const ft=et[R.__cacheKey];ft!==void 0&&(et[R.__cacheKey].usedTimes--,ft.usedTimes===0&&B(x)),R.__cacheKey=lt,R.__webglTexture=et[lt].texture}return W}function Xt(R,x,W){return Math.floor(Math.floor(R/W)/x)}function De(R,x,W,nt){const lt=R.updateRanges;if(lt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,x.width,x.height,W,nt,x.data);else{lt.sort((N,tt)=>N.start-tt.start);let ft=0;for(let N=1;N<lt.length;N++){const tt=lt[ft],Y=lt[N],dt=tt.start+tt.count,at=Xt(Y.start,x.width,4),ct=Xt(tt.start,x.width,4);Y.start<=dt+1&&at===ct&&Xt(Y.start+Y.count-1,x.width,4)===at?tt.count=Math.max(tt.count,Y.start+Y.count-tt.start):(++ft,lt[ft]=Y)}lt.length=ft+1;const J=e.getParameter(s.UNPACK_ROW_LENGTH),j=e.getParameter(s.UNPACK_SKIP_PIXELS),ht=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,x.width);for(let N=0,tt=lt.length;N<tt;N++){const Y=lt[N],dt=Math.floor(Y.start/4),at=Math.ceil(Y.count/4),ct=dt%x.width,Rt=Math.floor(dt/x.width),Ht=at,it=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(s.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(s.TEXTURE_2D,0,ct,Rt,Ht,it,W,nt,x.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,J),e.pixelStorei(s.UNPACK_SKIP_PIXELS,j),e.pixelStorei(s.UNPACK_SKIP_ROWS,ht)}}function Se(R,x,W){let nt=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(nt=s.TEXTURE_3D);const et=ae(R,x),lt=x.source;e.bindTexture(nt,R.__webglTexture,s.TEXTURE0+W);const ft=n.get(lt);if(lt.version!==ft.__version||et===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const it=Yt.getPrimaries(Yt.workingColorSpace),Pt=x.colorSpace===$n?null:Yt.getPrimaries(x.colorSpace),Gt=x.colorSpace===$n||it===Pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment);let j=_(x.image,!1,i.maxTextureSize);j=Dt(x,j);const ht=r.convert(x.format,x.colorSpace),N=r.convert(x.type);let tt=T(x.internalFormat,ht,N,x.normalized,x.colorSpace,x.isVideoTexture);ne(nt,x);let Y;const dt=x.mipmaps,at=x.isVideoTexture!==!0,ct=ft.__version===void 0||et===!0,Rt=lt.dataReady,Ht=S(x,j);if(x.isDepthTexture)tt=g(x.format===qn,x.type),ct&&(at?e.texStorage2D(s.TEXTURE_2D,1,tt,j.width,j.height):e.texImage2D(s.TEXTURE_2D,0,tt,j.width,j.height,0,ht,N,null));else if(x.isDataTexture)if(dt.length>0){at&&ct&&e.texStorage2D(s.TEXTURE_2D,Ht,tt,dt[0].width,dt[0].height);for(let it=0,Pt=dt.length;it<Pt;it++)Y=dt[it],at?Rt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Y.width,Y.height,ht,N,Y.data):e.texImage2D(s.TEXTURE_2D,it,tt,Y.width,Y.height,0,ht,N,Y.data);x.generateMipmaps=!1}else at?(ct&&e.texStorage2D(s.TEXTURE_2D,Ht,tt,j.width,j.height),Rt&&De(x,j,ht,N)):e.texImage2D(s.TEXTURE_2D,0,tt,j.width,j.height,0,ht,N,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){at&&ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ht,tt,dt[0].width,dt[0].height,j.depth);for(let it=0,Pt=dt.length;it<Pt;it++)if(Y=dt[it],x.format!==yn)if(ht!==null)if(at){if(Rt)if(x.layerUpdates.size>0){const Gt=Qo(Y.width,Y.height,x.format,x.type);for(const vt of x.layerUpdates){const ie=Y.data.subarray(vt*Gt/Y.data.BYTES_PER_ELEMENT,(vt+1)*Gt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,vt,Y.width,Y.height,1,ht,ie)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,j.depth,ht,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,tt,Y.width,Y.height,j.depth,0,Y.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?Rt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,j.depth,ht,N,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,tt,Y.width,Y.height,j.depth,0,ht,N,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{at&&ct&&e.texStorage2D(s.TEXTURE_2D,Ht,tt,dt[0].width,dt[0].height);for(let it=0,Pt=dt.length;it<Pt;it++)Y=dt[it],x.format!==yn?ht!==null?at?Rt&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,Y.width,Y.height,ht,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,it,tt,Y.width,Y.height,0,Y.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?Rt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Y.width,Y.height,ht,N,Y.data):e.texImage2D(s.TEXTURE_2D,it,tt,Y.width,Y.height,0,ht,N,Y.data)}else if(x.isDataArrayTexture)if(at){if(ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ht,tt,j.width,j.height,j.depth),Rt)if(x.layerUpdates.size>0){const it=Qo(j.width,j.height,x.format,x.type);for(const Pt of x.layerUpdates){const Gt=j.data.subarray(Pt*it/j.data.BYTES_PER_ELEMENT,(Pt+1)*it/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Pt,j.width,j.height,1,ht,N,Gt)}x.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ht,N,j.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,tt,j.width,j.height,j.depth,0,ht,N,j.data);else if(x.isData3DTexture)at?(ct&&e.texStorage3D(s.TEXTURE_3D,Ht,tt,j.width,j.height,j.depth),Rt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ht,N,j.data)):e.texImage3D(s.TEXTURE_3D,0,tt,j.width,j.height,j.depth,0,ht,N,j.data);else if(x.isFramebufferTexture){if(ct)if(at)e.texStorage2D(s.TEXTURE_2D,Ht,tt,j.width,j.height);else{let it=j.width,Pt=j.height;for(let Gt=0;Gt<Ht;Gt++)e.texImage2D(s.TEXTURE_2D,Gt,tt,it,Pt,0,ht,N,null),it>>=1,Pt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in s){const it=s.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),j.parentNode!==it){it.appendChild(j),f.add(x),it.onpaint=Pt=>{const Gt=Pt.changedElements;for(const vt of f)Gt.includes(vt.image)&&(vt.needsUpdate=!0)},it.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,j);else{const Gt=s.RGBA,vt=s.RGBA,ie=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Gt,vt,ie,j)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(dt.length>0){if(at&&ct){const it=Ft(dt[0]);e.texStorage2D(s.TEXTURE_2D,Ht,tt,it.width,it.height)}for(let it=0,Pt=dt.length;it<Pt;it++)Y=dt[it],at?Rt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,ht,N,Y):e.texImage2D(s.TEXTURE_2D,it,tt,ht,N,Y);x.generateMipmaps=!1}else if(at){if(ct){const it=Ft(j);e.texStorage2D(s.TEXTURE_2D,Ht,tt,it.width,it.height)}Rt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht,N,j)}else e.texImage2D(s.TEXTURE_2D,0,tt,ht,N,j);w(x)&&x.mipmapsAutoUpdate===!0&&b(nt),ft.__version=lt.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function $e(R,x,W){if(x.image.length!==6)return;const nt=ae(R,x),et=x.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+W);const lt=n.get(et);if(et.version!==lt.__version||nt===!0){e.activeTexture(s.TEXTURE0+W);const ft=Yt.getPrimaries(Yt.workingColorSpace),J=x.colorSpace===$n?null:Yt.getPrimaries(x.colorSpace),j=x.colorSpace===$n||ft===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const ht=x.isCompressedTexture||x.image[0].isCompressedTexture,N=x.image[0]&&x.image[0].isDataTexture,tt=[];for(let vt=0;vt<6;vt++)!ht&&!N?tt[vt]=_(x.image[vt],!0,i.maxCubemapSize):tt[vt]=N?x.image[vt].image:x.image[vt],tt[vt]=Dt(x,tt[vt]);const Y=tt[0],dt=r.convert(x.format,x.colorSpace),at=r.convert(x.type);let ct=T(x.internalFormat,dt,at,x.normalized,x.colorSpace);const Rt=x.isVideoTexture!==!0,Ht=lt.__version===void 0||nt===!0,it=et.dataReady;let Pt=S(x,Y);ne(s.TEXTURE_CUBE_MAP,x);let Gt;if(x.isDepthTexture){if(ct=g(x.format===qn,x.type),Ht)if(Rt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ct,Y.width,Y.height);else for(let vt=0;vt<6;vt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ct,Y.width,Y.height,0,dt,at,null)}else if(ht){Rt&&Ht&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Pt,ct,Y.width,Y.height);for(let vt=0;vt<6;vt++){Gt=tt[vt].mipmaps;for(let ie=0;ie<Gt.length;ie++){const Re=Gt[ie];x.format!==yn?dt!==null?Rt?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ie,0,0,Re.width,Re.height,dt,Re.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ie,ct,Re.width,Re.height,0,Re.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ie,0,0,Re.width,Re.height,dt,at,Re.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ie,ct,Re.width,Re.height,0,dt,at,Re.data)}}}else{if(Gt=x.mipmaps,Rt&&Ht){Gt.length>0&&Pt++;const vt=Ft(tt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Pt,ct,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(N){Rt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,tt[vt].width,tt[vt].height,dt,at,tt[vt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ct,tt[vt].width,tt[vt].height,0,dt,at,tt[vt].data);for(let ie=0;ie<Gt.length;ie++){const Fn=Gt[ie].image[vt].image;Rt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ie+1,0,0,Fn.width,Fn.height,dt,at,Fn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ie+1,ct,Fn.width,Fn.height,0,dt,at,Fn.data)}}else{Rt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,dt,at,tt[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ct,dt,at,tt[vt]);for(let ie=0;ie<Gt.length;ie++){const Re=Gt[ie];Rt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ie+1,0,0,dt,at,Re.image[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ie+1,ct,dt,at,Re.image[vt])}}}w(x)&&x.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),lt.__version=et.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function me(R,x,W,nt,et,lt){const ft=r.convert(W.format,W.colorSpace),J=r.convert(W.type),j=T(W.internalFormat,ft,J,W.normalized,W.colorSpace),ht=n.get(x),N=n.get(W);if(N.__renderTarget=x,!ht.__hasExternalTextures){const tt=Math.max(1,x.width>>lt),Y=Math.max(1,x.height>>lt);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,lt,j,tt,Y,x.depth,0,ft,J,null):e.texImage2D(et,lt,j,tt,Y,0,ft,J,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),mt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,et,N.__webglTexture,0,fe(x)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,et,N.__webglTexture,lt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function pn(R,x,W){if(s.bindRenderbuffer(s.RENDERBUFFER,R),x.depthBuffer){const nt=x.depthTexture,et=nt&&nt.isDepthTexture?nt.type:null,lt=g(x.stencilBuffer,et),ft=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;mt(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe(x),lt,x.width,x.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe(x),lt,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,lt,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,R)}else{const nt=x.textures;for(let et=0;et<nt.length;et++){const lt=nt[et],ft=r.convert(lt.format,lt.colorSpace),J=r.convert(lt.type),j=T(lt.internalFormat,ft,J,lt.normalized,lt.colorSpace);mt(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe(x),j,x.width,x.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe(x),j,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,j,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ae(R,x,W){const nt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const et=n.get(x.depthTexture);et.__renderTarget=x;const lt=nt?x.depthTexture.image[0]:x.depthTexture.image;(!et.__webglTexture||lt.width!==x.width||lt.height!==x.height)&&(lt.width=x.width,lt.height=x.height,x.depthTexture.needsUpdate=!0),nt?xt(x.depthTexture,0):gt(x.depthTexture,0);const ft=et.__webglTexture,J=fe(x),j=nt?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,ht=x.depthTexture.format===qn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(x.depthTexture.format===Yn)mt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,j,ft,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,ht,j,ft,0);else if(x.depthTexture.format===qn)mt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,j,ft,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,ht,j,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(R){const x=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==R.depthTexture){const nt=R.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),nt){const et=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,nt.removeEventListener("dispose",et)};nt.addEventListener("dispose",et),x.__depthDisposeCallback=et}x.__boundDepthTexture=nt}if(R.depthTexture&&!x.__autoAllocateDepthBuffer)if(W)for(let nt=0;nt<6;nt++)Ae(x.__webglFramebuffer[nt],R,nt);else R.texture.mipmaps.length>0?Ae(x.__webglFramebuffer[0],R,0):Ae(x.__webglFramebuffer,R,0);else if(W){x.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[nt]),x.__webglDepthbuffer[nt]===void 0)x.__webglDepthbuffer[nt]=s.createRenderbuffer(),pn(x.__webglDepthbuffer[nt],R,!1);else{const et=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=x.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,lt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),pn(x.__webglDepthbuffer,R,!1);else{const et=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,lt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Qe(R,x,W){const nt=n.get(R);x!==void 0&&me(nt.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Je(R)}function je(R){const x=R.texture,W=n.get(R),nt=n.get(x);R.addEventListener("dispose",L),I(R);const et=R.textures,lt=R.isWebGLCubeRenderTarget===!0,ft=et.length>1;if(ft||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=x.version,a.memory.textures++),lt){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(x.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let j=0;j<x.mipmaps.length;j++)W.__webglFramebuffer[J][j]=s.createFramebuffer()}else W.__webglFramebuffer[J]=s.createFramebuffer()}else{if(x.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<x.mipmaps.length;J++)W.__webglFramebuffer[J]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(ft)for(let J=0,j=et.length;J<j;J++){const ht=n.get(et[J]);ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&mt(R)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<et.length;J++){const j=et[J];W.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[J]);const ht=r.convert(j.format,j.colorSpace),N=r.convert(j.type),tt=T(j.internalFormat,ht,N,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),Y=fe(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,tt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,W.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),pn(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(lt){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),ne(s.TEXTURE_CUBE_MAP,x);for(let J=0;J<6;J++)if(x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)me(W.__webglFramebuffer[J][j],R,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else me(W.__webglFramebuffer[J],R,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(x)?b(s.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let J=0,j=et.length;J<j;J++){const ht=et[J],N=n.get(ht);let tt=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,N.__webglTexture),ne(tt,ht),me(W.__webglFramebuffer,R,ht,s.COLOR_ATTACHMENT0+J,tt,0),w(ht)&&b(tt)}e.unbindTexture()}else{let J=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,nt.__webglTexture),ne(J,x),x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)me(W.__webglFramebuffer[j],R,x,s.COLOR_ATTACHMENT0,J,j);else me(W.__webglFramebuffer,R,x,s.COLOR_ATTACHMENT0,J,0);w(x)?b(J):x.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Je(R)}function k(R){const x=R.textures;for(let W=0,nt=x.length;W<nt;W++){const et=x[W];if(w(et)&&et.mipmapsAutoUpdate===!0){const lt=A(R),ft=n.get(et).__webglTexture;e.bindTexture(lt,ft),b(lt),e.unbindTexture()}}}const tn=[];function ue(R){if(R.samples>0){if(mt(R)===!1){const x=R.textures,W=R.width,nt=R.height;let et=s.COLOR_BUFFER_BIT;const lt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=n.get(R),J=x.length>1;if(J)for(let ht=0;ht<x.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ht=0;ht<x.length;ht++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);const N=n.get(x[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,N,0)}s.blitFramebuffer(0,0,W,nt,0,0,W,nt,et,s.NEAREST),l===!0&&(tn.length=0,tn.push(s.COLOR_ATTACHMENT0+ht),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&tn.push(lt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,tn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let ht=0;ht<x.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);const N=n.get(x[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,N,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const x=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function fe(R){return Math.min(i.maxSamples,R.samples)}function mt(R){const x=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function be(R){const x=a.render.frame;h.get(R)!==x&&(h.set(R,x),R.update())}function Dt(R,x){const W=R.colorSpace,nt=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==qs&&W!==$n&&(Yt.getTransfer(W)===se?(nt!==yn||et!==Ke)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",W)),x}function Ft(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ct,this.resetTextureUnits=K,this.getTextureUnits=Z,this.setTextureUnits=ot,this.setTexture2D=gt,this.setTexture2DArray=St,this.setTexture3D=Lt,this.setTextureCube=xt,this.rebindTextures=Qe,this.setupRenderTarget=je,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=me,this.useMultisampledRTT=mt,this.dispose=O}function o0(s,t){function e(n,i=$n){let r;const a=Yt.getTransfer(i);if(n===Ke)return s.UNSIGNED_BYTE;if(n===Ua)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Fa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Hl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Vl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===zl)return s.BYTE;if(n===Gl)return s.SHORT;if(n===is)return s.UNSIGNED_SHORT;if(n===Na)return s.INT;if(n===Sn)return s.UNSIGNED_INT;if(n===xn)return s.FLOAT;if(n===bn)return s.HALF_FLOAT;if(n===Wl)return s.ALPHA;if(n===$l)return s.RGB;if(n===yn)return s.RGBA;if(n===Yn)return s.DEPTH_COMPONENT;if(n===qn)return s.DEPTH_STENCIL;if(n===Xl)return s.RED;if(n===Oa)return s.RED_INTEGER;if(n===li)return s.RG;if(n===ka)return s.RG_INTEGER;if(n===Ba)return s.RGBA_INTEGER;if(n===zs||n===Gs||n===Hs||n===Vs)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kr||n===Jr||n===Qr||n===jr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ta||n===ea||n===na||n===ia||n===sa||n===$s||n===ra)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ta||n===ea)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===na)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ia)return r.COMPRESSED_R11_EAC;if(n===sa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$s)return r.COMPRESSED_RG11_EAC;if(n===ra)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===aa||n===oa||n===la||n===ca||n===ha||n===da||n===ua||n===fa||n===pa||n===ma||n===ga||n===va||n===_a||n===xa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===aa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===la)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ca)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ha)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===da)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ua)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ma)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ga)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===va)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_a)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ya||n===Ma||n===Sa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ya)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ma)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ba||n===wa||n===Xs||n===Ea)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ba)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ea)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Di?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const l0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class h0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new sc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ci({vertexShader:l0,fragmentShader:c0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new P(new we(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class d0 extends hi{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,v=null;const y=typeof XRWebGLBinding<"u",p=new h0,m={},_=e.getContextAttributes();let w=null,b=null;const A=[],T=[],g=new At;let S=null,I=null;const E=new sn;E.viewport=new ve;const C=new sn;C.viewport=new ve;const L=[E,C],G=new Md;let D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let gt=A[Q];return gt===void 0&&(gt=new vr,A[Q]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Q){let gt=A[Q];return gt===void 0&&(gt=new vr,A[Q]=gt),gt.getGripSpace()},this.getHand=function(Q){let gt=A[Q];return gt===void 0&&(gt=new vr,A[Q]=gt),gt.getHandSpace()};function z(Q){const gt=T.indexOf(Q.inputSource);if(gt===-1)return;const St=A[gt];St!==void 0&&(St.update(Q.inputSource,Q.frame,c||a),St.dispatchEvent({type:Q.type,data:Q.inputSource}))}function B(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",q);for(let Q=0;Q<A.length;Q++){const gt=T[Q];gt!==null&&(T[Q]=null,A[Q].disconnect(gt))}D=null,O=null,p.reset();for(const Q in m)delete m[Q];if(t.setRenderTarget(w),d=null,u=null,f=null,i=null,b=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),I!==null){const Q=I.camera;Q.fov=I.fov,Q.zoom=I.zoom,Q.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",B),i.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Lt=null,xt=null;_.depth&&(xt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=_.stencil?qn:Yn,Lt=_.stencil?Di:Sn);const zt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(zt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Mn(u.textureWidth,u.textureHeight,{format:yn,type:Ke,depthTexture:new Ii(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const St={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,St),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Mn(d.framebufferWidth,d.framebufferHeight,{format:yn,type:Ke,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ct.setContext(i),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(Q){for(let gt=0;gt<Q.removed.length;gt++){const St=Q.removed[gt],Lt=T.indexOf(St);Lt>=0&&(T[Lt]=null,A[Lt].disconnect(St))}for(let gt=0;gt<Q.added.length;gt++){const St=Q.added[gt];let Lt=T.indexOf(St);if(Lt===-1){for(let zt=0;zt<A.length;zt++)if(zt>=T.length){T.push(St),Lt=zt;break}else if(T[zt]===null){T[zt]=St,Lt=zt;break}if(Lt===-1)break}const xt=A[Lt];xt&&xt.connect(St)}}function H(Q,gt){gt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(gt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let gt=Q.near,St=Q.far;p.texture!==null&&(p.depthNear>0&&(gt=p.depthNear),p.depthFar>0&&(St=p.depthFar)),G.near=C.near=E.near=gt,G.far=C.far=E.far=St,(D!==G.near||O!==G.far)&&(i.updateRenderState({depthNear:G.near,depthFar:G.far}),D=G.near,O=G.far),G.layers.mask=Q.layers.mask|6,E.layers.mask=G.layers.mask&-5,C.layers.mask=G.layers.mask&-3;const Lt=Q.parent,xt=G.cameras;H(G,Lt);for(let zt=0;zt<xt.length;zt++)H(xt[zt],Lt);G.projectionMatrix.copy(E.projectionMatrix),G.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&Q.isPerspectiveCamera&&(I={camera:Q,fov:Q.fov,zoom:Q.zoom}),K(Q,G,Lt)};function K(Q,gt,St){St===null?Q.matrix.copy(gt.matrixWorld):(Q.matrix.copy(St.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(gt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(gt.projectionMatrix),Q.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Aa*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(G)},this.getCameraTexture=function(Q){return m[Q]};let Z=null;function ot(Q,gt){if(h=gt.getViewerPose(c||a),v=gt,h!==null){const St=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Lt=!1;St.length!==G.cameras.length&&(G.cameras.length=0,Lt=!0);for(let Nt=0;Nt<St.length;Nt++){const ne=St[Nt];let ae=null;if(d!==null)ae=d.getViewport(ne);else{const De=f.getViewSubImage(u,ne);ae=De.viewport,Nt===0&&(t.setRenderTargetTextures(b,De.colorTexture,De.depthStencilTexture),t.setRenderTarget(b))}let Xt=L[Nt];Xt===void 0&&(Xt=new sn,Xt.layers.enable(Nt),Xt.viewport=new ve,L[Nt]=Xt),Xt.matrix.fromArray(ne.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(ne.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(ae.x,ae.y,ae.width,ae.height),Nt===0&&(G.matrix.copy(Xt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Lt===!0&&G.cameras.push(Xt)}const xt=i.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){f=n.getBinding();const Nt=f.getDepthInformation(St[0]);Nt&&Nt.isValid&&Nt.texture&&p.init(Nt,i.renderState)}if(xt&&xt.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let Nt=0;Nt<St.length;Nt++){const ne=St[Nt].camera;if(ne){let ae=m[ne];ae||(ae=new sc,m[ne]=ae);const Xt=f.getCameraImage(ne);ae.sourceTexture=Xt}}}}for(let St=0;St<A.length;St++){const Lt=T[St],xt=A[St];Lt!==null&&xt!==void 0&&xt.update(Lt,gt,c||a)}Z&&Z(Q,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),v=null}const Ct=new dc;Ct.setAnimationLoop(ot),this.setAnimationLoop=function(Q){Z=Q},this.dispose=function(){}}}const u0=new de,Mc=new Ot;Mc.set(-1,0,0,0,1,0,0,0,1);function f0(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,ac(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,_,w,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),v(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,w):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===qe&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===qe&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const _=t.get(m),w=_.envMap,b=_.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(u0.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Mc),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=w*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qe&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){const _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function p0(s,t,e,n){let i={},r={};function a(_,w){const b=w.program;n.uniformBlockBinding(_,b,i[_.id])}function o(_,w){let b=i[_.id];b===void 0&&(v(_),b=l(_),i[_.id]=b,_.addEventListener("dispose",p));const A=w.program;n.updateUBOMapping(_,A);const T=t.render.frame;r[_.id]!==T&&(c(_),r[_.id]=T)}function l(_){const w=s.createBuffer(),b=_.__size,A=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,b,A),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(_){const w=i[_.id],b=_.uniforms,A=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let T=0,g=b.length;T<g;T++){const S=b[T];if(Array.isArray(S))for(let I=0,E=S.length;I<E;I++)h(S[I],T,I,A);else h(S,T,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,w,b,A){if(u(_,w,b,A)===!0){const T=_.__offset,g=_.value;if(Array.isArray(g)){let S=0;for(let I=0;I<g.length;I++){const E=g[I],C=y(E,!0);f(E,_.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,_.__data)}}function f(_,w,b){typeof _=="number"||typeof _=="boolean"?w[b]=_:_.isMatrix3?(w[b]=_.elements[0],w[b+1]=_.elements[1],w[b+2]=_.elements[2],w[b+3]=0,w[b+4]=_.elements[3],w[b+5]=_.elements[4],w[b+6]=_.elements[5],w[b+7]=0,w[b+8]=_.elements[6],w[b+9]=_.elements[7],w[b+10]=_.elements[8],w[b+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-b),b):_.toArray(w,b)}function u(_,w,b,A){const T=_.value,g=w+"_"+b;if(Array.isArray(T)){A[g]===void 0&&(A[g]=[]);const S=A[g];let I=!1;for(let E=0;E<T.length;E++)d(T[E],S,E)===!0&&(I=!0);return I}return d(T,A,g)}function d(_,w,b){if(w[b]===void 0)return typeof _=="number"||typeof _=="boolean"?w[b]=_:ArrayBuffer.isView(_)?w[b]=_.slice():w[b]=_.clone(),!0;{const A=w[b];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return w[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function v(_){const w=_.uniforms;let b=0;const A=16;for(let g=0,S=w.length;g<S;g++){const I=Array.isArray(w[g])?w[g]:[w[g]];for(let E=0,C=I.length;E<C;E++){const L=I[E],G=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(w[g])||Array.isArray(L.value);let O=b;for(let B=0,q=G.length;B<q;B++){const H=G[B],K=y(H,D),Z=b%A,ot=Z%K.boundary,Ct=Z+ot;b+=ot,Ct!==0&&A-Ct<K.storage&&(b+=A-Ct),B===0&&(O=b),b+=K.storage}const z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new z((b-O)/Float32Array.BYTES_PER_ELEMENT),L.__offset=O}}const T=b%A;return T>0&&(b+=A-T),_.__size=b,_.__cache={},this}function y(_,w){const b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(_){const w=_.target;w.removeEventListener("dispose",p),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function m(){for(const _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:m}}const m0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let gn=null;function g0(){return gn===null&&(gn=new Gh(m0,16,16,li,bn),gn.name="DFG_LUT",gn.minFilter=Xe,gn.magFilter=Xe,gn.wrapS=Ln,gn.wrapT=Ln,gn.generateMipmaps=!1,gn.needsUpdate=!0),gn}class v0{constructor(t={}){const{canvas:e=fh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Ke}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;const y=d,p=new Set([Ba,ka,Oa]),m=new Set([Ke,Sn,is,Di,Ua,Fa]),_=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]};let A=null,T=null;const g=[],S=[];let I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let C=!1,L=null,G=null,D=null,O=null;this._outputColorSpace=pe;let z=0,B=0,q=null,H=-1,K=null;const Z=new ve,ot=new ve;let Ct=null;const Q=new Wt(0);let gt=0,St=e.width,Lt=e.height,xt=1,zt=null,xe=null;const Nt=new ve(0,0,St,Lt),ne=new ve(0,0,St,Lt);let ae=!1;const Xt=new as,De=new $a;let Se=!1,$e=!1;const me=new de,pn=new U,Ae=new ve,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qe=!1;function je(){return q===null?xt:1}let k=n;function tn(M,F){return e.getContext(M,F)}let ue,fe,mt,be,Dt,Ft,R,x,W,nt,et,lt,ft,J,j,ht,N,tt,Y,dt,at,ct,Rt;try{const M={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Da}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),k===null){const F="webgl2";if(k=tn(F,M),k===null)throw tn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(M){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),jt("WebGLRenderer: "+M.message),M}function Ht(){ue=new yp(k),ue.init(),at=new o0(k,ue),fe=new cp(k,ue,t,at),mt=new r0(k,ue),fe.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),G=k.createFramebuffer(),D=k.createFramebuffer(),O=k.createFramebuffer(),be=new bp(k),Dt=new $m,Ft=new a0(k,ue,mt,Dt,fe,at,be),R=new xp(E),x=new wd(k),ct=new op(k,x),W=new Mp(k,x,be,ct),nt=new Ep(k,W,x,ct,be),tt=new wp(k,fe,Ft),j=new hp(Dt),et=new Wm(E,R,ue,fe,ct,j),lt=new f0(E,Dt),ft=new qm,J=new jm(ue),N=new ap(E,R,mt,nt,v,l),ht=new s0(E,nt,fe),Rt=new p0(k,be,fe,mt),Y=new lp(k,ue,be),dt=new Sp(k,ue,be),be.programs=et.programs,E.capabilities=fe,E.extensions=ue,E.properties=Dt,E.renderLists=ft,E.shadowMap=ht,E.state=mt,E.info=be}y!==Ke&&(I=new Ap(y,e.width,e.height,o,i,r));const it=new d0(E,k);this.xr=it,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const M=ue.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=ue.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(M){M!==void 0&&(xt=M,this.setSize(St,Lt,!1))},this.getSize=function(M){return M.set(St,Lt)},this.setSize=function(M,F,X=!0){if(it.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}St=M,Lt=F,e.width=Math.floor(M*xt),e.height=Math.floor(F*xt),X===!0&&(e.style.width=M+"px",e.style.height=F+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(St*xt,Lt*xt).floor()},this.setDrawingBufferSize=function(M,F,X){St=M,Lt=F,xt=X,e.width=Math.floor(M*X),e.height=Math.floor(F*X),this.setViewport(0,0,M,F)},this.setEffects=function(M){if(y===Ke){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let F=0;F<M.length;F++)if(M[F].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(Z)},this.getViewport=function(M){return M.copy(Nt)},this.setViewport=function(M,F,X,V){M.isVector4?Nt.set(M.x,M.y,M.z,M.w):Nt.set(M,F,X,V),mt.viewport(Z.copy(Nt).multiplyScalar(je()).round())},this.getScissor=function(M){return M.copy(ne)},this.setScissor=function(M,F,X,V){M.isVector4?ne.set(M.x,M.y,M.z,M.w):ne.set(M,F,X,V),mt.scissor(ot.copy(ne).multiplyScalar(je()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(M){mt.setScissorTest(ae=M)},this.setOpaqueSort=function(M){zt=M},this.setTransparentSort=function(M){xe=M},this.getClearColor=function(M){return M.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,X=!0){let V=0;if(M){let $=!1;if(q!==null){const pt=q.texture.format;$=p.has(pt)}if($){const pt=q.texture.type,Mt=m.has(pt),ut=N.getClearColor(),yt=N.getClearAlpha(),Tt=ut.r,kt=ut.g,qt=ut.b;Mt?(_[0]=Tt,_[1]=kt,_[2]=qt,_[3]=yt,k.clearBufferuiv(k.COLOR,0,_)):(w[0]=Tt,w[1]=kt,w[2]=qt,w[3]=yt,k.clearBufferiv(k.COLOR,0,w))}else V|=k.COLOR_BUFFER_BIT}F&&(V|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),L=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),N.dispose(),ft.dispose(),J.dispose(),Ft.dispose(),Dt.dispose(),R.dispose(),nt.dispose(),W.dispose(),ct.dispose(),Rt.dispose(),et.dispose(),it.dispose(),it.removeEventListener("sessionstart",ro),it.removeEventListener("sessionend",ao),Jn.stop()};function Pt(M){M.preventDefault(),bo("WebGLRenderer: Context Lost."),C=!0}function Gt(){bo("WebGLRenderer: Context Restored."),C=!1;const M=be.autoReset,F=ht.enabled,X=ht.autoUpdate,V=ht.needsUpdate,$=ht.type;Ht(),be.autoReset=M,ht.enabled=F,ht.autoUpdate=X,ht.needsUpdate=V,ht.type=$}function vt(M){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ie(M){const F=M.target;F.removeEventListener("dispose",ie),Re(F)}function Re(M){Fn(M),Dt.remove(M)}function Fn(M){const F=Dt.get(M).programs;F!==void 0&&(F.forEach(function(X){et.releaseProgram(X)}),M.isShaderMaterial&&et.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,X,V,$,pt){F===null&&(F=Je);const Mt=$.isMesh&&$.matrixWorld.determinantAffine()<0,ut=Ec(M,F,X,V,$);mt.setMaterial(V,Mt);let yt=X.index,Tt=1;if(V.wireframe===!0){if(yt=W.getWireframeAttribute(X),yt===void 0)return;Tt=2}const kt=X.drawRange,qt=X.attributes.position;let bt=kt.start*Tt,Zt=(kt.start+kt.count)*Tt;pt!==null&&(bt=Math.max(bt,pt.start*Tt),Zt=Math.min(Zt,(pt.start+pt.count)*Tt)),yt!==null?(bt=Math.max(bt,0),Zt=Math.min(Zt,yt.count)):qt!=null&&(bt=Math.max(bt,0),Zt=Math.min(Zt,qt.count));const ye=Zt-bt;if(ye<0||ye===1/0)return;ct.setup($,V,ut,X,yt);let ce,oe=Y;if(yt!==null&&(ce=x.get(yt),oe=dt,oe.setIndex(ce)),$.isMesh)V.wireframe===!0?(mt.setLineWidth(V.wireframeLinewidth*je()),oe.setMode(k.LINES)):oe.setMode(k.TRIANGLES);else if($.isLine){let Oe=V.linewidth;Oe===void 0&&(Oe=1),mt.setLineWidth(Oe*je()),$.isLineSegments?oe.setMode(k.LINES):$.isLineLoop?oe.setMode(k.LINE_LOOP):oe.setMode(k.LINE_STRIP)}else $.isPoints?oe.setMode(k.POINTS):$.isSprite&&oe.setMode(k.TRIANGLES);if($.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))oe.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Oe=$._multiDrawStarts,wt=$._multiDrawCounts,He=$._multiDrawCount,te=yt?x.get(yt).bytesPerElement:1,Qn=Dt.get(V).currentProgram.getUniforms();for(let ke=0;ke<He;ke++)Qn.setValue(k,"_gl_DrawID",ke),oe.render(Oe[ke]/te,wt[ke])}else if($.isInstancedMesh)oe.renderInstances(bt,ye,$.count);else if(X.isInstancedBufferGeometry){const Oe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,wt=Math.min(X.instanceCount,Oe);oe.renderInstances(bt,ye,wt)}else oe.render(bt,ye)};function so(M,F,X,V){L!==null&&M.isNodeMaterial&&L.setObject(V,M),Se===!0&&j.setState(M,X,!1),M.transparent===!0&&M.side===Ge&&M.forceSinglePass===!1?(M.side=qe,M.needsUpdate=!0,ki(M,F,V),M.side=Nn,M.needsUpdate=!0,ki(M,F,V),M.side=Ge):ki(M,F,V)}this.compile=function(M,F,X=null){X===null&&(X=M),L!==null&&L.renderStart(M,F,X),T=J.get(X),T.init(F),S.push(T),X.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(T.pushLight($),$.castShadow&&T.pushShadow($))}),M!==X&&M.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(T.pushLight($),$.castShadow&&T.pushShadow($))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),$e=this.localClippingEnabled,Se=j.init(this.clippingPlanes,$e),Se===!0&&j.setGlobalState(this.clippingPlanes,F),L!==null&&ht.render(T.state.shadowsArray,X,F);const V=new Set;return M.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const pt=$.material;if(pt)if(Array.isArray(pt))for(let Mt=0;Mt<pt.length;Mt++){const ut=pt[Mt];so(ut,X,F,$),V.add(ut)}else so(pt,X,F,$),V.add(pt)}),T=S.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(M,F,X=null){const V=this.compile(M,F,X);return new Promise($=>{function pt(){if(V.forEach(function(Mt){const yt=Dt.get(Mt).currentProgram;(yt===void 0||yt.isReady())&&V.delete(Mt)}),V.size===0){$(M);return}setTimeout(pt,10)}ue.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let er=null;function bc(M){er&&er(M)}function ro(){Jn.stop()}function ao(){Jn.start()}const Jn=new dc;Jn.setAnimationLoop(bc),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(M){er=M,it.setAnimationLoop(M),M===null?Jn.stop():Jn.start()},it.addEventListener("sessionstart",ro),it.addEventListener("sessionend",ao),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(M,F);const X=it.enabled===!0&&it.isPresenting===!0,V=I!==null&&(q===null||X)&&I.begin(E,q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(F),F=it.getCamera()),M.isScene===!0&&M.onBeforeRender(E,M,F,q),T=J.get(M,S.length),T.init(F),T.state.textureUnits=Ft.getTextureUnits(),S.push(T),me.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?De.setFromArrayCamera(F):Xt.setFromProjectionMatrix(me,un,F.reversedDepth),$e=this.localClippingEnabled,Se=j.init(this.clippingPlanes,$e),A=ft.get(M,g.length),A.init(),g.push(A),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){const Mt=E.xr.getDepthSensingMesh();Mt!==null&&nr(Mt,F,-1/0,E.sortObjects)}nr(M,F,0,E.sortObjects),A.finish(),L!==null&&L.updateLights(T.state.lightsArray),E.sortObjects===!0&&A.sort(zt,xe),Qe=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Qe&&N.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),Se===!0&&j.beginShadows();const $=T.state.shadowsArray;if(ht.render($,M,F),Se===!0&&j.endShadows(),(V&&I.hasRenderPass())===!1){const Mt=A.opaque,ut=A.transmissive;if(T.setupLights(),F.isArrayCamera){const yt=F.cameras;if(ut.length>0)for(let Tt=0,kt=yt.length;Tt<kt;Tt++){const qt=yt[Tt];lo(Mt,ut,M,qt)}Qe&&N.render(M);for(let Tt=0,kt=yt.length;Tt<kt;Tt++){const qt=yt[Tt];oo(A,M,qt,qt.viewport)}}else ut.length>0&&lo(Mt,ut,M,F),Qe&&N.render(M),oo(A,M,F)}q!==null&&B===0&&(Ft.updateMultisampleRenderTarget(q),Ft.updateRenderTargetMipmap(q)),V&&I.end(E),M.isScene===!0&&M.onAfterRender(E,M,F),ct.resetDefaultState(),H=-1,K=null,S.pop(),S.length>0?(T=S[S.length-1],Ft.setTextureUnits(T.state.textureUnits),Se===!0&&j.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,L!==null&&L.renderEnd()};function nr(M,F,X,V){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){const Mt=F.isArrayCamera?De:Xt;if(!M.frustumCulled||M.intersectsFrustum(Mt)){V&&Ae.setFromMatrixPosition(M.matrixWorld).applyMatrix4(me);const ut=nt.update(M),yt=M.material;yt.visible&&A.push(M,ut,yt,X,Ae.z,null,F)}}else if(M.isMesh||M.isLine||M.isPoints){const Mt=F.isArrayCamera?De:Xt;if(!M.frustumCulled||M.intersectsFrustum(Mt)){const ut=nt.update(M),yt=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ae.copy(M.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ae.copy(ut.boundingSphere.center)),Ae.applyMatrix4(M.matrixWorld).applyMatrix4(me)),Array.isArray(yt)){const Tt=ut.groups;for(let kt=0,qt=Tt.length;kt<qt;kt++){const bt=Tt[kt],Zt=yt[bt.materialIndex];Zt&&Zt.visible&&A.push(M,ut,Zt,X,Ae.z,bt,F)}}else yt.visible&&A.push(M,ut,yt,X,Ae.z,null,F)}}}const pt=M.children;for(let Mt=0,ut=pt.length;Mt<ut;Mt++)nr(pt[Mt],F,X,V)}function oo(M,F,X,V){const{opaque:$,transmissive:pt,transparent:Mt}=M;T.setupLightsView(X),Se===!0&&j.setGlobalState(E.clippingPlanes,X),V&&mt.viewport(Z.copy(V)),$.length>0&&ds($,F,X),pt.length>0&&ds(pt,F,X),Mt.length>0&&ds(Mt,F,X),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function lo(M,F,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){const bt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new Mn(1,1,{generateMipmaps:!0,type:bt?bn:Ke,minFilter:Xn,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}const pt=T.state.transmissionRenderTarget[V.id],Mt=V.viewport||Z;pt.setSize(Mt.z*E.transmissionResolutionScale,Mt.w*E.transmissionResolutionScale);const ut=E.getRenderTarget(),yt=E.getActiveCubeFace(),Tt=E.getActiveMipmapLevel();E.setRenderTarget(pt),E.getClearColor(Q),gt=E.getClearAlpha(),gt<1&&E.setClearColor(16777215,.5),E.clear(),Qe&&N.render(X);const kt=E.toneMapping;E.toneMapping=Dn;const qt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),Se===!0&&j.setGlobalState(E.clippingPlanes,V),ds(M,X,V),Ft.updateMultisampleRenderTarget(pt),Ft.updateRenderTargetMipmap(pt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Zt=0,ye=F.length;Zt<ye;Zt++){const ce=F[Zt],{object:oe,geometry:Oe,material:wt,group:He}=ce;if(wt.side===Ge&&oe.layers.test(V.layers)){const te=wt.side;wt.side=qe,wt.needsUpdate=!0,co(oe,X,V,Oe,wt,He),wt.side=te,wt.needsUpdate=!0,bt=!0}}bt===!0&&(Ft.updateMultisampleRenderTarget(pt),Ft.updateRenderTargetMipmap(pt))}E.setRenderTarget(ut,yt,Tt),E.setClearColor(Q,gt),qt!==void 0&&(V.viewport=qt),E.toneMapping=kt}function ds(M,F,X){const V=F.isScene===!0?F.overrideMaterial:null;for(let $=0,pt=M.length;$<pt;$++){const Mt=M[$],{object:ut,geometry:yt,group:Tt}=Mt;let kt=Mt.material;kt.allowOverride===!0&&V!==null&&(kt=V),ut.layers.test(X.layers)&&co(ut,F,X,yt,kt,Tt)}}function co(M,F,X,V,$,pt){L!==null&&$.isNodeMaterial&&L.setObject(M,$),M.onBeforeRender(E,F,X,V,$,pt),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),$.onBeforeRender(E,F,X,V,M,pt),$.transparent===!0&&$.side===Ge&&$.forceSinglePass===!1?($.side=qe,$.needsUpdate=!0,E.renderBufferDirect(X,F,V,$,M,pt),$.side=Nn,$.needsUpdate=!0,E.renderBufferDirect(X,F,V,$,M,pt),$.side=Ge):E.renderBufferDirect(X,F,V,$,M,pt),M.onAfterRender(E,F,X,V,$,pt)}function ho(M){let F=0;for(const X of M)X.texture!==null&&F++;return F}function ki(M,F,X){F.isScene!==!0&&(F=Je);const V=Dt.get(M),$=T.state.lights,pt=T.state.shadowsArray,Mt=$.state.version,ut=et.getParameters(M,$.state,pt,F,X,T.state.lightProbeGridArray),yt=et.getProgramCacheKey(ut);let Tt=V.programs;V.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;const kt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;V.envMap=R.get(M.envMap||V.environment,kt),V.envMapRotation=V.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,Tt===void 0&&(M.addEventListener("dispose",ie),Tt=new Map,V.programs=Tt,V.programVariants=new Map);let qt=Tt.get(yt);if(qt!==void 0){if(V.currentProgram===qt&&V.lightsStateVersion===Mt)return fo(M,ut),qt}else ut.uniforms=et.getUniforms(M),L!==null&&M.isNodeMaterial&&L.build(M,X,ut),M.onBeforeCompile(ut,E),qt=et.acquireProgram(ut,yt),Tt.set(yt,qt),V.uniforms=ut.uniforms;const bt=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(bt.clippingPlanes=j.uniform),fo(M,ut),V.needsLights=Ac(M),V.lightsStateVersion=Mt,V.needsLights&&(bt.ambientLightColor.value=$.state.ambient,bt.lightProbe.value=$.state.probe,bt.sunLights.value=$.state.sun,bt.sunLightShadows.value=$.state.sunShadow,bt.directionalLights.value=$.state.directional,bt.directionalLightShadows.value=$.state.directionalShadow,bt.spotLights.value=$.state.spot,bt.spotLightShadows.value=$.state.spotShadow,bt.rectAreaLights.value=$.state.rectArea,bt.ltc_1.value=$.state.rectAreaLTC1,bt.ltc_2.value=$.state.rectAreaLTC2,bt.pointLights.value=$.state.point,bt.pointLightShadows.value=$.state.pointShadow,bt.hemisphereLights.value=$.state.hemi,bt.sunShadowMatrix.value=$.state.sunShadowMatrix,bt.sunShadowCascade.value=$.state.sunShadowCascade,bt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,bt.spotLightMatrix.value=$.state.spotLightMatrix,bt.spotLightMap.value=$.state.spotLightMap,bt.pointShadowMatrix.value=$.state.pointShadowMatrix),V.numLightProbeGrids=ho(T.state.lightProbeGridArray),V.currentProgram=qt,V.uniformsList=null,qt}function wc(M,F,X,V,$){const pt=Dt.get(M),Mt=pt.currentProgram.id+","+V+","+$;let ut=pt.programVariants.get(Mt);return ut===void 0?(ut=ki(M,F,X),pt.programVariants.set(Mt,ut)):(pt.currentProgram=ut,pt.uniformsList=null,pt.outputColorSpace=V,pt.toneMapping=$),ut}function uo(M){if(M.uniformsList===null){const F=M.currentProgram.getUniforms();M.uniformsList=Ws.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function fo(M,F){const X=Dt.get(M);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Ec(M,F,X,V,$){F.isScene!==!0&&(F=Je),Ft.resetTextureUnits();const pt=F.fog,Mt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,ut=q===null?E.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Yt.workingColorSpace,yt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Tt=R.get(V.envMap||Mt,yt),kt=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,qt=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),bt=!!X.morphAttributes.position,Zt=!!X.morphAttributes.normal,ye=!!X.morphAttributes.color;let ce=Dn;V.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ce=E.toneMapping);const oe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Oe=oe!==void 0?oe.length:0,wt=Dt.get(V),He=T.state.lights;if(Se===!0&&($e===!0||M!==K)){const ge=M===K&&V.id===H;j.setState(V,M,ge)}let te=!1,Qn=!1;V.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==He.state.version||$.isBatchedMesh&&wt.batching===!1||!$.isBatchedMesh&&wt.batching===!0||$.isBatchedMesh&&wt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&wt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&wt.instancing===!1||!$.isInstancedMesh&&wt.instancing===!0||$.isSkinnedMesh&&wt.skinning===!1||!$.isSkinnedMesh&&wt.skinning===!0||$.isInstancedMesh&&wt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&wt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&wt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&wt.instancingMorph===!1&&$.morphTexture!==null||wt.envMap!==Tt||V.fog===!0&&wt.fog!==pt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==j.numPlanes||wt.numIntersection!==j.numIntersection)||wt.vertexAlphas!==kt||wt.vertexTangents!==qt||wt.morphTargets!==bt||wt.morphNormals!==Zt||wt.morphColors!==ye||wt.morphTargetsCount!==Oe||wt.numLightProbeGrids!==ho(T.state.lightProbeGridArray)?te=!0:(wt.outputColorSpace!==ut||wt.toneMapping!==ce)&&(Qn=!0):(te=!0,wt.__version=V.version);let ke=wt.currentProgram;(te===!0||Qn===!0)&&(ke=Qn===!0?wc(V,F,$,ut,ce):ki(V,F,$),L&&V.isNodeMaterial&&L.onUpdateProgram(V,ke,wt));let us=!1,On=!1,jn=!1;const Kt=ke.getUniforms(),Ie=wt.uniforms;if(mt.useProgram(ke.program)&&(us=!0,On=!0,jn=!0),V.id!==H&&(H=V.id,On=!0),us||K!==M){mt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Kt.setValue(k,"projectionMatrix",M.projectionMatrix),Kt.setValue(k,"viewMatrix",M.matrixWorldInverse);const Ce=Kt.map.cameraPosition;Ce!==void 0&&Ce.setValue(k,pn.setFromMatrixPosition(M.matrixWorld)),fe.logarithmicDepthBuffer&&Kt.setValue(k,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Kt.setValue(k,"isOrthographic",M.isOrthographicCamera===!0),K!==M&&(K=M,On=!0,jn=!0)}if(wt.needsLights&&(He.state.sunShadowMap.length>0&&Kt.setValue(k,"sunShadowMap",He.state.sunShadowMap,Ft),He.state.directionalShadowMap.length>0&&Kt.setValue(k,"directionalShadowMap",He.state.directionalShadowMap,Ft),He.state.spotShadowMap.length>0&&Kt.setValue(k,"spotShadowMap",He.state.spotShadowMap,Ft),He.state.pointShadowMap.length>0&&Kt.setValue(k,"pointShadowMap",He.state.pointShadowMap,Ft)),$.isSkinnedMesh){Kt.setOptional(k,$,"bindMatrix"),Kt.setOptional(k,$,"bindMatrixInverse");const ge=$.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),Kt.setValue(k,"boneTexture",ge.boneTexture,Ft))}$.isBatchedMesh&&(Kt.setOptional(k,$,"batchingTexture"),Kt.setValue(k,"batchingTexture",$._matricesTexture,Ft),Kt.setOptional(k,$,"batchingIdTexture"),Kt.setValue(k,"batchingIdTexture",$._indirectTexture,Ft),Kt.setOptional(k,$,"batchingColorTexture"),$._colorsTexture!==null&&Kt.setValue(k,"batchingColorTexture",$._colorsTexture,Ft));const rn=X.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&tt.update($,X,ke),(On||wt.receiveShadow!==$.receiveShadow)&&(wt.receiveShadow=$.receiveShadow,Kt.setValue(k,"receiveShadow",$.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(Ie.envMapIntensity.value=F.environmentIntensity),Ie.dfgLUT!==void 0&&(Ie.dfgLUT.value=g0()),On){if(Kt.setValue(k,"toneMappingExposure",E.toneMappingExposure),wt.needsLights&&Tc(Ie,jn),pt&&V.fog===!0&&lt.refreshFogUniforms(Ie,pt),lt.refreshMaterialUniforms(Ie,V,xt,Lt,T.state.transmissionRenderTarget[M.id]),wt.needsLights&&wt.numLightProbeGrids>0){const ge=b;let Ce=0;for(const wn of T.state.lightProbeGridArray)wn.texture!==null&&(ge.textures[Ce]=wn.texture,ge.min[Ce]=wn.boundingBox.min,ge.max[Ce]=wn.boundingBox.max,ge.resolution[Ce]=wn.resolution,Ce++);for(const wn in ge)ge[wn].length=Ce;Ie.probesSH.value=ge.textures,Ie.probesMin.value=ge.min,Ie.probesMax.value=ge.max,Ie.probesResolution.value=ge.resolution}Ws.upload(k,uo(wt),Ie,Ft)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ws.upload(k,uo(wt),Ie,Ft),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Kt.setValue(k,"center",$.center),Kt.setValue(k,"modelViewMatrix",$.modelViewMatrix),Kt.setValue(k,"normalMatrix",$.normalMatrix),Kt.setValue(k,"modelMatrix",$.matrixWorld),V.uniformsGroups!==void 0){const ge=V.uniformsGroups;for(let Ce=0,wn=ge.length;Ce<wn;Ce++){const mo=ge[Ce];Rt.update(mo,ke),Rt.bind(mo,ke)}}return ke}function Tc(M,F){M.ambientLightColor.needsUpdate=F,M.lightProbe.needsUpdate=F,M.sunLights.needsUpdate=F,M.sunLightShadows.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function Ac(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(M,F,X){const V=Dt.get(M);V.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Dt.get(M.texture).__webglTexture=F,Dt.get(M.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){const X=Dt.get(M);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(M,F=0,X=0){q=M,z=F,B=X;let V=null,$=!1,pt=!1;if(M){const ut=Dt.get(M);if(ut.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(k.FRAMEBUFFER,ut.__webglFramebuffer),Z.copy(M.viewport),ot.copy(M.scissor),Ct=M.scissorTest,mt.viewport(Z),mt.scissor(ot),mt.setScissorTest(Ct),H=-1;return}else if(ut.__webglFramebuffer===void 0)Ft.setupRenderTarget(M);else if(ut.__hasExternalTextures)Ft.rebindTextures(M,Dt.get(M.texture).__webglTexture,Dt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const kt=M.depthTexture;if(ut.__boundDepthTexture!==kt){if(kt!==null&&Dt.has(kt)&&(M.width!==kt.image.width||M.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(M)}}const yt=M.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(pt=!0);const Tt=Dt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Tt[F])?V=Tt[F][X]:V=Tt[F],$=!0):M.samples>0&&Ft.useMultisampledRTT(M)===!1?V=Dt.get(M).__webglMultisampledFramebuffer:Array.isArray(Tt)?V=Tt[X]:V=Tt,Z.copy(M.viewport),ot.copy(M.scissor),Ct=M.scissorTest}else Z.copy(Nt).multiplyScalar(xt).floor(),ot.copy(ne).multiplyScalar(xt).floor(),Ct=ae;if(X!==0&&(V=G),mt.bindFramebuffer(k.FRAMEBUFFER,V)&&mt.drawBuffers(M,V),mt.viewport(Z),mt.scissor(ot),mt.setScissorTest(Ct),$){const ut=Dt.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,ut.__webglTexture,X)}else if(pt){const ut=F;for(let yt=0;yt<M.textures.length;yt++){const Tt=Dt.get(M.textures[yt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+yt,Tt.__webglTexture,X,ut)}}else if(M!==null&&X!==0){const ut=Dt.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ut.__webglTexture,X)}H=-1};function po(M){const F=Dt.get(M);return(F.__readFormat!==M.format||F.__readType!==M.type)&&(F.__readFormat=M.format,F.__readType=M.type,F.__formatReadable=fe.textureFormatReadable(M.format),F.__typeReadable=fe.textureTypeReadable(M.type)),F}this.readRenderTargetPixels=function(M,F,X,V,$,pt,Mt,ut=0){if(!(M&&M.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Dt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Mt!==void 0&&(yt=yt[Mt],Array.isArray(yt)&&(yt=yt[0])),yt){mt.bindFramebuffer(k.FRAMEBUFFER,yt);try{const Tt=M.textures[ut],kt=Tt.format,qt=Tt.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ut);const bt=po(Tt);if(bt.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-V&&X>=0&&X<=M.height-$&&k.readPixels(F,X,V,$,at.convert(kt),at.convert(qt),pt)}finally{const Tt=q!==null?Dt.get(q).__webglFramebuffer:null;mt.bindFramebuffer(k.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(M,F,X,V,$,pt,Mt,ut=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Dt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Mt!==void 0&&(yt=yt[Mt],Array.isArray(yt)&&(yt=yt[0])),yt)if(F>=0&&F<=M.width-V&&X>=0&&X<=M.height-$){mt.bindFramebuffer(k.FRAMEBUFFER,yt);const Tt=M.textures[ut],kt=Tt.format,qt=Tt.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ut);const bt=po(Tt);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Zt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Zt),k.bufferData(k.PIXEL_PACK_BUFFER,pt.byteLength,k.STREAM_READ),k.readPixels(F,X,V,$,at.convert(kt),at.convert(qt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const ye=q!==null?Dt.get(q).__webglFramebuffer:null;mt.bindFramebuffer(k.FRAMEBUFFER,ye);const ce=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ph(k,ce,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Zt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,pt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Zt),k.deleteSync(ce),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,X=0){const V=Math.pow(2,-X),$=Math.floor(M.image.width*V),pt=Math.floor(M.image.height*V),Mt=F!==null?F.x:0,ut=F!==null?F.y:0;Ft.setTexture2D(M,0),k.copyTexSubImage2D(k.TEXTURE_2D,X,0,0,Mt,ut,$,pt),mt.unbindTexture()},this.copyTextureToTexture=function(M,F,X=null,V=null,$=0,pt=0){let Mt,ut,yt,Tt,kt,qt,bt,Zt,ye;const ce=M.isCompressedTexture?M.mipmaps[pt]:M.image;if(X!==null)Mt=X.max.x-X.min.x,ut=X.max.y-X.min.y,yt=X.isBox3?X.max.z-X.min.z:1,Tt=X.min.x,kt=X.min.y,qt=X.isBox3?X.min.z:0;else{const Kt=Math.pow(2,-$);Mt=Math.floor(ce.width*Kt),ut=Math.floor(ce.height*Kt),M.isDataArrayTexture?yt=ce.depth:M.isData3DTexture?yt=Math.floor(ce.depth*Kt):yt=1,Tt=0,kt=0,qt=0}V!==null?(bt=V.x,Zt=V.y,ye=V.z):(bt=0,Zt=0,ye=0);const oe=at.convert(F.format),Oe=at.convert(F.type);let wt;F.isData3DTexture?(Ft.setTexture3D(F,0),wt=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ft.setTexture2DArray(F,0),wt=k.TEXTURE_2D_ARRAY):(Ft.setTexture2D(F,0),wt=k.TEXTURE_2D),mt.activeTexture(k.TEXTURE0),mt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),mt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),mt.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);const He=mt.getParameter(k.UNPACK_ROW_LENGTH),te=mt.getParameter(k.UNPACK_IMAGE_HEIGHT),Qn=mt.getParameter(k.UNPACK_SKIP_PIXELS),ke=mt.getParameter(k.UNPACK_SKIP_ROWS),us=mt.getParameter(k.UNPACK_SKIP_IMAGES);mt.pixelStorei(k.UNPACK_ROW_LENGTH,ce.width),mt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ce.height),mt.pixelStorei(k.UNPACK_SKIP_PIXELS,Tt),mt.pixelStorei(k.UNPACK_SKIP_ROWS,kt),mt.pixelStorei(k.UNPACK_SKIP_IMAGES,qt);const On=M.isDataArrayTexture||M.isData3DTexture,jn=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){const Kt=Dt.get(M),Ie=Dt.get(F),rn=Dt.get(Kt.__renderTarget),ge=Dt.get(Ie.__renderTarget);mt.bindFramebuffer(k.READ_FRAMEBUFFER,rn.__webglFramebuffer),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ce=0;Ce<yt;Ce++)On&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dt.get(M).__webglTexture,$,qt+Ce),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dt.get(F).__webglTexture,pt,ye+Ce)),k.blitFramebuffer(Tt,kt,Tt+Mt,kt+ut,bt,Zt,bt+Mt,Zt+ut,k.DEPTH_BUFFER_BIT,k.NEAREST);mt.bindFramebuffer(k.READ_FRAMEBUFFER,null),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if($!==0||M.isRenderTargetTexture||Dt.has(M)){const Kt=Dt.get(M),Ie=Dt.get(F);mt.bindFramebuffer(k.READ_FRAMEBUFFER,D),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,O);for(let rn=0;rn<yt;rn++)On?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Kt.__webglTexture,$,qt+rn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Kt.__webglTexture,$),jn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ie.__webglTexture,pt,ye+rn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ie.__webglTexture,pt),$!==0?k.blitFramebuffer(Tt,kt,Tt+Mt,kt+ut,bt,Zt,bt+Mt,Zt+ut,k.COLOR_BUFFER_BIT,k.NEAREST):jn?k.copyTexSubImage3D(wt,pt,bt,Zt,ye+rn,Tt,kt,Mt,ut):k.copyTexSubImage2D(wt,pt,bt,Zt,Tt,kt,Mt,ut);mt.bindFramebuffer(k.READ_FRAMEBUFFER,null),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else jn?M.isDataTexture||M.isData3DTexture?k.texSubImage3D(wt,pt,bt,Zt,ye,Mt,ut,yt,oe,Oe,ce.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(wt,pt,bt,Zt,ye,Mt,ut,yt,oe,ce.data):k.texSubImage3D(wt,pt,bt,Zt,ye,Mt,ut,yt,oe,Oe,ce):M.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,pt,bt,Zt,Mt,ut,oe,Oe,ce.data):M.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,pt,bt,Zt,ce.width,ce.height,oe,ce.data):k.texSubImage2D(k.TEXTURE_2D,pt,bt,Zt,Mt,ut,oe,Oe,ce);mt.pixelStorei(k.UNPACK_ROW_LENGTH,He),mt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,te),mt.pixelStorei(k.UNPACK_SKIP_PIXELS,Qn),mt.pixelStorei(k.UNPACK_SKIP_ROWS,ke),mt.pixelStorei(k.UNPACK_SKIP_IMAGES,us),pt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&k.generateMipmap(wt),mt.unbindTexture()},this.initRenderTarget=function(M){Dt.get(M).__webglFramebuffer===void 0&&Ft.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ft.setTextureCube(M,0):M.isData3DTexture?Ft.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ft.setTexture2DArray(M,0):Ft.setTexture2D(M,0),mt.unbindTexture()},this.resetState=function(){z=0,B=0,q=null,mt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}}const $i=new U;function nn(s,t,e,n,i,r){const a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;$i.copy(t),$i[n]=0,$i.normalize();const c=.5*a/(a+o),h=1-$i.angleTo(s)/l;return Math.sign($i[e])===1?h*c:o/(a+o)+c+c*(1-h)}class rt extends he{constructor(t=1,e=1,n=1,i=2,r=.1){const a=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new U,c=new U,h=new U(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,v=f.length/6,y=new U,p=.5/a;for(let m=0,_=0;m<f.length;m+=3,_+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[m+0]=h.x*Math.sign(l.x)+c.x*r,f[m+1]=h.y*Math.sign(l.y)+c.y*r,f[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/v)){case 0:y.set(1,0,0),d[_+0]=nn(y,c,"z","y",r,n),d[_+1]=1-nn(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),d[_+0]=1-nn(y,c,"z","y",r,n),d[_+1]=1-nn(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),d[_+0]=1-nn(y,c,"x","z",r,t),d[_+1]=nn(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),d[_+0]=1-nn(y,c,"x","z",r,t),d[_+1]=1-nn(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),d[_+0]=1-nn(y,c,"x","y",r,t),d[_+1]=1-nn(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),d[_+0]=nn(y,c,"x","y",r,t),d[_+1]=1-nn(y,c,"y","x",r,e);break}}static fromJSON(t){return new rt(t.width,t.height,t.depth,t.segments,t.radius)}}function _0(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");t.fillStyle="#f7efe1",t.fillRect(0,0,512,512),t.fillStyle="#dce8e2",t.fillRect(0,0,256,256),t.fillRect(256,256,256,256),t.strokeStyle="rgba(120, 110, 95, 0.12)",t.lineWidth=5,t.strokeRect(0,0,256,256),t.strokeRect(256,256,256,256);const e=new fn(s);return e.wrapS=e.wrapT=Li,e.repeat.set(11,7),e.colorSpace=pe,e}function x0(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");t.fillStyle="#d9e6d5",t.fillRect(0,0,256,256),t.fillStyle="rgba(95, 125, 102, 0.16)";for(let n=0;n<256;n+=24)t.fillRect(n,0,3,256);const e=new fn(s);return e.wrapS=e.wrapT=Li,e.repeat.set(12,1),e.colorSpace=pe,e}function y0(){const s=document.createElement("canvas");s.width=256,s.height=512;const t=s.getContext("2d");t.clearRect(0,0,256,512);const e=t.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255, 246, 214, 0)"),e.addColorStop(.3,"rgba(255, 246, 214, 0.42)"),e.addColorStop(.5,"rgba(255, 248, 224, 0.65)"),e.addColorStop(.7,"rgba(255, 246, 214, 0.42)"),e.addColorStop(1,"rgba(255, 246, 214, 0)"),t.fillStyle=e,t.fillRect(0,0,256,512),t.globalCompositeOperation="destination-in";const n=t.createLinearGradient(0,0,0,512);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.22,"rgba(255,255,255,1)"),n.addColorStop(.82,"rgba(255,255,255,0.8)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,256,512);const i=new fn(s);return i.colorSpace=pe,i}function M0(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");t.fillStyle="#fffaf2",t.fillRect(0,0,256,256),t.fillStyle="rgba(214, 62, 72, 0.22)";for(let n=0;n<256;n+=32)for(let i=0;i<256;i+=32)(i+n)/32%2===0&&t.fillRect(i,n,16,16);const e=new fn(s);return e.colorSpace=pe,e}function yl(s,t="#d9534f"){const e=document.createElement("canvas");e.width=320,e.height=112;const n=e.getContext("2d");n.fillStyle="#fffaf0",n.fillRect(0,0,320,112),n.strokeStyle=t,n.lineWidth=12,n.strokeRect(6,6,308,100),n.fillStyle="#432d22",n.font="900 46px ui-rounded, PingFang SC, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(s,160,58);const i=new fn(e);return i.colorSpace=pe,i}function Ei(s,t,e="#fffdf8",n){const i=document.createElement("canvas");i.width=256,i.height=128;const r=i.getContext("2d");r.fillStyle=t,r.fillRect(0,0,256,128),r.strokeStyle="rgba(255,255,255,0.45)",r.lineWidth=8,r.strokeRect(8,8,240,112),r.fillStyle=e,r.textAlign="center",r.textBaseline="middle",r.font="900 40px ui-rounded, PingFang SC, sans-serif",r.fillText(s,128,n?50:66),n&&(r.font="800 22px ui-rounded, sans-serif",r.fillText(n,128,92));const a=new fn(i);return a.colorSpace=pe,a}function S0(s,t,e){const n=document.createElement("canvas");n.width=160,n.height=160;const i=n.getContext("2d");i.fillStyle=t,i.beginPath(),i.arc(80,80,76,0,Math.PI*2),i.fill(),i.strokeStyle=e,i.lineWidth=10,i.stroke(),i.fillStyle="#3f2c1b",i.font="900 48px ui-rounded, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(s,80,84);const r=new fn(n);return r.colorSpace=pe,r}function Br(s){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle=s==="raw"?"#e37f88":s==="seared"?"#7a3b1e":"#281b17",e.fillRect(0,0,256,256);for(let i=0;i<95;i++)e.fillStyle=s==="raw"?i%3===0?"#ffdce0":"#cf6672":s==="seared"?i%2===0?"#9c512c":"#572611":"#1a110e",e.beginPath(),e.arc(i*73%256,i*137%256,4+i%7,0,Math.PI*2),e.fill();if(s==="seared"){e.strokeStyle="rgba(42, 16, 6, 0.62)",e.lineWidth=12;for(let i=-60;i<300;i+=38)e.beginPath(),e.moveTo(i,0),e.lineTo(i+90,256),e.stroke()}const n=new fn(t);return n.colorSpace=pe,n}function b0(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d"),e=t.createRadialGradient(128,105,16,128,128,145);e.addColorStop(0,"#f8be68"),e.addColorStop(.68,"#e09238"),e.addColorStop(1,"#b86b21"),t.fillStyle=e,t.fillRect(0,0,256,256),t.fillStyle="#fff5dc";for(let i=0;i<36;i++){const r=i*.85,a=18+i%6*15,o=128+Math.cos(r)*a,l=128+Math.sin(r)*a;t.save(),t.translate(o,l),t.rotate(r),t.beginPath(),t.ellipse(0,0,5.5,2.7,0,0,Math.PI*2),t.fill(),t.restore()}const n=new fn(s);return n.colorSpace=pe,n}function w0(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");t.fillStyle="#ffd23f",t.fillRect(0,0,256,256),t.strokeStyle="#e09819",t.lineWidth=4;for(let n=0;n<24;n++){const i=n/24*Math.PI*2;t.beginPath(),t.moveTo(128+Math.cos(i)*38,128+Math.sin(i)*38),t.lineTo(128+Math.cos(i)*124,128+Math.sin(i)*124),t.stroke()}t.strokeStyle="rgba(130, 58, 12, 0.45)",t.lineWidth=9;for(let n=44;n<220;n+=44)t.beginPath(),t.moveTo(20,n),t.lineTo(236,n+14),t.stroke();const e=new fn(s);return e.colorSpace=pe,e}function Xi(s=.34){const t=new Et,e=new Bt({color:"#68c74f",roughness:.56}),n=new Bt({color:"#8ae068",roughness:.52});for(let i=0;i<11;i++){const r=i/11*Math.PI*2,a=new P(new Qt(s*.38,10,8),i%2===0?e:n);a.scale.set(1.28,.24,1.05),a.position.set(Math.cos(r)*s*.68,i%2*.012,Math.sin(r)*s*.68),a.rotation.y=-r,a.rotation.z=.14,t.add(a)}return t}function E0(s,t=.22){const e=[];for(let o=0;o<=36;o++){const l=o/36,c=l*Math.PI*2*2.4,h=.03+l*t;e.push(new U(Math.cos(c)*h,Math.sin(l*Math.PI)*.01,Math.sin(c)*h))}const r=new Za(e),a=s==="houseMayo"?"#fff4cf":"#e3392b";return new P(new cs(r,36,.022,8,!1),new Bt({color:a,roughness:.22,metalness:.05}))}function Os(s,t=1){const e=new Et,n=new Bt({color:"#27272e",roughness:.48}),i=new P(new rt(.46,.03,.32,2,.01),n);i.position.y=.015,e.add(i);const r=new rt(.52,.12,.026,2,.008);for(const l of[-1,1]){const c=new P(r,n);c.position.set(0,.065,l*.17),c.rotation.x=l*.24,e.add(c)}const a=new rt(.026,.12,.36,2,.008);for(const l of[-1,1]){const c=new P(a,n);c.position.set(l*.24,.065,0),c.rotation.z=-l*.24,e.add(c)}const o=["#f6be3b","#eab02e","#ffd059","#df9f24"];for(let l=0;l<30;l++){const c=Math.floor(l/8),h=l%8,f=.21+l%4*.032,u=new P(new rt(.038,.036,f,2,.008),new Bt({color:o[l%4],roughness:.44}));u.position.set(-.165+h*.047+(c%2*.014-.007),.065+c*.028,(l*13%7-3)*.014),u.rotation.y=(l*29%11-5)*.085,u.rotation.x=.12+c*.08+(l%3-1)*.06,u.castShadow=!0,e.add(u)}if(s){const l=[];for(let u=0;u<=20;u++){const d=u/20,v=-.17+d*.34,y=Math.sin(d*Math.PI*4.5)*.095,p=.162+Math.cos(d*Math.PI*2)*.01;l.push(new U(v,p,y))}const c=new Za(l),h=new P(new cs(c,32,.018,8,!1),new Bt({color:"#ff7e47",roughness:.22}));e.add(h);const f=new Bt({color:"#1d3822",roughness:.75});for(let u=0;u<12;u++){const d=new P(new he(.022,.006,.012),f);d.position.set(-.14+u*.025,.182,Math.sin(u*1.9)*.065),d.rotation.y=u*.7,e.add(d)}}return e.scale.setScalar(t),e}function zr(s,t=1,e=1){const n=Yi[s],i=new Et,r=new P(new It(.14,.105,.36,18),new oc({color:"#ffffff",transparent:!0,opacity:.34,roughness:.12}));if(r.position.y=.18,i.add(r),t>.04){const o=.29*Math.min(1,t),l=new P(new It(.102+.03*t,.098,o,16),new Bt({color:n.liquidColor,roughness:.28}));l.position.y=.02+o/2,i.add(l)}const a=new Bt({color:"#eef9ff",roughness:.18});for(let o=0;o<3;o++){const l=new P(new rt(.065,.055,.065,2,.01),a);l.position.set((o-1)*.04,.07+Math.min(.2,t*.22),o%2*.03-.015),l.rotation.set(o*.4,o*.6,.2),i.add(l)}if(t>=.96){const o=new P(new It(.132,.13,.045,16),new Bt({color:n.foamColor,roughness:.5}));o.position.y=.33,i.add(o);const l=new P(new It(.014,.014,.22,8),new Bt({color:"#2eb561",roughness:.4}));l.position.set(.03,.41,0),l.rotation.z=-.18,i.add(l)}return i.scale.setScalar(e),i}const Gr={exterior:{pos:new U(0,2.24,-10.2),look:new U(0,2.15,-4.5)},overview:{pos:new U(0,2.02,4.35),look:new U(0,1.58,-4.6)},kitchen:{pos:new U(3.55,2.58,1.56),look:new U(3.55,1.04,-.28)},cashier:{pos:new U(-4.88,1.88,-1.05),look:new U(-1.35,1.42,-1.05)},drawer:{pos:new U(-6.62,2.76,.02),look:new U(-4.25,1.02,.02)}};class T0{constructor(t,e){this.container=t,this.onWorldClick=e,this.renderer=new v0({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(t.clientWidth||1280,t.clientHeight||720),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Cl,this.renderer.toneMapping=Ia,this.renderer.toneMappingExposure=1.08,t.appendChild(this.renderer.domElement),this.scene=new Ih,this.scene.background=new Wt("#cce9fa"),this.scene.fog=new Va("#f2ede2",28,58),this.camera=new sn(50,(t.clientWidth||1280)/(t.clientHeight||720),.1,90),this.camera.position.copy(this.currentCamPos),this.camera.lookAt(this.currentLook),this.loadCurrencyTextures(),this.setupLighting(),this.buildWideFreshTodayArchitecture(),this.buildDetailedStreetAndNeighbors(),this.buildLeftCashierStation(),this.buildCommercialChefPrepIsland(),this.buildRightDiningWing(),this.buildLiveWalkingPiggy(),this.buildWarmSunbeamsAndFairyLights(),window.addEventListener("resize",this.handleResize);const n=this.renderer.domElement;n.addEventListener("pointerdown",this.handlePointerDown),n.addEventListener("pointermove",this.handlePointerMove),n.addEventListener("pointerup",this.handlePointerUp)}container;onWorldClick;renderer;scene;camera;currentCamPos=Gr.exterior.pos.clone();currentLook=Gr.exterior.look.clone();targetStation="exterior";panX=0;isDragging=!1;dragStartX=0;dragMoved=!1;raycaster=new Sd;pointer=new At;interactive=[];trayGlowRings=new Map;anchorWorld=new Map;texLoader=new md;rmTextures={};texPattyRaw=Br("raw");texPattySeared=Br("seared");texPattyBurnt=Br("burnt");texBun=b0();texPineapple=w0();texWaxPaper=M0();walkingPiggy;pigLegs=[];pigX=-.9;pigZ=-1.9;pigTargetX=1.2;pigTargetZ=-2.3;pigWait=1.4;piggyHop=0;counterPigDisplay;doorSignMesh;texDoorClosed=Ei("休息中","#f28c7d","#3a4a5e");texDoorOpen=Ei("营业中","#63c777","#ffffff");cashDrawer;cashDrawerOpen=!1;drawerHintRings=new Map;changeMatRing;regLcdCanvas;regLcdTex;lastLcdKey="";cardInsertedMesh;customerBillsGroup=new Et;changeStackGroup=new Et;supplyCrateStack=new Et;tablePlates=[];grillPattyMeshes=new Map;grillGroup=new Et;spiceShakerMesh;fryerBasketGroup=new Et;fryerDrainBoat=new Et;drinkCupPreview=new Et;sauceBottleMayo;sauceBottleChilli;assemblyGroup=new Et;packPreviewGroup=new Et;steamPuffs=[];steamTimer=0;counterBagGroup=new Et;xmasBulbs=[];dustMotes;customerRigs=new Map;streetCars=[];streetWalkers=[];deliveryVan;vanProgress=-1;riderMoto;motoActive=!1;motoX=-15;clock=0;loadTex(t,e=1,n=1){const i=this.texLoader.load(t);return i.colorSpace=pe,(e>1||n>1)&&(i.wrapS=i.wrapT=Li,i.repeat.set(e,n)),i}loadCurrencyTextures(){this.rmTextures[1]=this.loadTex("./assets/rm1.jpg"),this.rmTextures[5]=this.loadTex("./assets/rm5.jpg"),this.rmTextures[10]=this.loadTex("./assets/rm10.jpg"),this.rmTextures[20]=this.loadTex("./assets/rm20.jpg"),this.rmTextures[50]=this.loadTex("./assets/rm50.jpg")}handleResize=()=>{const t=this.container.clientWidth||window.innerWidth,e=this.container.clientHeight||window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e)};handlePointerDown=t=>{t.target===this.renderer.domElement&&(this.isDragging=this.targetStation==="overview",this.dragStartX=t.clientX,this.dragMoved=!1)};handlePointerMove=t=>{if(!this.isDragging||this.targetStation!=="overview")return;const e=t.clientX-this.dragStartX;Math.abs(e)>5&&(this.dragMoved=!0),this.panX=Math.max(-4.5,Math.min(4.8,this.panX-e*.012)),this.dragStartX=t.clientX};handlePointerUp=t=>{const e=this.dragMoved;if(this.isDragging=!1,this.dragMoved=!1,e||t.target!==this.renderer.domElement)return;const n=this.renderer.domElement.getBoundingClientRect();if(t.clientX<n.left||t.clientX>n.right||t.clientY<n.top||t.clientY>n.bottom)return;this.pointer.x=(t.clientX-n.left)/n.width*2-1,this.pointer.y=-((t.clientY-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);const i=this.interactive.filter(o=>this.targetStation==="kitchen"?o.action.type==="patty"||o.action.type==="kitchenTap":this.targetStation==="drawer"?o.action.type==="drawerDenom"||o.action.type==="undoDenom":this.targetStation==="cashier"?o.action.type==="takeCash"||o.action.type==="piggy"||o.action.type==="phone":o.action.type==="station"||o.action.type==="piggy"||o.action.type==="phone"||o.action.type==="unpackCrate"),r=this.raycaster.intersectObjects(i.map(o=>o.obj),!0);if(r.length===0)return;let a=r[0].object;for(;a;){const o=i.find(l=>l.obj===a);if(o){this.onWorldClick(o.action);return}a=a.parent}};projectAnchor(t){const e=this.anchorWorld.get(t);if(!e)return{x:50,y:50,visible:!1};const n=e.clone().project(this.camera);return n.z>1?{x:50,y:50,visible:!1}:{x:(n.x*.5+.5)*100,y:(-n.y*.5+.5)*100,visible:!0}}setupLighting(){this.scene.add(new gd("#fff8ed","#d8c3a8",1.25));const t=new yd("#ffefd4",1.22);t.position.set(-6,14,-9),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=1,t.shadow.camera.far=42;const e=16;t.shadow.camera.left=-e,t.shadow.camera.right=e,t.shadow.camera.top=e,t.shadow.camera.bottom=-e,t.shadow.bias=-.001,this.scene.add(t);for(const[n,i,r]of[[-3.8,3.8,-.8],[0,3.9,-1.2],[3.6,3.6,.2]]){const a=new _d("#ffe4b2",.82,15);a.position.set(n,i,r),this.scene.add(a)}}mat(t,e=.7,n=.03){return new Bt({color:t,roughness:e,metalness:n})}buildWideFreshTodayArchitecture(){const t=this.loadTex("./brand.jpg"),e=new Bt({map:t,roughness:.4}),n=new P(new we(24,15),new Bt({map:_0(),roughness:.72}));n.rotation.x=-Math.PI/2,n.position.set(0,0,1.4),n.receiveShadow=!0,this.scene.add(n);const i=new P(new we(24,15),new Bt({color:"#fce8d2",roughness:.9,side:Nn}));i.rotation.x=Math.PI/2,i.position.set(0,4.45,1.4),this.scene.add(i);const r=this.mat("#f7e4cd",.85),a=new Bt({map:x0(),roughness:.8}),o=this.mat("#e86c5a",.6),l=this.mat("#488a7c",.62),c=this.mat("#f5b82e",.56);for(const E of[-11.2,11.2]){const C=new P(new he(.35,5.2,15),r);C.position.set(E,2.6,0),this.scene.add(C);const L=new P(new he(.4,1.32,14.8),a);L.position.set(E+(E<0?.04:-.04),.66,0),this.scene.add(L);const G=new P(new he(.44,.08,14.8),o);G.position.set(E+(E<0?.05:-.05),1.34,0),this.scene.add(G)}const h=new P(new we(24,5.2),new Bt({color:"#f9e8d2",roughness:.85,side:Nn}));h.position.set(0,2.6,6.8),h.rotation.y=Math.PI,this.scene.add(h);for(const E of[-1,1]){const C=E*6.9,L=new P(new he(9.2,1.32,.28),a);L.position.set(C,.66,-4.6),this.scene.add(L);const G=new P(new he(9.25,.09,.32),o);G.position.set(C,1.34,-4.6),this.scene.add(G);const D=new P(new he(9.25,.1,.32),o);D.position.set(C,.05,-4.6),this.scene.add(D);const O=new P(new he(9.2,1.44,.28),r);O.position.set(C,2.08,-4.6),this.scene.add(O);for(const K of[C-4,C+4]){const Z=new P(new he(1.2,.96,.28),r);Z.position.set(K,3.28,-4.6),this.scene.add(Z)}const z=new P(new rt(6.85,.11,.32,2,.02),l);z.position.set(C,3.71,-4.6),this.scene.add(z);const B=new P(new rt(6.85,.11,.32,2,.02),l);B.position.set(C,2.85,-4.6),this.scene.add(B);for(const K of[C-3.36,C,C+3.36]){const Z=new P(new he(.11,.88,.32),l);Z.position.set(K,3.28,-4.6),this.scene.add(Z)}const q=new P(new we(6.65,.78),new _e({color:"#e6f6ff",transparent:!0,opacity:.14,side:Ge}));q.position.set(C,3.28,-4.6),this.scene.add(q);const H=new P(new rt(6.95,.07,.4,2,.02),this.mat("#f7ebd6"));H.position.set(C,2.79,-4.54),this.scene.add(H)}for(const E of[-2.3,-1.08,1.08,2.3]){const C=new P(new rt(.18,3.75,.32,2,.03),l);C.position.set(E,1.875,-4.6),C.castShadow=!0,this.scene.add(C)}const f=new P(new rt(4.8,.32,.36,2,.04),l);f.position.set(0,3.64,-4.6),this.scene.add(f);for(const E of[-1.69,1.69]){const C=new P(new rt(1.12,.85,.28,2,.03),l);C.position.set(E,.425,-4.6),this.scene.add(C);const L=new P(new rt(1.18,.08,.44,2,.02),this.mat("#fff4df"));L.position.set(E,.86,-4.52),this.scene.add(L)}const u=new Et,d=new P(new he(2.08,.1,.18),o);d.position.set(0,3.18,-4.6),u.add(d);for(const E of[-.98,0,.98]){const C=new P(new he(.08,3.18,.16),o);C.position.set(E,1.59,-4.6),u.add(C)}const v=new _e({color:"#ffffff",transparent:!0,opacity:.68});for(let E=-4;E<=4;E++){if(E===0)continue;const C=new P(new vn(.036,10),v);C.position.set(E*.2,1.62,-4.58),u.add(C)}this.scene.add(u),this.doorSignMesh=new P(new rt(.82,.42,.05,2,.02),new Bt({map:this.texDoorClosed,roughness:.45})),this.doorSignMesh.position.set(1.69,1.85,-4.52),this.scene.add(this.doorSignMesh);const y=new P(new rt(1.9,.03,.98,2,.01),o);y.position.set(0,.015,-3.82),this.scene.add(y);const p=new Et,m=new P(new It(.2,.15,.42,14),this.mat("#aeb6bf"));m.position.y=.21,p.add(m);for(let E=0;E<4;E++){const C=new P(new It(.014,.014,.36,6),this.mat("#589c56"));C.position.set((E-1.5)*.05,.5,E%2*.04),C.rotation.z=(E-1.5)*.1,p.add(C);const L=new P(new Qt(.048,8,8),this.mat(E%2===0?"#f26b7a":"#ffd24c"));L.scale.y=1.3,L.position.set((E-1.5)*.07,.68,E%2*.04),p.add(L)}p.position.set(-1.32,0,-3.95),this.scene.add(p);const _=new Et;for(let E=0;E<4;E++){const C=new P(new rt(1.18,.04,.22,2,.01),this.mat("#d89c5c"));C.position.set(0,.12,-.36+E*.24),C.castShadow=!0,_.add(C)}for(const E of[-.45,0,.45]){const C=new P(new he(.14,.1,.96),this.mat("#b87c42"));C.position.set(E,.05,0),_.add(C)}_.position.set(1.68,0,-3.88),this.scene.add(_),this.supplyCrateStack.position.set(1.68,.14,-3.88),this.scene.add(this.supplyCrateStack),this.interactive.push({obj:_,action:{type:"unpackCrate"}}),this.interactive.push({obj:this.supplyCrateStack,action:{type:"unpackCrate"}}),this.anchorWorld.set("pallet_crates",new U(1.68,.78,-3.88));for(const E of[-3.6,3.8]){const C=new Et,L=new P(new It(.055,.09,3.3,10),this.mat("#28303b",.5));L.position.y=1.65,C.add(L);const G=new P(new It(.22,.14,.42,6),new Bt({color:"#fff8d9",emissive:"#ffe48f",emissiveIntensity:.75}));G.position.y=3.42,C.add(G);const D=new P(new ai(.27,.18,6),this.mat("#28303b"));D.position.y=3.72,C.add(D),C.position.set(E,0,-6.85),this.scene.add(C)}const w=new Et,b=new P(new rt(.56,.82,.08,2,.02),new Bt({map:Ei("今日现煎","#2b3036","#ffe380","招牌菠萝猪堡")}));b.position.y=.44,b.rotation.y=Math.PI-.15,w.add(b),w.position.set(-2.55,0,-5.45),this.scene.add(w);const A=new P(new we(2.7,1.05),e);A.position.set(6.4,2.15,-4.42),this.scene.add(A);const T=new P(new he(24,2.2,.45),this.mat("#fae5cb",.85));T.position.set(0,4.85,-4.7),this.scene.add(T);const g=new Et;for(let E=0;E<16;E++){const C=new P(new rt(1.04,.13,1.35,2,.03),this.mat(E%2===0?"#b8292f":"#f7b500",.6));C.position.set(-7.5+E*1,0,0),g.add(C)}g.position.set(0,3.68,-5.32),g.rotation.x=-.28,this.scene.add(g);const S=new P(new rt(5.2,1.85,.16,2,.04),c);S.position.set(0,4.72,-5.02),this.scene.add(S);const I=new P(new we(4.95,1.65),e);I.position.set(0,4.72,-5.11),I.rotation.y=Math.PI,this.scene.add(I);for(const[E,C]of[[-.85,-2.6],[2.65,-2.6],[-3.8,-1],[3.8,.2]]){const L=new P(new It(.016,.016,1.4,6),this.mat("#432d22"));L.position.set(E,3.85,C),this.scene.add(L);const G=new P(new ai(.32,.28,18),c);G.position.set(E,3.12,C),this.scene.add(G)}}buildWarmSunbeamsAndFairyLights(){const t=y0(),e=new _e({map:t,transparent:!0,opacity:.22,depthWrite:!1,side:Ge});for(const l of[-3.2,.2,3.4]){const c=new P(new we(2.6,5.2),e);c.position.set(l,1.95,-2.2),c.rotation.z=-.34,c.rotation.x=-.22,this.scene.add(c)}const n=48,i=new Float32Array(n*3);for(let l=0;l<n;l++)i[l*3]=(Math.random()-.5)*14,i[l*3+1]=.5+Math.random()*3,i[l*3+2]=-4.2+Math.random()*6.5;const r=new Fe;r.setAttribute("position",new Zn(i,3)),this.dustMotes=new Vh(r,new ec({color:"#fffdf0",size:.055,transparent:!0,opacity:.55})),this.scene.add(this.dustMotes);const a=this.mat("#3d5e45",.85),o=[[new U(-2.3,3.45,-4.45),new U(0,3.24,-4.45)],[new U(0,3.24,-4.45),new U(2.3,3.45,-4.45)],[new U(-6.8,3.62,-4.45),new U(-3.6,3.42,-4.45)],[new U(3.6,3.42,-4.45),new U(6.8,3.62,-4.45)]];for(const[l,c]of o){const h=l.clone().lerp(c,.5);h.y-=.14;const f=new Ya(l,h,c);this.scene.add(new P(new cs(f,16,.02,6,!1),a));for(let u=1;u<=5;u++){const d=f.getPoint(u/6),v=u%2===0?"#ffe373":"#ff6e78",y=new P(new Qt(.052,8,8),new Bt({color:v,emissive:v,emissiveIntensity:1}));y.position.copy(d),this.scene.add(y),this.xmasBulbs.push(y)}}}buildLeftCashierStation(){const t=new Et;t.position.set(-3.75,0,-1.05);const e=new P(new rt(1.48,1.04,3.65,3,.05),this.mat("#b4d4c6",.72));e.position.y=.52,e.castShadow=!0,e.receiveShadow=!0,t.add(e);const n=new P(new rt(1.66,.11,3.85,3,.04),this.mat("#e5ba82",.6));n.position.y=1.08,n.castShadow=!0,n.receiveShadow=!0,t.add(n);const i=new P(new It(.025,.025,.55,8),this.mat("#432d22"));i.position.set(-.1,1.42,-1.45),t.add(i);const r=new P(new rt(.95,.34,.06,2,.02),new Bt({map:yl("收银台","#d9534f"),roughness:.45}));r.position.set(-.1,1.72,-1.45),r.rotation.y=.45,t.add(r),this.counterPigDisplay=this.buildBurgerPigModel(.78),this.counterPigDisplay.position.set(.18,1.14,-1.42),this.counterPigDisplay.rotation.y=Math.PI*.35,t.add(this.counterPigDisplay),this.interactive.push({obj:this.counterPigDisplay,action:{type:"piggy"}}),this.customerBillsGroup.position.set(.32,1.15,.25),t.add(this.customerBillsGroup);const a=new P(new he(.75,.12,.85),new _e({visible:!1}));this.customerBillsGroup.add(a),this.interactive.push({obj:this.customerBillsGroup,action:{type:"takeCash"}}),this.anchorWorld.set("take_cash",new U(-3.43,1.28,-.8));const o=new Et;o.add(si(.22,.16,.34,"#a6dec6"));const l=new P(new It(.008,.008,.28,6),this.mat("#525c68"));l.position.set(0,.18,-.1),l.rotation.x=.25,o.add(l),o.position.set(-.42,1.2,-1.68),o.rotation.y=.35,t.add(o);const c=new Et,h=new P(new rt(.32,.11,.42,2,.02),this.mat("#434954",.5));h.position.y=.055,c.add(h);const f=new P(new we(.2,.22),new _e({color:"#e6f7ef"}));f.rotation.x=-Math.PI/2,f.rotation.z=-Math.PI/2,f.position.set(-.02,.115,-.05),c.add(f);const u=new P(new rt(.16,.07,.34,2,.01),this.mat("#343942"));u.position.set(.06,.04,.32),c.add(u),this.cardInsertedMesh=new P(new rt(.015,.13,.2,2,.005),this.mat("#4aa3b5",.35)),this.cardInsertedMesh.position.set(.06,.11,.26),this.cardInsertedMesh.visible=!1,c.add(this.cardInsertedMesh),c.position.set(-.34,1.13,-.95),t.add(c);const d=new Et,v=new P(new It(.27,.28,.026,26),this.mat("#4c9699",.58));v.position.y=.013,d.add(v),this.changeMatRing=new P(new oi(.28,.33,26),new _e({color:"#ef4444",side:Ge})),this.changeMatRing.rotation.x=-Math.PI/2,this.changeMatRing.position.y=.02,this.changeMatRing.visible=!1,d.add(this.changeMatRing),d.position.set(-.32,1.14,-.18),t.add(d),this.interactive.push({obj:d,action:{type:"undoDenom"}}),this.anchorWorld.set("change_mat",new U(-4.07,1.16,-1.23)),this.regLcdCanvas=document.createElement("canvas"),this.regLcdCanvas.width=384,this.regLcdCanvas.height=240,this.regLcdTex=new fn(this.regLcdCanvas),this.regLcdTex.colorSpace=pe,this.drawRegisterLcd(0,0,0,!1);const y=new Et,p=new P(new rt(.52,.13,.58,3,.03),this.mat("#f2e6d5",.55));p.position.y=.065,y.add(p),["#eb655b","#77c9a4","#f5cb5c"].forEach((L,G)=>{const D=new P(new It(.04,.04,.03,12),this.mat(L,.4));D.position.set(-.18,.14,-.14+G*.14),y.add(D)});const m=new P(new rt(.1,.44,.68,2,.03),this.mat("#fff8eb",.5));m.position.set(-.06,.36,0),m.rotation.z=.24,y.add(m);const _=new P(new we(.6,.37),new _e({map:this.regLcdTex}));_.position.set(-.118,.365,0),_.rotation.y=-Math.PI/2,_.rotation.x=0;const w=new Et;w.position.set(-.06,.36,0),w.rotation.z=.24,_.position.set(-.055,0,0),w.add(_),y.add(w),y.scale.setScalar(.8),y.position.set(-.18,1.14,.62),t.add(y);const b=new Et,A=new P(new It(.14,.14,.26,16),new oc({color:"#ffffff",transparent:!0,opacity:.38,roughness:.12}));A.position.y=.13,b.add(A);for(let L=0;L<7;L++){const G=new P(new Qi(.048,0),this.mat(["#ff6b7a","#ffd24c","#5bc0eb","#70d68a"][L%4],.4));G.position.set((L%3-1)*.045,.06+Math.floor(L/3)*.055,(L*7%3-1)*.04),b.add(G)}const T=new P(new It(.155,.155,.065,16),this.mat("#e85d4e",.42));T.position.y=.28,b.add(T),b.position.set(-.34,1.14,1.26),t.add(b),this.cashDrawer=new Et,this.cashDrawer.add(si(1.32,.16,2.08,"#8c5835"));const g=new P(new rt(.08,.19,2.12,2,.02),this.mat("#f2ebe1",.6));g.position.set(-.66,.02,0),this.cashDrawer.add(g);const S=new P(new rt(.09,.05,.56,2,.015),this.mat("#eb655b",.45));S.position.set(-.71,.02,0),this.cashDrawer.add(S);const I=[{val:50},{val:20},{val:10},{val:5},{val:1}],E=this.mat("#cfd8e2",.24,.78);I.forEach((L,G)=>{const D=-.76+G*.38,O=new P(new rt(.6,.08,.34,2,.015),this.mat("#54331d",.8));O.position.set(.24,.06,D),this.cashDrawer.add(O);const z=new P(new rt(.29,.11,.54,2,.012),new Bt({map:this.rmTextures[L.val],roughness:.42}));z.rotation.y=-Math.PI/2,z.position.set(.24,.12,D),z.castShadow=!0,this.cashDrawer.add(z);const B=new P(new rt(.025,.02,.26,2,.005),E);B.position.set(.18,.182,D),this.cashDrawer.add(B);const q=new P(new rt(.32,.02,.025,2,.005),E);q.position.set(.34,.182,D),this.cashDrawer.add(q);const H=new P(new we(.26,.1),new _e({map:Ei(`RM${L.val}`,"#fff8e8","#3d291a")}));H.rotation.x=-Math.PI/2,H.rotation.z=-Math.PI/2,H.position.set(-.04,.178,D),this.cashDrawer.add(H);const K=new P(new oi(.18,.23,22),new _e({color:"#38ef7d",side:Ge}));K.rotation.x=-Math.PI/2,K.position.set(.24,.19,D),K.visible=!1,this.cashDrawer.add(K),this.drawerHintRings.set(L.val,K),this.interactive.push({obj:z,action:{type:"drawerDenom",value:L.val}})});const C=[{val:.5,label:"50¢",bg:"#f7cf54",ring:"#d4a020",z:-.64},{val:.2,label:"20¢",bg:"#f2be3d",ring:"#c48c16",z:0},{val:.1,label:"10¢",bg:"#dde3ea",ring:"#a8b3bf",z:.64}];for(const L of C){const G=new P(new rt(.46,.09,.58,2,.03),this.mat("#54331d",.8));G.position.set(-.36,.06,L.z),this.cashDrawer.add(G);const D=new Et;D.position.set(-.34,.11,L.z);const O=S0(L.label,L.bg,L.ring);O.center.set(.5,.5),O.rotation=-Math.PI/2;const z=[this.mat(L.ring,.3,.55),new Bt({map:O,roughness:.3,metalness:.35}),this.mat(L.ring,.3,.55)];for(let H=0;H<5;H++){const K=new P(new It(.11,.11,.032,18),z);K.position.set((H%2-.5)*.08,H*.012,(H*3%3-1)*.09),D.add(K)}this.cashDrawer.add(D);const B=new P(new we(.26,.1),new _e({map:Ei(L.label,"#fff8e8","#3d291a")}));B.rotation.x=-Math.PI/2,B.rotation.z=-Math.PI/2,B.position.set(-.58,.135,L.z),this.cashDrawer.add(B);const q=new P(new oi(.16,.21,22),new _e({color:"#38ef7d",side:Ge}));q.rotation.x=-Math.PI/2,q.position.set(-.34,.18,L.z),q.visible=!1,this.cashDrawer.add(q),this.drawerHintRings.set(L.val,q),this.interactive.push({obj:D,action:{type:"drawerDenom",value:L.val}}),this.interactive.push({obj:G,action:{type:"drawerDenom",value:L.val}})}this.cashDrawer.position.set(-.15,.92,.95),t.add(this.cashDrawer),this.changeStackGroup.position.set(-.32,1.168,-.18),t.add(this.changeStackGroup),this.counterBagGroup.position.set(.24,1.15,-.2),t.add(this.counterBagGroup),this.scene.add(t),this.interactive.push({obj:t,action:{type:"station",station:"cashier"}})}addTrayGlow(t,e,n=.34,i=.04){const r=new P(new oi(n*.86,n*1.06,28),new _e({color:"#3ee05c",side:Ge,transparent:!0,opacity:.95}));r.rotation.x=-Math.PI/2,r.position.y=i,r.visible=!1,t.add(r),this.trayGlowRings.set(e,r)}buildCommercialChefPrepIsland(){const t=new Et;t.position.set(3.55,0,-.35);const e=new P(new rt(4.65,1,1.82,3,.06),this.mat("#b4d4c6",.72));e.position.y=.5,e.castShadow=!0,e.receiveShadow=!0,t.add(e);const n=new P(new rt(4.8,.1,1.94,3,.04),this.mat("#e8edf2",.34,.28));n.position.y=1.03,n.receiveShadow=!0,t.add(n);const i=new P(new It(.022,.022,.48,8),this.mat("#432d22"));i.position.set(-2.18,1.34,-.78),t.add(i);const r=new P(new rt(.82,.3,.05,2,.02),new Bt({map:yl("厨房","#e6942e"),roughness:.45}));r.position.set(-2.18,1.6,-.78),r.rotation.y=-.3,t.add(r);const a=new P(new rt(4.36,.18,.68,2,.03),this.mat("#cfd7df",.32,.42));a.position.set(-.02,1.15,-.54),t.add(a);const o=(Z,ot="#2a313b")=>{const Ct=new Et;Ct.position.set(Z,1.24,-.54);const Q=new P(new rt(.62,.04,.54,2,.015),this.mat("#dce3eb",.28,.5));Ct.add(Q);const gt=new P(new rt(.54,.03,.46,2,.01),this.mat(ot,.6));return gt.position.y=.012,Ct.add(gt),t.add(Ct),Ct},l=o(-1.78,"#7d4f2b");for(const[Z,ot]of[[-.12,-.08],[.13,-.08],[0,.11]]){const Ct=new P(new Qt(.145,16,10,0,Math.PI*2,0,Math.PI*.55),new Bt({map:this.texBun,roughness:.44}));Ct.position.set(Z,.03,ot),l.add(Ct)}this.addTrayGlow(l,"tray_bun",.34,.04),this.interactive.push({obj:l,action:{type:"kitchenTap",target:"bun"}});const c=o(-1.08,"#d9f2f7"),h=Xi(.24);h.position.y=.05,c.add(h),this.addTrayGlow(c,"tray_lettuce",.34,.04),this.interactive.push({obj:c,action:{type:"kitchenTap",target:"lettuce"}});const f=o(-.38,"#dceff5"),u=new Bt({map:this.texPattyRaw,roughness:.56});for(let Z=0;Z<4;Z++){const ot=new P(new It(.13,.13,.055,18),u);ot.position.set(Z%2===0?-.11:.11,.05+Math.floor(Z/2)*.045,Z<2?-.09:.09),f.add(ot)}this.addTrayGlow(f,"tray_patty",.34,.04),this.interactive.push({obj:f,action:{type:"kitchenTap",target:"patty"}});const d=o(.32,"#2f3540");for(let Z=0;Z<3;Z++){const ot=new P(new rt(.32,.028,.32,2,.01),this.mat("#ffc229",.4));ot.position.y=.04+Z*.03,ot.rotation.y=Z*.14,d.add(ot)}this.addTrayGlow(d,"tray_cheese",.34,.04),this.interactive.push({obj:d,action:{type:"kitchenTap",target:"cheese"}});const v=o(1.02,"#2f3540"),y=new Bt({map:this.texPineapple,roughness:.36});for(let Z=0;Z<2;Z++){const ot=new P(new Wn(.125,.046,10,20),y);ot.rotation.x=Math.PI/2,ot.position.y=.055+Z*.06,v.add(ot)}this.addTrayGlow(v,"tray_pineapple",.34,.04),this.interactive.push({obj:v,action:{type:"kitchenTap",target:"pineapple"}});const p=o(1.72,"#2f3540"),m=new P(new It(.16,.17,.028,16),this.mat("#fffdf8"));m.position.y=.042,p.add(m);const _=new P(new Qt(.068,12,10),this.mat("#ffb627",.2));_.scale.y=.55,_.position.y=.068,p.add(_),this.addTrayGlow(p,"tray_egg",.34,.04),this.interactive.push({obj:p,action:{type:"kitchenTap",target:"egg"}});const w=new Et;w.position.set(-1.72,1.08,.32);const b=new P(new rt(.76,.18,.86,2,.03),this.mat("#b8c2cc",.3,.5));b.position.y=.09,w.add(b);const A=new P(new rt(.62,.04,.44,2,.01),new Bt({color:"#f5a623",emissive:"#d47508",emissiveIntensity:.42,roughness:.18}));A.position.set(0,.165,-.14),w.add(A),this.fryerBasketGroup.position.set(0,.22,-.14);const T=new P(new rt(.5,.08,.36,2,.01),this.mat("#d8e0e8",.25,.7));this.fryerBasketGroup.add(T);const g=new P(new rt(.06,.03,.28,2,.01),this.mat("#282d36"));g.position.set(0,.06,.28),g.rotation.x=-.25,this.fryerBasketGroup.add(g),w.add(this.fryerBasketGroup),this.fryerDrainBoat.position.set(0,.18,.22),w.add(this.fryerDrainBoat),this.addTrayGlow(w,"tray_fryer",.44,.03),t.add(w),this.interactive.push({obj:w,action:{type:"kitchenTap",target:"fryer"}}),this.anchorWorld.set("fryer_vat",new U(3.55-1.72,1.36,-.35+.24));const S=this.buildSqueezeBottle("#ff7847","#fff3e6");S.position.set(-1.16,1.08,.48),this.addTrayGlow(S,"tray_mentaiko",.22,.02),t.add(S),this.interactive.push({obj:S,action:{type:"kitchenTap",target:"mentaiko"}});const I=new P(new rt(1.24,.14,.96,3,.03),this.mat("#87919c",.32,.45));I.position.set(-.42,1.13,.28),t.add(I);for(const Z of[-.78,-.42,-.06]){const ot=new P(new It(.038,.038,.05,12),this.mat("#2c313b"));ot.rotation.x=Math.PI/2,ot.position.set(Z,1.13,.78),t.add(ot)}const E=new P(new rt(1.12,.04,.84,2,.02),new Bt({color:"#323238",roughness:.45,emissive:"#6b2814",emissiveIntensity:.35}));E.position.set(-.42,1.21,.28),t.add(E),this.spiceShakerMesh=new Et;const C=new P(new It(.085,.095,.22,14),this.mat("#6e4c30",.4));C.position.y=.11,this.spiceShakerMesh.add(C);const L=new P(new It(.088,.088,.055,14),this.mat("#d93844",.35,.3));L.position.y=.245,this.spiceShakerMesh.add(L),this.spiceShakerMesh.position.set(.27,1.08,.56),this.addTrayGlow(this.spiceShakerMesh,"tray_spice",.2,.02),t.add(this.spiceShakerMesh),this.interactive.push({obj:this.spiceShakerMesh,action:{type:"kitchenTap",target:"spice"}});const G=new Et,D=new P(new rt(.96,.07,.82,3,.03),this.mat("#e3b476",.62));D.receiveShadow=!0,G.add(D);const O=new P(new we(.76,.64),new Bt({map:this.texWaxPaper,roughness:.65}));O.rotation.x=-Math.PI/2,O.position.y=.038,G.add(O),G.position.set(.84,1.11,.32),t.add(G),this.sauceBottleMayo=this.buildSqueezeBottle("#fff0c2","#d99b26"),this.sauceBottleMayo.position.set(.32,1.08,.02),this.addTrayGlow(this.sauceBottleMayo,"tray_sauce_mayo",.2,.02),t.add(this.sauceBottleMayo),this.interactive.push({obj:this.sauceBottleMayo,action:{type:"kitchenTap",target:"sauce_mayo"}}),this.sauceBottleChilli=this.buildSqueezeBottle("#e0382d","#ffcf5c"),this.sauceBottleChilli.position.set(1.36,1.08,.02),this.addTrayGlow(this.sauceBottleChilli,"tray_sauce_chilli",.2,.02),t.add(this.sauceBottleChilli),this.interactive.push({obj:this.sauceBottleChilli,action:{type:"kitchenTap",target:"sauce_chilli"}});const z=new Et;z.position.set(1.86,1.08,-.02);const B=new P(new rt(.52,.16,.44,2,.02),this.mat("#39424e",.45));B.position.y=.08,z.add(B);for(const[Z,ot]of[[-.12,"#5cb866"],[.12,"#c96d28"]]){const Ct=new P(new rt(.21,.34,.26,2,.02),new Bt({color:ot,roughness:.22,transparent:!0,opacity:.88}));Ct.position.set(Z,.34,-.05),z.add(Ct)}this.drinkCupPreview.position.set(0,.16,.12),z.add(this.drinkCupPreview),this.addTrayGlow(z,"tray_drink",.34,.02),t.add(z),this.interactive.push({obj:z,action:{type:"kitchenTap",target:"drink"}}),this.anchorWorld.set("drink_tap",new U(3.55+1.86,1.42,-.35-.02));const q=new Et;q.position.set(1.84,1.08,.52);const H=new P(new rt(.68,.04,.56,2,.015),this.mat("#d8a165",.65));H.position.y=.02,q.add(H);for(let Z=0;Z<3;Z++){const ot=new P(new rt(.32,.028,.3,2,.008),this.mat(Z%2===0?"#f5b82e":"#c9333d",.55));ot.position.set(-.14,.055+Z*.03,-.06),q.add(ot)}const K=new P(new It(.09,.09,.08,16),this.mat("#f58ea0",.45));K.rotation.z=Math.PI/2,K.position.set(.18,.11,-.08),q.add(K),this.packPreviewGroup.position.set(.02,.05,.08),q.add(this.packPreviewGroup),this.addTrayGlow(q,"tray_pack",.4,.03),t.add(q),this.interactive.push({obj:q,action:{type:"kitchenTap",target:"pack"}}),this.interactive.push({obj:G,action:{type:"kitchenTap",target:"pack"}}),this.grillGroup.position.set(3.55-.42,1.24,-.35+.28),this.scene.add(this.grillGroup),this.assemblyGroup.position.set(3.55+.84,1.15,-.35+.32),this.scene.add(this.assemblyGroup),this.scene.add(t),this.interactive.push({obj:t,action:{type:"station",station:"kitchen"}})}buildSqueezeBottle(t,e){const n=new Et,i=new P(new It(.075,.082,.24,14),this.mat(t,.35));i.position.y=.12,i.castShadow=!0,n.add(i);const r=new P(new It(.06,.076,.045,14),this.mat(e,.4));r.position.y=.26,n.add(r);const a=new P(new ai(.028,.09,10),this.mat(e,.35));return a.position.y=.325,n.add(a),n}buildRightDiningWing(){this.tablePlates=[];for(const t of ks){const e=new Et,n=new P(new rt(1.38,.09,1.08,3,.04),this.mat("#e4b77d",.62));n.position.y=.78,n.castShadow=!0,n.receiveShadow=!0,e.add(n);for(const h of[-.52,.52])for(const f of[-.4,.4]){const u=new P(new It(.042,.05,.76,10),this.mat("#8f5d38"));u.position.set(h,.38,f),e.add(u)}const i=new Et;i.add(si(.58,.03,.42,"#d49b5a"));const r=this.buildBurgerPigModel(.38,!1);r.position.set(-.12,.02,0),i.add(r);const a=Os(!0,.45);a.position.set(.14,.02,0),i.add(a),i.position.set(0,.84,.14),i.visible=!1,e.add(i),this.tablePlates.push(i),e.position.set(t.tableX,0,t.tableZ),this.scene.add(e);const o=new Et,l=new P(new rt(.6,.08,.56,2,.03),this.mat("#d8844c"));l.position.y=.44,o.add(l);const c=new P(new rt(.58,.48,.08,2,.03),this.mat("#c7703a"));c.position.set(0,.68,.25),o.add(c);for(const h of[-.22,.22])for(const f of[-.2,.2]){const u=new P(new It(.03,.03,.44,8),this.mat("#7a4f30"));u.position.set(h,.22,f),o.add(u)}o.position.set(t.seatX,0,t.seatZ),this.scene.add(o)}}buildLiveWalkingPiggy(){this.walkingPiggy=new Et;const t=this.mat("#fbd2d7",.56),e=this.mat("#f497a6",.52),n=new P(new vn(.32,14),new _e({color:"#3d2c20",transparent:!0,opacity:.15}));n.rotation.x=-Math.PI/2,n.position.y=.015,this.walkingPiggy.add(n),this.pigLegs=[];for(const[p,m]of[[-.13,.14],[.13,.14],[-.13,-.14],[.13,-.14]]){const _=new P(new Ys(.052,.1,4,8),e);_.position.set(p,.12,m),this.walkingPiggy.add(_),this.pigLegs.push(_)}const i=new P(new Qt(.25,18,16),t);i.scale.set(.98,.9,1.15),i.position.set(0,.31,-.04),i.castShadow=!0,this.walkingPiggy.add(i);const r=new P(new Wn(.055,.018,8,14,Math.PI*1.5),e);r.position.set(0,.36,-.31),this.walkingPiggy.add(r);const a=new P(new Qt(.22,20,16),t);a.scale.set(1.06,.96,.98),a.position.set(0,.45,.15),a.castShadow=!0,this.walkingPiggy.add(a);const o=new P(new Wn(.16,.028,8,16),this.mat("#d63644",.75));o.rotation.x=Math.PI/2+.2,o.position.set(0,.31,.13),this.walkingPiggy.add(o);const l=new P(new It(.078,.086,.055,14),e);l.rotation.x=Math.PI/2,l.position.set(0,.42,.35),this.walkingPiggy.add(l);const c=this.mat("#281a14",.15),h=new _e({color:"#ffffff"}),f=new _e({color:"#ff7a8e",transparent:!0,opacity:.45});for(const p of[-1,1]){const m=new P(new Qt(.016,6,6),c);m.position.set(p*.028,.42,.38),this.walkingPiggy.add(m);const _=new P(new Qt(.028,10,8),c);_.position.set(p*.095,.49,.32),this.walkingPiggy.add(_);const w=new P(new Qt(.01,6,6),h);w.position.set(p*.095-.008,.5,.342),this.walkingPiggy.add(w);const b=new P(new vn(.036,10),f);b.position.set(p*.145,.43,.31),b.rotation.y=p*.35,this.walkingPiggy.add(b);const A=new P(new ai(.068,.13,10),e);A.position.set(p*.16,.62,.14),A.rotation.z=p<0?.48:-.48,this.walkingPiggy.add(A)}const u=Xi(.16);u.position.set(0,.64,.14),this.walkingPiggy.add(u);const d=new P(new Qt(.15,16,10,0,Math.PI*2,0,Math.PI*.52),new Bt({map:this.texBun,roughness:.45}));d.position.set(0,.65,.14),this.walkingPiggy.add(d);const v=new P(new It(.011,.011,.16,6),this.mat("#d9b27c"));v.position.set(0,.82,.14),this.walkingPiggy.add(v);const y=new P(new rt(.12,.08,.02,2,.005),this.mat("#d93844"));y.position.set(.055,.86,.14),this.walkingPiggy.add(y),this.walkingPiggy.position.set(this.pigX,0,this.pigZ),this.scene.add(this.walkingPiggy),this.interactive.push({obj:this.walkingPiggy,action:{type:"piggy"}})}buildBurgerPigModel(t=1,e=!0){const n=new Et,i=new P(new It(.32,.29,.11,20),this.mat("#e6a650"));i.position.y=.055,n.add(i);let r=.11;if(e){const h=new P(new Qt(.28,18,16),this.mat("#fbd0d5",.6));h.scale.set(1.06,.85,.98),h.position.y=.3,n.add(h);const f=new P(new It(.09,.1,.07,14),this.mat("#f79aa6"));f.rotation.x=Math.PI/2,f.position.set(0,.27,.27),n.add(f);for(const u of[-.11,.11]){const d=new P(new Qt(.028,8,8),this.mat("#281a14",.15));d.position.set(u,.35,.25),n.add(d)}r=.52}else{const h=Xi(.31);h.position.y=r+.02,n.add(h),r+=.04;const f=new P(new It(.29,.29,.1,20),new Bt({map:this.texPattySeared,roughness:.55}));f.position.y=r+.05,n.add(f),r+=.1}if(e){const h=Xi(.31);h.position.y=r+.02,n.add(h),r+=.04}const a=new P(new rt(.45,.035,.45,2,.01),this.mat("#ffc42e"));a.position.y=r+.02,a.rotation.y=.3,n.add(a),r+=.035;const o=new P(new Qt(.3,20,12,0,Math.PI*2,0,Math.PI*.52),new Bt({map:this.texBun,roughness:.45}));o.position.y=r,n.add(o);const l=new P(new It(.014,.014,.24,6),this.mat("#d9b27c"));l.position.y=r+.33,n.add(l);const c=new P(new rt(.17,.11,.025,2,.005),this.mat("#d93844"));return c.position.set(.08,r+.39,0),n.add(c),n.scale.setScalar(t),n}buildDetailedStreetAndNeighbors(){const t=new P(new he(52,.22,3.2),this.mat("#dfd5c3",.88));t.position.set(0,-.11,-6.1),t.receiveShadow=!0,this.scene.add(t);const e=new P(new we(56,5.2),this.mat("#666d78",.9));e.rotation.x=-Math.PI/2,e.position.set(0,-.05,-10.2),e.receiveShadow=!0,this.scene.add(e);for(let r=0;r<6;r++){const a=new P(new we(2.2,.38),this.mat("#f5f2ea",.85));a.rotation.x=-Math.PI/2,a.position.set(0,-.03,-8.2-r*.7),this.scene.add(a)}const n=new P(new he(52,.22,2.8),this.mat("#dfd5c3",.88));n.position.set(0,-.11,-14.1),this.scene.add(n);const i=[{x:-7.5,w:6.4,col:"#e6b898",roof:"#9c6244",name:"茶室 · KOPITIAM"},{x:-.6,w:6.8,col:"#e4ede2",roof:"#4c8758",name:"花店 · FLORIST"},{x:6.4,w:6.6,col:"#ebe0f2",roof:"#7b5ca8",name:"烘焙 · BAKERY"}];for(const r of i){const a=new P(new rt(r.w,5.2,3,2,.08),this.mat(r.col,.85));a.position.set(r.x,2.6,-16.4),this.scene.add(a);const o=new P(new rt(r.w-.4,.26,1.15,2,.04),this.mat(r.roof,.68));o.position.set(r.x,2.85,-14.5),o.rotation.x=.26,this.scene.add(o);const l=new P(new rt(3.2,.62,.12,2,.03),new Bt({map:Ei(r.name,r.roof,"#fffaf0")}));l.position.set(r.x,3.55,-14.8),this.scene.add(l);const c=new P(new he(2.6,1.8,.12),this.mat("#cde6f2",.25));c.position.set(r.x-1.1,1.45,-14.85),this.scene.add(c);const h=new P(new rt(1.1,2.2,.12,2,.02),this.mat(r.roof));h.position.set(r.x+1.4,1.1,-14.85),this.scene.add(h)}for(let r=0;r<6;r++){const a=new Et,o=new P(new It(.18,.13,.26,10),this.mat("#c76b48"));o.position.y=.13,a.add(o);const l=new P(new Qi(.22,1),this.mat(["#f26b7a","#ffd24c","#a784eb","#6ec97a"][r%4]));l.position.y=.36,a.add(l),a.position.set(-2.3+r*.55,0,-14.3),this.scene.add(a)}for(const r of[-4.2,3.2]){const a=new P(new It(.16,.22,1.8,10),this.mat("#8a5a3c"));a.position.set(r,.9,-14.2),this.scene.add(a);const o=new P(new Qi(.95,1),this.mat("#5ea365"));o.position.set(r,2.3,-14.2),this.scene.add(o)}for(const r of[{col:"#5bbab0",z:-8.9,dir:1,x:-12,spd:3},{col:"#f7c74a",z:-11.4,dir:-1,x:10,spd:3.5}]){const a=this.buildDetailedCar(r.col,!1);a.position.set(r.x,0,r.z),a.rotation.y=r.dir>0?0:Math.PI,this.scene.add(a),this.streetCars.push({group:a,speed:r.spd,dir:r.dir})}this.deliveryVan=this.buildDetailedCar("#f2a44e",!0),this.deliveryVan.position.set(-22,0,-8.2),this.scene.add(this.deliveryVan),this.riderMoto=this.buildDetailedMotorbike(),this.riderMoto.position.set(-18,0,-6.9),this.scene.add(this.riderMoto),["smk_girl","smk_boy","uncle","office_lady"].forEach((r,a)=>{const o=this.createCharacterRig(r),l=a%2===0?1:-1;o.group.position.set(-10+a*6.5,0,-6.1-a%2*.45),o.group.rotation.y=l>0?Math.PI/2:-Math.PI/2,this.scene.add(o.group),this.streetWalkers.push({group:o.group,leftLeg:o.leftLeg,rightLeg:o.rightLeg,leftArm:o.leftArm,rightArm:o.rightArm,speed:1.15+a*.14,dir:l,phase:a*1.3})})}buildDetailedCar(t,e=!1){const n=new Et,i=e?3.5:2.6,r=e?1.38:.65,a=new P(new rt(i,r,1.38,3,.14),this.mat(t,.45));if(a.position.y=r/2+.28,a.castShadow=!0,n.add(a),e){const c=new P(new rt(1.05,1.08,1.34,3,.1),this.mat("#fff8ee",.55));c.position.set(1.32,.82,0),n.add(c)}else{const c=new P(new rt(1.45,.56,1.22,3,.12),this.mat(t,.45));c.position.set(-.1,1.12,0),n.add(c);const h=new P(new rt(1.5,.42,1.25,2,.06),this.mat("#1f2d3a",.2));h.position.set(-.1,1.12,0),n.add(h)}const o=new It(.29,.29,.22,16),l=this.mat("#22262e",.8);for(const c of[-i*.32,i*.32])for(const h of[-.66,.66]){const f=new P(o,l);f.rotation.x=Math.PI/2,f.position.set(c,.29,h),n.add(f)}return n}buildDetailedMotorbike(){const t=new Et,e=new P(new rt(1.25,.44,.44,3,.08),this.mat("#2eb561",.5));e.position.y=.52,t.add(e);const n=new P(new rt(.5,.5,.5,2,.05),this.mat("#2eb561"));n.position.set(-.42,.96,0),t.add(n);for(const i of[-.46,.48]){const r=new P(new It(.26,.26,.14,14),this.mat("#22262e"));r.rotation.x=Math.PI/2,r.position.set(i,.26,0),t.add(r)}return t}createCharacterRig(t){const e=new Et,i={smk_girl:{skin:"#f7c9a8",top:"#ffffff",bottom:"#36a6c7",shoe:"#2a3548",iris:"#3c2820",hair:"#261d1a",hairStyle:"ponytail",backpack:"#f28e9c",pinafore:!0},smk_boy:{skin:"#f4c29f",top:"#ffffff",bottom:"#476944",shoe:"#f5f2eb",iris:"#2e241f",hair:"#241c19",hairStyle:"short",backpack:"#3d5e8c"},uncle:{skin:"#ebb38d",top:"#f0b643",vest:"#d99226",bottom:"#3d4d63",shoe:"#6e472b",iris:"#38281e",hair:"#6e6a68",hairStyle:"uncle",glasses:!0},office_lady:{skin:"#f8ccb0",top:"#e87368",vest:"#fff4e6",bottom:"#4a5568",shoe:"#693e28",iris:"#4a3222",hair:"#472e24",hairStyle:"bob",glasses:!0},college_guy:{skin:"#f4c29f",top:"#e87828",vest:"#263a5c",bottom:"#4b8c56",shoe:"#734626",iris:"#2b4673",hair:"#221d1b",hairStyle:"short",backpack:"#d9924c"},xmas_girl:{skin:"#f7cab0",top:"#d43d49",vest:"#fff6eb",bottom:"#3d495c",shoe:"#693e28",iris:"#3d291e",hair:"#4f3429",hairStyle:"bob",beanie:!0},rider_green:{skin:"#eeb894",top:"#2eb561",vest:"#1f2630",bottom:"#2e3540",shoe:"#282d36",iris:"#2c201a",hair:"#241c19",hairStyle:"helmet",helmet:"#2eb561",backpack:"#25964f"},rider_pink:{skin:"#f5c5a6",top:"#e8548c",vest:"#262d38",bottom:"#2e3540",shoe:"#282d36",iris:"#2c201a",hair:"#241c19",hairStyle:"helmet",helmet:"#e8548c",backpack:"#c73c71"}}[t],r=this.mat(i.skin,.68),a=this.mat(i.hair,.76),o=new P(new vn(.35,16),new _e({color:"#3d2c20",transparent:!0,opacity:.16}));o.rotation.x=-Math.PI/2,o.position.y=.015,e.add(o);const l=O=>{const z=new Et;z.position.set(O,.48,0);const B=new P(new It(.095,.09,.16,12),this.mat(i.bottom));B.position.y=-.09,z.add(B);const q=new P(new It(.072,.068,.16,10),i.pinafore?r:this.mat(i.bottom));q.position.y=-.23,z.add(q);const H=new P(new rt(.16,.13,.25,3,.045),this.mat(i.shoe,.62));return H.position.set(0,-.39,.035),z.add(H),z},c=l(-.125),h=l(.125);e.add(c,h);const f=new P(new rt(.46,.5,.32,4,.12),this.mat(i.vest??i.top));if(f.position.y=.73,f.castShadow=!0,e.add(f),i.pinafore){const O=new P(new It(.23,.34,.42,16),this.mat("#36a6c7"));O.position.y=.57,e.add(O);const z=new P(new rt(.28,.24,.34,2,.04),this.mat("#36a6c7"));z.position.y=.83,e.add(z)}if(i.backpack){const O=!!i.helmet,z=new P(new rt(O?.46:.32,O?.48:.34,O?.34:.18,3,.05),this.mat(i.backpack));z.position.set(0,.76,-.24),z.castShadow=!0,e.add(z)}const u=O=>{const z=new Et;z.position.set(O,.92,0),z.rotation.z=O<0?.16:-.16;const B=new P(new Ys(.072,.22,6,10),this.mat(i.top));B.position.y=-.13,z.add(B);const q=new P(new Qt(.068,10,10),r);return q.position.y=-.28,z.add(q),z},d=u(-.27),v=u(.27);e.add(d,v);const y=new P(new It(.085,.095,.12,12),r);y.position.y=1.03,e.add(y);const p=new Et;p.position.y=1.36;const m=new P(new Qt(.32,24,20),r);m.scale.set(1.06,.95,.95),m.castShadow=!0,p.add(m);for(const O of[-.33,.33]){const z=new P(new Qt(.068,10,10),r);z.position.set(O,-.02,-.01),p.add(z)}const _=new _e({color:"#ffffff"}),w=this.mat(i.iris,.25),b=this.mat("#151110",.1),A=new _e({color:"#f27d72",transparent:!0,opacity:.42});for(const O of[-.115,.115]){const z=new P(new Qt(.062,12,10),_);z.scale.set(.95,1.12,.42),z.position.set(O,-.01,.282),p.add(z);const B=new P(new Qt(.045,12,10),w);B.scale.set(.95,1.12,.45),B.position.set(O,-.012,.296),p.add(B);const q=new P(new Qt(.026,10,8),b);q.scale.set(1,1.1,.5),q.position.set(O,-.012,.31),p.add(q);const H=new P(new Qt(.014,8,8),_);H.position.set(O-.018,.016,.32),p.add(H);const K=new P(new rt(.095,.025,.025,2,.01),a);K.position.set(O,.095,.285),K.rotation.z=O<0?.1:-.1,p.add(K);const Z=new P(new vn(.052,12),A);Z.position.set(O*1.58,-.085,.265),Z.rotation.y=O<0?-.32:.32,p.add(Z)}const T=new P(new Qt(.036,10,8),this.mat("#eb9f80",.6));T.scale.set(1.15,.82,.9),T.position.set(0,-.055,.315),p.add(T);const g=new P(new Wn(.042,.011,8,14,Math.PI),this.mat("#6b362b"));if(g.rotation.z=Math.PI,g.position.set(0,-.115,.292),p.add(g),i.glasses){const O=this.mat("#332620",.3,.5);for(const B of[-.115,.115]){const q=new P(new Wn(.072,.012,8,18),O);q.position.set(B,-.01,.312),p.add(q)}const z=new P(new he(.06,.014,.015),O);z.position.set(0,-.005,.315),p.add(z)}if(i.hairStyle==="helmet"&&i.helmet){const O=new P(new Qt(.36,20,14,0,Math.PI*2,0,Math.PI*.64),this.mat(i.helmet,.35));O.position.y=.02,p.add(O);const z=new P(new rt(.46,.12,.14,2,.03),this.mat("#202a38",.2));z.position.set(0,.13,.29),p.add(z)}else{const O=new P(new Qt(.345,22,16,0,Math.PI*2,0,Math.PI*.58),a);O.scale.set(1.06,.98,1.02),O.position.set(0,.03,-.02),p.add(O);const z=new P(new rt(.38,.11,.14,3,.045),a);z.position.set(-.04,.17,.255),z.rotation.z=-.08,p.add(z);const B=new P(new rt(.22,.1,.13,3,.04),a);B.position.set(.14,.16,.25),B.rotation.z=.16,p.add(B);for(const q of[-.31,.31]){const H=new P(A0(.06,.16),a);H.position.set(q,.04,.14),p.add(H)}if(i.hairStyle==="bob")for(const q of[-.29,.29]){const H=new P(new rt(.13,.34,.28,3,.05),a);H.position.set(q,-.06,-.02),p.add(H)}else if(i.hairStyle==="ponytail"){const q=new P(new Qt(.15,12,12),a);q.scale.set(.9,1.35,.9),q.position.set(0,.02,-.38),p.add(q)}if(i.beanie){const q=new P(new ai(.25,.38,14),this.mat("#d63644"));q.position.set(.02,.44,-.03),q.rotation.z=-.16,p.add(q);const H=new P(new Qt(.075,10,10),this.mat("#fffaf0"));H.position.set(.08,.62,-.03),p.add(H)}}e.add(p);const S=new Et;S.add(si(.52,.04,.36,"#e0a969"));const I=this.buildBurgerPigModel(.34,!1);I.position.set(-.1,.02,0),S.add(I),S.position.set(0,.78,.42),S.visible=!1,e.add(S);const E=new Et;E.add(si(.32,.4,.22,"#dfb47e"));const C=new P(new vn(.05,10),this.mat("#d93844"));C.position.set(0,.16,.115),E.add(C),E.position.set(.3,.65,.28),E.visible=!1,e.add(E);const L=new Et,G=new P(new rt(.14,.24,.025,2,.01),this.mat("#1f2833",.3));L.add(G);const D=new P(new we(.115,.2),new _e({color:"#e8fff2"}));return D.position.z=.015,L.add(D),L.position.set(-.26,1.02,.34),L.rotation.y=.25,L.visible=!1,e.add(L),{group:e,leftLeg:c,rightLeg:h,leftArm:d,rightArm:v,trayMesh:S,bagMesh:E,phoneMesh:L,walkPhase:0}}setCameraStation(t){this.targetStation!==t&&(this.targetStation=t,t!=="overview"&&(this.panX=0))}setShopState(t){const e=this.doorSignMesh.material;e.map=t==="open"?this.texDoorOpen:this.texDoorClosed,e.needsUpdate=!0}triggerPiggyHop(){this.piggyHop=1}triggerDeliveryVan(t=2){for(this.vanProgress=0;this.supplyCrateStack.children.length>4;)this.supplyCrateStack.remove(this.supplyCrateStack.children[0]);for(let e=0;e<Math.min(2,t);e++){const n=this.supplyCrateStack.children.length,i=new P(new rt(.46,.34,.42,2,.02),this.mat("#d69f63",.78));i.position.set(n%2===0?-.25:.25,.17+Math.floor(n/2)*.35,0),i.castShadow=!0,this.supplyCrateStack.add(i)}}syncHighlight(t){for(const[e,n]of this.trayGlowRings.entries())n.visible=e===t}drawRegisterLcd(t,e,n,i){const r=`${i}_${t.toFixed(2)}_${e.toFixed(2)}_${n.toFixed(2)}`;if(r===this.lastLcdKey)return;this.lastLcdKey=r;const a=this.regLcdCanvas.getContext("2d"),o=384,l=240,c=Math.round((e-t)*10)/10,h=Math.round((n-c)*10)/10;if(a.fillStyle=i&&h>.01?"#fde8e8":"#dff5ea",a.fillRect(0,0,o,l),a.strokeStyle="#432d22",a.lineWidth=8,a.strokeRect(4,4,o-8,l-8),!i){a.fillStyle="#2d4a3e",a.font="900 44px ui-rounded, PingFang SC, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText("欢迎光临",o/2,l/2-14),a.font="800 22px ui-rounded, sans-serif",a.fillText("STUPIAK'S PORK BURGER",o/2,l/2+34),this.regLcdTex.needsUpdate=!0;return}const f=(u,d,v,y="#2b3832",p=!1)=>{a.fillStyle=y,a.font=`${p?"900 32px":"800 26px"} ui-rounded, PingFang SC, sans-serif`,a.textAlign="left",a.fillText(d,24,u),a.textAlign="right",a.fillText(v,o-24,u)};f(50,"合计",`RM ${t.toFixed(2)}`),f(96,"现金",`RM ${e.toFixed(2)}`),f(142,"找零",`RM ${c.toFixed(2)}`),Math.abs(h)<.01?f(196,"正好 ✓",`RM ${n.toFixed(2)}`,"#15803d",!0):h<0?f(196,"还差",`RM ${Math.abs(h).toFixed(2)}`,"#dc2626",!0):f(196,"多给了",`RM ${h.toFixed(2)}`,"#dc2626",!0),this.regLcdTex.needsUpdate=!0}syncPalletCrates(t){for(;this.supplyCrateStack.children.length>t;)this.supplyCrateStack.remove(this.supplyCrateStack.children[this.supplyCrateStack.children.length-1]);for(;this.supplyCrateStack.children.length<Math.min(6,t);){const e=this.supplyCrateStack.children.length,n=new P(new rt(.46,.34,.42,2,.02),this.mat("#d69f63",.78));n.position.set(e%2===0?-.25:.25,.17+Math.floor(e/2)*.35,0),n.castShadow=!0,this.supplyCrateStack.add(n)}}syncCashState(t,e,n,i,r=0,a=0,o=null,l=!1){this.cashDrawerOpen=t,this.customerBillsGroup.visible=e,this.cardInsertedMesh.visible=l;const c=i.reduce((f,u)=>Math.round((f+u)*10)/10,0);this.drawRegisterLcd(r,a,c,t&&r>0);for(const[f,u]of this.drawerHintRings.entries())u.visible=o===f;const h=Math.round((a-r)*10)/10;for(this.changeMatRing.visible=t&&(o==="undo"||c-h>.01);this.customerBillsGroup.children.length>1;)this.customerBillsGroup.remove(this.customerBillsGroup.children[1]);for(e&&n&&n.forEach((f,u)=>{const d=this.rmTextures[f]??this.rmTextures[50],v=new P(new rt(.31,.016,.6,2,.005),new Bt({map:d,roughness:.42}));v.position.set(u*.07,u*.018,u*.06),v.rotation.y=-Math.PI/2+.14-u*.22,v.castShadow=!0,this.customerBillsGroup.add(v)});this.changeStackGroup.children.length>0;)this.changeStackGroup.remove(this.changeStackGroup.children[0]);i.slice(-8).forEach((f,u)=>{const d=f<1,v=d?new P(new It(.085,.085,.024,14),this.mat(f>=.5?"#f5cb4c":"#cfd8e3",.3,.55)):new P(new he(.24,.015,.46),new Bt({map:this.rmTextures[f]??this.rmTextures[1],roughness:.45}));v.position.set(u%2*.03,u*.022,u%3*.02),d||(v.rotation.y=-Math.PI/2+u*.08),this.changeStackGroup.add(v)})}syncKitchen(t,e,n){this.spiceShakerMesh.rotation.z=Math.sin(n*Math.PI*4)*.45*n,this.spiceShakerMesh.position.y=1.08+n*.18,this.sauceBottleMayo.scale.set(1+e.sauceAnim*.12,1-e.sauceAnim*.08,1+e.sauceAnim*.12),this.sauceBottleChilli.scale.set(1+e.sauceAnim*.12,1-e.sauceAnim*.08,1+e.sauceAnim*.12);const i=new Set(t.map(a=>a.id));for(const[a,o]of this.grillPattyMeshes.entries())i.has(a)||(this.grillGroup.remove(o.group),this.interactive=this.interactive.filter(l=>!(l.action.type==="patty"&&l.action.id===a)),this.grillPattyMeshes.delete(a));const r=[[-.27,-.19],[.27,-.19],[-.27,.19],[.27,.19]];for(const a of t){let o=this.grillPattyMeshes.get(a.id);if(!o){const g=new Et,S=new P(new It(.185,.195,.082,22),new Bt({map:this.texPattyRaw,roughness:.55}));S.castShadow=!0,g.add(S);const I=new Et,E=this.mat("#2b1b12",.8),C=this.mat("#4f8c3a",.7);for(let G=0;G<10;G++){const D=new P(new Qt(.012,6,6),G%3===0?C:E),O=G*.9,z=.03+G%4*.032;D.position.set(Math.cos(O)*z,.045,Math.sin(O)*z),I.add(D)}I.visible=!1,g.add(I);const L=new P(new oi(.21,.25,24),new _e({color:"#f59e0b",side:Ge}));L.rotation.x=-Math.PI/2,L.position.y=-.03,g.add(L),this.grillGroup.add(g),this.interactive.push({obj:g,action:{type:"patty",id:a.id}}),o={group:g,meat:S,ring:L,specks:I},this.grillPattyMeshes.set(a.id,o)}const[l,c]=r[a.slot]??[0,0],h=Math.min(1,a.dropAnim),f=.04,u=-.82,d=f+(l-f)*h,v=u+(c-u)*h,y=h<1?Math.sin(h*Math.PI)*.42:0,p=a.flipAnim>0?Math.sin(a.flipAnim*Math.PI)*.34:0;o.group.position.set(d,.04+y+p,v),o.meat.rotation.x=a.flipAnim>0?a.flipAnim*Math.PI:0,o.specks.visible=a.seasoned;const m=Math.max(a.sideA,a.sideB),_=a.sideA>1.28||a.sideB>1.28,w=o.meat.material,b=_?this.texPattyBurnt:m>=.68?this.texPattySeared:this.texPattyRaw;w.map!==b&&(w.map=b,w.needsUpdate=!0);const T=(a.flipped?a.sideB:a.sideA)>=.68&&!_;o.ring.material.color.set(_?"#ef4444":T?"#22c55e":"#f59e0b"),this.anchorWorld.set(`patty_${a.id}`,new U(this.grillGroup.position.x+d,1.44,this.grillGroup.position.z+v))}for(this.fryerBasketGroup.position.y=e.fryerStage==="frying"?.13:.23;this.fryerDrainBoat.children.length>0;)this.fryerDrainBoat.remove(this.fryerDrainBoat.children[0]);for(e.fryerStage==="fried_plain"?this.fryerDrainBoat.add(Os(!1,.78)):e.fryerStage==="ready"&&e.packStage==="open"&&this.fryerDrainBoat.add(Os(!0,.82));this.drinkCupPreview.children.length>0;)this.drinkCupPreview.remove(this.drinkCupPreview.children[0]);for(e.drinkStage==="pouring"&&e.drinkTarget?this.drinkCupPreview.add(zr(e.drinkTarget,e.drinkProgress,.82)):e.drinkStage==="ready"&&e.drinkReady&&e.packStage==="open"&&this.drinkCupPreview.add(zr(e.drinkReady,1,.85));this.assemblyGroup.children.length>0;)this.assemblyGroup.remove(this.assemblyGroup.children[0]);for(;this.packPreviewGroup.children.length>0;)this.packPreviewGroup.remove(this.packPreviewGroup.children[0]);if(e.packStage==="open"){let a=.04;const o=1+Math.sin(e.bounceAnim*Math.PI)*.12,l=new Et;if(l.scale.set(o,1/Math.sqrt(o),o),e.bunBottom){const c=new P(new It(.29,.26,.1,22),this.mat("#e39d44",.5));c.position.y=a+.05,c.castShadow=!0,l.add(c),a+=.1}if(e.lettuce){const c=Xi(.3);c.position.y=a+.022,l.add(c),a+=.048}for(let c=0;c<e.patties;c++){const h=new P(new It(.28,.28,.092,22),new Bt({map:this.texPattySeared,roughness:.5}));h.position.y=a+.048,h.castShadow=!0,l.add(h),a+=.095}for(let c=0;c<e.cheeseCount;c++){const h=new P(new rt(.44,.032,.44,2,.01),this.mat("#ffc426",.36));h.position.y=a+.018,h.rotation.y=.35+c*.55,l.add(h),a+=.032}if(e.pineapple){const c=new P(new Wn(.155,.055,10,22),new Bt({map:this.texPineapple,roughness:.36}));c.rotation.x=Math.PI/2,c.position.y=a+.042,l.add(c),a+=.068}if(e.egg){const c=new P(new It(.22,.24,.032,18),this.mat("#fffdf9"));c.position.y=a+.02,l.add(c);const h=new P(new Qt(.088,12,10),this.mat("#ffb627",.22));h.scale.y=.55,h.position.y=a+.05,l.add(h),a+=.062}if(e.sauce){const c=E0(e.sauce,.2);c.position.y=a+.018,l.add(c),a+=.028}if(e.bunTop){const c=new P(new Qt(.29,22,14,0,Math.PI*2,0,Math.PI*.54),new Bt({map:this.texBun,roughness:.42}));c.position.y=a,c.castShadow=!0,l.add(c);const h=new P(new It(.013,.013,.23,6),this.mat("#d9b27c"));h.position.y=a+.31,l.add(h);const f=new P(new rt(.16,.1,.022,2,.005),this.mat("#d93844"));f.position.set(.075,a+.37,0),l.add(f)}this.assemblyGroup.add(l)}else if(e.packStage==="wrapped_box"){const a=new Et,o=new P(new rt(.36,.11,.36,2,.02),this.mat("#f5b82e",.55));o.position.y=.055,a.add(o);const l=new P(new rt(.38,.11,.38,2,.02),this.mat("#c9333d",.55));l.position.y=.16,a.add(l),this.packPreviewGroup.add(a)}else if(e.packStage==="in_bag"||e.packStage==="sealed_delivery"){const a=new Et,o=new P(new rt(.36,.46,.26,2,.02),this.mat("#dba86e",.72));if(o.position.y=.23,o.castShadow=!0,a.add(o),e.packStage==="sealed_delivery"){const l=new P(new rt(.37,.07,.27,2,.015),this.mat("#c79156",.72));l.position.y=.46,a.add(l);const c=new P(new vn(.075,14),this.mat("#d93844",.4));c.position.set(0,.41,.135),a.add(c)}this.packPreviewGroup.add(a)}}syncCustomers(t){const e=new Set(t.map(i=>i.id));for(const[i,r]of this.customerRigs.entries())e.has(i)||(this.scene.remove(r.group),this.customerRigs.delete(i));for(this.motoActive=t.some(i=>i.service==="delivery"&&i.phase!=="leaving");this.counterBagGroup.children.length>0;)this.counterBagGroup.remove(this.counterBagGroup.children[0]);const n=t.find(i=>i.phase==="paying");if(n)if(n.service==="delivery"){const i=si(.34,.44,.24,"#dba86e");i.position.y=.22,this.counterBagGroup.add(i);const r=new P(new vn(.06,12),this.mat("#d93844"));r.position.set(0,.36,.125),this.counterBagGroup.add(r)}else{const i=new Et;i.add(si(.56,.035,.42,"#e0a969"));const r=this.buildBurgerPigModel(.4,!1);if(r.position.set(-.12,.02,0),i.add(r),n.order.side){const a=Os(!0,.44);a.position.set(.14,.02,.06),i.add(a)}if(n.order.drink){const a=zr(n.order.drink,1,.46);a.position.set(.15,.02,-.1),i.add(a)}this.counterBagGroup.add(i)}this.tablePlates.forEach((i,r)=>{i.visible=t.some(a=>a.phase==="dining"&&a.seatIndex===r&&Math.hypot(a.x-ks[r].seatX,a.z-ks[r].seatZ)<.22)});for(const i of t){let r=this.customerRigs.get(i.id);r||(r=this.createCharacterRig(i.archetype),this.scene.add(r.group),this.customerRigs.set(i.id,r));const a=i.targetX-i.x,o=i.targetZ-i.z,l=Math.hypot(a,o)>.1;if(i.phase==="dining"&&!l){r.group.position.set(i.x,.04,i.z),r.group.rotation.y=Math.PI,r.leftLeg.rotation.x=-1.35,r.rightLeg.rotation.x=-1.35;const h=Math.sin(this.clock*4.5+i.id)*.12;r.leftArm.rotation.x=-.68+h,r.rightArm.rotation.x=-.68-h,r.trayMesh.visible=!1,r.bagMesh.visible=!1,r.phoneMesh.visible=!1}else{if(r.group.position.set(i.x,0,i.z),r.group.rotation.y=i.rotY,l){r.walkPhase+=.19;const h=Math.sin(r.walkPhase)*.5;r.leftLeg.rotation.x=h,r.rightLeg.rotation.x=-h,r.leftArm.rotation.x=i.hasFood?-.75:-h*.52,r.rightArm.rotation.x=i.hasFood?-.75:h*.52}else{r.leftLeg.rotation.x=0,r.rightLeg.rotation.x=0;const h=i.phase==="paying"&&i.payment?.method==="qr";r.leftArm.rotation.x=h?-.95:Math.sin(this.clock*2+i.id)*.04,r.rightArm.rotation.x=Math.sin(this.clock*2+i.id+1)*.04,r.phoneMesh.visible=h}r.trayMesh.visible=i.hasFood&&i.service==="dinein"&&l,r.bagMesh.visible=i.hasFood&&i.service==="delivery"&&l}this.anchorWorld.set(`cust_head_${i.id}`,new U(i.x,1.92,i.z))}}render(t,e){this.clock+=t;const n=Gr[this.targetStation],i=n.pos.clone(),r=n.look.clone();this.targetStation==="overview"&&(i.x+=this.panX,r.x+=this.panX*.92);const a=Math.min(1,t*6.5);this.currentCamPos.lerp(i,a),this.currentLook.lerp(r,a),this.camera.position.copy(this.currentCamPos),this.camera.lookAt(this.currentLook);const o=this.pigTargetX-this.pigX,l=this.pigTargetZ-this.pigZ,c=Math.hypot(o,l);if(c>.08){const d=Math.min(c,.85*t);this.pigX+=o/c*d,this.pigZ+=l/c*d;const v=Math.atan2(o,l);this.walkingPiggy.rotation.y+=(v-this.walkingPiggy.rotation.y)*Math.min(1,t*6);const y=Math.sin(this.clock*9)*.35;this.pigLegs[0].rotation.x=y,this.pigLegs[1].rotation.x=-y,this.pigLegs[2].rotation.x=-y,this.pigLegs[3].rotation.x=y,this.walkingPiggy.position.y=Math.abs(Math.sin(this.clock*9))*.035}else if(this.walkingPiggy.rotation.y+=(0-this.walkingPiggy.rotation.y)*Math.min(1,t*4),this.walkingPiggy.position.y=0,this.pigWait-=t,this.pigWait<=0){this.pigWait=2.5+Math.random()*2.5;const d=[[-1.1,-1.9],[.9,-2.3],[0,-1.2],[1.2,-.9]],v=d[Math.floor(Math.random()*d.length)];this.pigTargetX=v[0],this.pigTargetZ=v[1]}if(this.piggyHop>0){this.piggyHop=Math.max(0,this.piggyHop-t*2.6);const d=Math.sin(this.piggyHop*Math.PI)*.25;this.walkingPiggy.position.y+=d,this.counterPigDisplay.position.y=1.14+d*.7}this.walkingPiggy.position.x=this.pigX,this.walkingPiggy.position.z=this.pigZ;const h=this.cashDrawerOpen?-1.42:-.15;this.cashDrawer.position.x+=(h-this.cashDrawer.position.x)*Math.min(1,t*8);const f=this.dustMotes.geometry.getAttribute("position");for(let d=0;d<f.count;d++){let v=f.getY(d)+t*.08;v>3.6&&(v=.5),f.setY(d,v)}if(f.needsUpdate=!0,this.xmasBulbs.forEach((d,v)=>{const y=d.material;y.emissiveIntensity=.7+.45*Math.sin(this.clock*3.2+v*1.1)}),e&&(this.steamTimer-=t,this.steamTimer<=0)){this.steamTimer=.16;const d=new P(new Qt(.06+Math.random()*.05,8,8),new _e({color:"#ffffff",transparent:!0,opacity:.42}));d.position.set(this.grillGroup.position.x+(Math.random()-.5)*.75,1.34,this.grillGroup.position.z+(Math.random()-.5)*.55),this.scene.add(d),this.steamPuffs.push({mesh:d,vy:.55+Math.random()*.25,life:0,maxLife:.95})}for(let d=this.steamPuffs.length-1;d>=0;d--){const v=this.steamPuffs[d];v.life+=t,v.mesh.position.y+=v.vy*t,v.mesh.scale.addScalar(t*.85),v.mesh.material.opacity=Math.max(0,.42*(1-v.life/v.maxLife)),v.life>=v.maxLife&&(this.scene.remove(v.mesh),this.steamPuffs.splice(d,1))}for(const d of this.streetCars)d.group.position.x+=d.dir*d.speed*t,d.dir>0&&d.group.position.x>26&&(d.group.position.x=-26),d.dir<0&&d.group.position.x<-26&&(d.group.position.x=26);for(const d of this.streetWalkers){d.group.position.x+=d.dir*d.speed*t,d.phase+=t*6.5;const v=Math.sin(d.phase)*.48;d.leftLeg.rotation.x=v,d.rightLeg.rotation.x=-v,d.leftArm.rotation.x=-v*.5,d.rightArm.rotation.x=v*.5,d.dir>0&&d.group.position.x>18&&(d.group.position.x=-18),d.dir<0&&d.group.position.x<-18&&(d.group.position.x=18)}this.vanProgress>=0&&(this.vanProgress+=t*.28,this.vanProgress<.35?this.deliveryVan.position.x=-18+this.vanProgress/.35*18:this.vanProgress<.68?this.deliveryVan.position.x=0:this.vanProgress<1?this.deliveryVan.position.x=(this.vanProgress-.68)/.32*20:(this.vanProgress=-1,this.deliveryVan.position.x=-22));const u=this.motoActive?2.5:19;this.motoActive&&this.motoX>16&&(this.motoX=-16),this.motoX+=(u-this.motoX)*Math.min(1,t*3.5),this.riderMoto.position.x=this.motoX,this.renderer.render(this.scene,this.camera)}}function si(s,t,e,n){return new P(new rt(s,t,e,2,.025),new Bt({color:n,roughness:.65}))}function A0(s,t){return new rt(s,t,s*1.2,2,.02)}const We="#432d22";function Ml(){return`<svg viewBox="0 0 28 28" class="ic-svg">
    <circle cx="14" cy="14" r="11.5" fill="#ffd44d" stroke="${We}" stroke-width="2.4"/>
    <circle cx="14" cy="14" r="8" fill="#f5b324" opacity="0.45"/>
    <text x="14" y="18" text-anchor="middle" font-size="9.8" font-weight="900" fill="${We}">RM</text>
  </svg>`}function Sl(){return`<svg viewBox="0 0 28 28" class="ic-svg">
    <path d="M12.2 3.2 L15.8 3.2 L16.5 6.2 C17.4 6.5 18.2 6.9 18.9 7.4 L21.8 6.3 L23.6 9.4 L21.3 11.4 C21.5 12.2 21.6 13.1 21.6 14 C21.6 14.9 21.5 15.8 21.3 16.6 L23.6 18.6 L21.8 21.7 L18.9 20.6 C18.2 21.1 17.4 21.5 16.5 21.8 L15.8 24.8 L12.2 24.8 L11.5 21.8 C10.6 21.5 9.8 21.1 9.1 20.6 L6.2 21.7 L4.4 18.6 L6.7 16.6 C6.5 15.8 6.4 14.9 6.4 14 C6.4 13.1 6.5 12.2 6.7 11.4 L4.4 9.4 L6.2 6.3 L9.1 7.4 C9.8 6.9 10.6 6.5 11.5 6.2 Z"
      fill="#eef4fb" stroke="${We}" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="14" cy="14" r="3.8" fill="#5b9bd5" stroke="${We}" stroke-width="2"/>
  </svg>`}function bl(){return`<svg viewBox="0 0 24 24" class="ic-svg">
    <circle cx="12" cy="12" r="9.2" fill="#fff6df" stroke="${We}" stroke-width="2.2"/>
    <path d="M12 7 V12 L15.5 14" fill="none" stroke="${We}" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`}function wl(){return`<svg viewBox="0 0 32 32" class="ic-svg">
    <circle cx="16" cy="17" r="12" fill="#fff3d1" stroke="${We}" stroke-width="2.3"/>
    <path d="M16 17 L16 5 A12 12 0 0 1 26.4 11 Z" fill="#e84c58"/>
    <path d="M16 17 L26.4 23 A12 12 0 0 1 16 29 Z" fill="#f5a623"/>
    <path d="M16 17 L5.6 23 A12 12 0 0 1 5.6 11 Z" fill="#58b878"/>
    <circle cx="16" cy="17" r="12" fill="none" stroke="${We}" stroke-width="2.3"/>
    <circle cx="16" cy="17" r="3.5" fill="#ffd24c" stroke="${We}" stroke-width="2"/>
    <path d="M16 8 L13 2 H19 Z" fill="#ff4757" stroke="${We}" stroke-width="1.8" stroke-linejoin="round"/>
  </svg>`}function R0(s){return s==="delivery"?`<svg viewBox="0 0 28 28" class="ic-svg">
      <circle cx="8" cy="21" r="4" fill="#3a4252" stroke="${We}" stroke-width="2"/>
      <circle cx="21" cy="21" r="4" fill="#3a4252" stroke="${We}" stroke-width="2"/>
      <path d="M8 21 L14 14 H20 L21 21" fill="none" stroke="#2eb561" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="6" y="10" width="7" height="6" rx="1.5" fill="#2eb561" stroke="${We}" stroke-width="1.8"/>
    </svg>`:`<svg viewBox="0 0 28 28" class="ic-svg">
    <rect x="4" y="13" width="20" height="4" rx="2" fill="#d99a54" stroke="${We}" stroke-width="2"/>
    <path d="M8 17 V24 M20 17 V24 M14 7 C10 7 8 10 8 13 H20 C20 10 18 7 14 7 Z" fill="#f5be62" stroke="${We}" stroke-width="2"/>
  </svg>`}class C0{constructor(t,e,n){this.canvas=t,this.zh=e,this.onPrizeWon=n,this.lastTs=performance.now(),this.tick(this.lastTs)}canvas;zh;onPrizeWon;angle=0;spinning=!1;startAngle=0;targetAngle=0;spinElapsed=0;spinDuration=4.2;lastSliceIdx=-1;pointerKick=0;confetti=[];rafId=0;lastTs=0;isSpinning(){return this.spinning}spin(t){if(this.spinning)return;const e=ri.length,n=Math.PI*2/e,i=((-Math.PI/2-(t+.5)*n)%(Math.PI*2)+Math.PI*2)%(Math.PI*2),r=(this.angle%(Math.PI*2)+Math.PI*2)%(Math.PI*2);let a=i-r;a<0&&(a+=Math.PI*2);const o=(Math.random()-.5)*n*.42;this.startAngle=this.angle,this.targetAngle=this.angle+Math.PI*2*6+a+o,this.spinElapsed=0,this.spinDuration=4.1,this.spinning=!0,this.lastSliceIdx=-1,st.shutter()}destroy(){cancelAnimationFrame(this.rafId)}spawnConfetti(){const t=["#ffd24c","#ff5c6c","#52d17c","#5cb8ff","#b87aff","#ff9642"];this.confetti=[];for(let e=0;e<64;e++){const n=Math.random()*Math.PI*2,i=90+Math.random()*220;this.confetti.push({x:320,y:320,vx:Math.cos(n)*i,vy:Math.sin(n)*i-90,rot:Math.random()*Math.PI,vRot:(Math.random()-.5)*10,color:t[e%t.length],w:10+Math.random()*7,h:6+Math.random()*5})}}tick=t=>{const e=Math.min(.05,(t-this.lastTs)/1e3);if(this.lastTs=t,this.spinning){this.spinElapsed+=e;const n=Math.min(1,this.spinElapsed/this.spinDuration),i=1-Math.pow(1-n,4.2);this.angle=this.startAngle+(this.targetAngle-this.startAngle)*i;const r=ri.length,a=Math.PI*2/r,o=((-Math.PI/2-this.angle)%(Math.PI*2)+Math.PI*2)%(Math.PI*2),l=Math.floor(o/a)%r;if(l!==this.lastSliceIdx&&(this.lastSliceIdx=l,this.pointerKick=1,st.tick(l%8)),n>=1){this.spinning=!1;const c=((-Math.PI/2-this.angle)%(Math.PI*2)+Math.PI*2)%(Math.PI*2),h=Math.floor(c/a)%r;this.spawnConfetti(),st.unlock(),this.onPrizeWon(ri[h])}}else this.angle+=e*.06;this.pointerKick>0&&(this.pointerKick=Math.max(0,this.pointerKick-e*7.5));for(let n=this.confetti.length-1;n>=0;n--){const i=this.confetti[n];i.x+=i.vx*e,i.y+=i.vy*e,i.vy+=380*e,i.rot+=i.vRot*e,i.y>680&&this.confetti.splice(n,1)}this.draw(),this.rafId=requestAnimationFrame(this.tick)};draw(){const t=this.canvas.getContext("2d");if(!t)return;const e=640,n=640;this.canvas.width!==e&&(this.canvas.width=e,this.canvas.height=n),t.clearRect(0,0,e,n);const i=e/2,r=n/2+12,a=258;t.save(),t.beginPath(),t.arc(i,r+12,a+24,0,Math.PI*2),t.fillStyle="rgba(67, 45, 34, 0.22)",t.fill(),t.restore();const o=t.createRadialGradient(i,r-40,a-20,i,r,a+26);o.addColorStop(0,"#f7c548"),o.addColorStop(.55,"#c93838"),o.addColorStop(1,"#6b2323"),t.beginPath(),t.arc(i,r,a+24,0,Math.PI*2),t.fillStyle=o,t.fill(),t.lineWidth=6,t.strokeStyle="#432d22",t.stroke(),t.beginPath(),t.arc(i,r,a+4,0,Math.PI*2),t.fillStyle="#ffdf78",t.fill();const l=ri.length,c=Math.PI*2/l;t.save(),t.translate(i,r),t.rotate(this.angle);for(let h=0;h<l;h++){const f=ri[h],u=h*c,d=u+c;t.beginPath(),t.moveTo(0,0),t.arc(0,0,a,u,d),t.closePath(),t.fillStyle=f.color,t.fill(),t.lineWidth=4,t.strokeStyle="#432d22",t.stroke(),t.save(),t.rotate(u+c/2),t.fillStyle=f.textColor,t.font="900 23px ui-rounded, 'PingFang SC', sans-serif",t.textAlign="right",t.textBaseline="middle";const v=this.zh()?f.shortZh:f.shortEn;t.fillText(v,a-24,0),t.beginPath(),t.arc(a-168,0,14,0,Math.PI*2),t.fillStyle=f.kind==="voucher"?"#ffe37a":"#ffffff",t.fill(),t.lineWidth=3,t.strokeStyle="#432d22",t.stroke(),t.fillStyle="#432d22",t.font="900 13px ui-rounded, sans-serif",t.textAlign="center",t.fillText(f.kind==="voucher"?"券":"RM",a-168,1),t.restore()}for(let h=0;h<l*2;h++){const f=h*Math.PI/l,u=Math.cos(f)*(a+13),d=Math.sin(f)*(a+13);t.beginPath(),t.arc(u,d,6.5,0,Math.PI*2),t.fillStyle=h%2===0?"#fff6c4":"#ffd24c",t.fill(),t.lineWidth=2.5,t.strokeStyle="#432d22",t.stroke()}t.restore(),t.save(),t.beginPath(),t.arc(i,r,56,0,Math.PI*2),t.fillStyle="#ffd24c",t.fill(),t.lineWidth=5,t.strokeStyle="#432d22",t.stroke(),t.beginPath(),t.arc(i,r,44,0,Math.PI*2),t.fillStyle="#fbd0d5",t.fill(),t.lineWidth=3.5,t.strokeStyle="#432d22",t.stroke(),t.fillStyle="#f59aa8",t.beginPath(),t.ellipse(i,r+6,17,12,0,0,Math.PI*2),t.fill(),t.fillStyle="#432d22",t.beginPath(),t.arc(i-14,r-8,4.2,0,Math.PI*2),t.arc(i+14,r-8,4.2,0,Math.PI*2),t.arc(i-5.5,r+6,2.8,0,Math.PI*2),t.arc(i+5.5,r+6,2.8,0,Math.PI*2),t.fill(),t.restore(),t.save(),t.translate(i,r-a-22),t.rotate(-this.pointerKick*.36),t.beginPath(),t.moveTo(0,44),t.lineTo(-22,-8),t.arc(0,-8,22,Math.PI,0,!1),t.closePath(),t.fillStyle="#ff525e",t.fill(),t.lineWidth=5,t.strokeStyle="#432d22",t.stroke(),t.beginPath(),t.arc(0,-6,8,0,Math.PI*2),t.fillStyle="#ffe680",t.fill(),t.restore();for(const h of this.confetti)t.save(),t.translate(h.x,h.y),t.rotate(h.rot),t.fillStyle=h.color,t.fillRect(-h.w/2,-h.h/2,h.w,h.h),t.restore()}}class P0{constructor(t,e,n){this.overlayRoot=t,this.game=e,this.project3D=n,this.draftPiggyName=this.game.s.piggyName,this.game.onChange(()=>{this.wheelInstance?.isSpinning()||this.render()}),this.render(),window.addEventListener("blur",()=>this.game.save()),window.addEventListener("pagehide",()=>this.game.save()),document.addEventListener("visibilitychange",()=>this.game.save())}overlayRoot;game;project3D;modal="none";bookTab="catalog";wheelTab="spin";draftPiggyName="";portraitDismissed=!1;wheelInstance=null;lastWonBanner=null;holdTimer=null;zh(){return this.game.zh()}t(t,e){return this.game.t(t,e)}openModal(t,e){this.modal==="wheel"&&t!=="wheel"&&this.wheelInstance&&(this.wheelInstance.destroy(),this.wheelInstance=null),this.modal=t,t==="handbook"&&e&&(this.bookTab=e),t==="wheel"&&e&&(this.wheelTab=e),t!=="wheel"&&(this.lastWonBanner=null),st.tick(2),this.render()}tickLive(){const t=this.game;if(t.screen==="loading"){const l=this.overlayRoot.querySelector(".load-fill");l&&(l.style.width=`${Math.round(t.loadingPct)}%`);return}const e=this.overlayRoot.querySelector(".hud-time");e&&(e.textContent=`${this.t(`第${t.s.day}天`,`Day ${t.s.day}`)} · ${t.timeLabel()}`);const n=this.overlayRoot.querySelectorAll(".live-v-clock");if(n.length>0){const l=new Date,c=`${String(l.getHours()).padStart(2,"0")}:${String(l.getMinutes()).padStart(2,"0")}:${String(l.getSeconds()).padStart(2,"0")}`;n.forEach(h=>h.textContent=c)}const i=this.overlayRoot.querySelector(".pat-fill"),r=t.getCounterCustomer();if(i&&r){const l=Math.max(0,Math.min(100,Math.round(r.patience*100)));i.style.width=`${l}%`,i.style.background=r.patience>.58?"#45c466":r.patience>.28?"#f5a623":"#ef4444"}const a=this.overlayRoot.querySelector(".spatial-badges");if(a)if(this.modal!=="none")a.innerHTML="";else if(t.station==="kitchen"){const l=[];for(const c of t.patties){if(c.dropAnim<.92)continue;const h=this.project3D(`patty_${c.id}`);if(!h.visible)continue;const f=c.flipped?c.sideB:c.sideA,u=Math.min(100,Math.round(f/.72*100)),d=f>=(c.flipped?.68:.72)&&c.sideA<=1.28&&c.sideB<=1.28,v=c.sideA>1.28||c.sideB>1.28,y=v?"burnt":d?"ready":"cook",p=c.seasoned?"✦":"",m=v?this.t("焦✕","Burnt"):d?c.flipped?`${p}${this.t("上堡✓","Plate✓")}`:`${p}${this.t("翻面↻","Flip↻")}`:`${p}${u}%`;l.push(`<div class="patty-ring-tag ${y}" style="left:${h.x.toFixed(1)}%;top:${h.y.toFixed(1)}%">${m}</div>`)}if(t.assembly.fryerStage==="frying"||t.assembly.fryerStage==="fried_plain"){const c=this.project3D("fryer_vat");if(c.visible){const h=t.assembly.fryerStage==="frying"?`${this.t("油炸","Fry")} ${Math.round(t.assembly.fryerProgress*100)}%`:this.t("淋明太子酱!","Add Sauce!"),f=t.assembly.fryerStage==="fried_plain"?"ready":"cook";l.push(`<div class="patty-ring-tag ${f}" style="left:${c.x.toFixed(1)}%;top:${c.y.toFixed(1)}%">${h}</div>`)}}if(t.assembly.drinkStage==="pouring"){const c=this.project3D("drink_tap");c.visible&&l.push(`<div class="patty-ring-tag cook" style="left:${c.x.toFixed(1)}%;top:${c.y.toFixed(1)}%">${this.t("萃茶","Pour")} ${Math.round(t.assembly.drinkProgress*100)}%</div>`)}a.innerHTML=l.join("")}else if(t.station==="cashier")if(r?.phase==="paying"&&r.payment?.method==="cash"&&!r.payment.cashTaken){const l=this.project3D("take_cash");a.innerHTML=l.visible?`<button class="cash-tap-tag" data-take-cash style="left:${l.x.toFixed(1)}%;top:${l.y.toFixed(1)}%">${this.t("收现钞","Take")} ${le(r.payment.cashTendered??r.payment.total)}</button>`:"";const c=a.querySelector("[data-take-cash]");c&&(c.onclick=()=>t.takeCustomerCashBill())}else a.innerHTML="";else if(t.station==="drawer"){if(r?.payment?.method==="cash"){const l=ee((r.payment.cashTendered??r.payment.total)-r.payment.total);if(ee(r.payment.changeGiven-l)>.01){const h=this.project3D("change_mat");a.innerHTML=h.visible?`<button class="mat-over-pill" data-undo-mat style="left:${h.x.toFixed(1)}%;top:${(h.y+8).toFixed(1)}%"><b>${le(r.payment.changeGiven)}</b> ${this.t("多了·点垫退回","Over·Tap")}</button>`:"";const f=a.querySelector("[data-undo-mat]");f&&(f.onclick=()=>t.undoLastDrawerDenom())}else a.innerHTML=""}}else if(t.station==="overview"){const l=[];for(const h of t.customers){if(!h.headBubble)continue;const f=this.project3D(`cust_head_${h.id}`);if(!f.visible)continue;const u=h.headBubble.stars,d=`<span class="hb-gold">${"★".repeat(u)}</span><span class="hb-grey">${"★".repeat(5-u)}</span>`;l.push(`<div class="head-star-pill" style="left:${f.x.toFixed(1)}%;top:${f.y.toFixed(1)}%">${d}</div>`)}if(t.s.pendingCrates.length>0){const h=this.project3D("pallet_crates");h.visible&&l.push(`<button class="pallet-crate-pill" data-unpack-pallet style="left:${h.x.toFixed(1)}%;top:${h.y.toFixed(1)}%">✦ ${this.t(`点击拆箱 (${t.s.pendingCrates.length})`,`Unpack (${t.s.pendingCrates.length})`)}</button>`)}a.innerHTML=l.join("");const c=a.querySelector("[data-unpack-pallet]");c&&(c.onclick=()=>t.unpackPalletCrate())}else a.innerHTML="";const o=this.overlayRoot.querySelector(".floats-layer");o&&(o.innerHTML=t.floats.map(l=>{const c=36-l.age*15,h=Math.max(0,1-l.age/1.55);return`<div class="float-pop" style="top:${c}%;color:${l.color};opacity:${h.toFixed(2)}">${l.text}</div>`}).join(""))}renderSplashAndLoading(){const t=this.game;return t.screen==="splash"?`
      <div class="cream-screen">
        <div class="round-logo pop-in">
          <img src="./brand.jpg" alt="Stupiak's Pork Burger" />
        </div>
      </div>`:`
    <div class="cream-screen">
      <div class="loading-stack">
        <div class="round-logo small">
          <img src="./brand.jpg" alt="Stupiak's Pork Burger" />
        </div>
        <div class="load-title-zh">阿笨的猪堡店</div>
        <div class="load-title-en">Stupiak’s Pork Burger · Kuching</div>
        <div class="load-track"><div class="load-fill" style="width:${Math.round(t.loadingPct)}%"></div></div>
      </div>
      <div class="studio-stamp">100% PURE PORK BURGER · SCAN & PLAY</div>
    </div>`}renderExteriorOverlay(){const t=this.game,e=t.s.vouchers.filter(n=>!n.redeemed).length;return`
    <div class="ext-overlay">
      <header class="ft-top-hud">
        <div class="ft-left">
          <button class="ft-pause-btn" data-open-modal="settings">${Sl()}</button>
          <button class="ft-wheel-mini" data-open-modal="wheel">
            ${wl()}
            <span>${this.t("幸运转盘","Lucky Spin")}</span>
            ${t.s.spinTokens+e>0?`<em class="badge-dot">${t.s.spinTokens||e}</em>`:""}
          </button>
        </div>

        <div class="ext-brand-plaque">
          <img src="./brand.jpg" class="plaque-medallion" alt="" />
          <div class="plaque-title">Stupiak’s Burger</div>
          <div class="plaque-sub">${this.t("古晋街坊最爱的现煎猪堡店","Kuching’s Coziest Pork Burger")}</div>
        </div>

        <div class="ft-right">
          <div class="ft-cash-pill"><span class="coin-wrap">${Ml()}</span><b>${le(t.s.money)}</b></div>
        </div>
      </header>

      <div class="ext-bottom">
        <div class="day-chip">${bl()}<span>${this.t(`第 ${t.s.day} 天`,`Day ${t.s.day}`)}</span></div>
        <button class="open-hero-btn" data-enter-shop>${this.t("开店","OPEN")}</button>
      </div>
    </div>`}renderPiggyNaming(){const e=this.game.zh()?Pc:Lc;return`
    <div class="modal-bg">
      <div class="ft-ribbon-modal narrow">
        <div class="ft-ribbon coral">
          <span>${this.t("认识你的招财小猪","Meet Your Shop Piggy")}</span>
        </div>
        <div class="naming-body">
          <div class="naming-avatar"><img src="./assets/piggy_mascot.png" alt="Stupiak Piggy" /></div>
          <div class="naming-right">
            <div class="naming-hint">${this.t("取名即送 1 次幸运转盘门店礼券抽奖！","Name your piggy (+1 Free Store Voucher Spin!)")}</div>
            <input class="name-input" type="text" maxlength="12" value="${this.draftPiggyName}" data-piggy-input />
            <div class="preset-grid">
              ${e.map(n=>`<button class="preset-pill ${this.draftPiggyName===n?"sel":""}" data-pick-name="${n}">${n}</button>`).join("")}
            </div>
            <button class="gloss-coral-btn" data-confirm-piggy>${this.t("开始营业准备","Start Prep")}</button>
          </div>
        </div>
      </div>
    </div>`}renderSubLeftQuestAndWheel(){const t=this.game;if(t.station!=="overview")return"";const e=t.s.quest,n=e.progress>=e.target,i=Math.min(100,Math.round(e.progress/e.target*100)),r=t.s.vouchers.filter(o=>!o.redeemed).length,a=t.s.spinTokens>0?t.s.spinTokens:r;return`
    <div class="ft-sub-left">
      <button class="ft-cat-btn ${t.s.spinTokens>0?"glow":""}" data-open-modal="wheel">
        <span class="wheel-svg-box">${wl()}</span>
        <span class="cat-lbl">${this.t("转盘礼券","Spin")}</span>
        ${a>0?`<em class="badge-dot">${a}</em>`:""}
      </button>

      <div class="ft-quest-card ${n?"claimable":""}" ${n?"data-claim-quest":'data-open-modal="wheel"'}>
        <div class="q-top">
          <span class="q-tag">${n?this.t("★ 点击领转盘!","★ Claim Spin!"):this.t("下一个目标","Next Goal")}</span>
          <b>${e.progress}/${e.target}</b>
        </div>
        <div class="q-title">${this.zh()?e.titleZh:e.titleEn}</div>
        <div class="q-bar"><div class="q-fill" style="width:${i}%"></div></div>
      </div>
    </div>`}renderOrderStrip(){const t=this.game;if(t.station==="drawer")return"";const e=t.getCounterCustomer();if(!e)return"";const n=hn[e.order.burger],i=t.assembly,r=n.needsCheese?e.order.extraCheese?2:1:0,a=Math.round(e.patience*100),o=e.patience>.58?"#45c466":e.patience>.28?"#f5a623":"#ef4444",l=e.service==="delivery"?`<span class="guest-pill rider">${this.t("外卖","Rider")} ${e.order.code}</span>`:e.isRegular?`<span class="guest-pill regular">♥ ${this.t(`熟客×${e.visitCount}`,`Reg×${e.visitCount}`)} ${this.zh()?e.nameZh:e.nameEn}</span>`:`<span class="guest-pill newbie">✦ ${this.t("新客","New")} ${this.zh()?e.nameZh:e.nameEn}</span>`;if(t.station==="kitchen"&&e.phase==="ordering"){const h=[{done:i.bunBottom,label:this.t("底包","Bun"),tap:"bun"},{done:i.lettuce,label:this.t("生菜","Lettuce"),tap:"lettuce"},{done:i.patties>=n.patties,label:n.patties>1?this.t(`肉饼×${n.patties}`,"Patty×2"):this.t("煎肉饼","Patty"),tap:"patty"}];if(r>0&&h.push({done:i.cheeseCount>=r,label:r>1?this.t("双芝士","2×Cheese"):this.t("芝士","Cheese"),tap:"cheese"}),n.needsPineapple&&h.push({done:i.pineapple,label:this.t("烤菠萝","Pine"),tap:"pineapple"}),n.needsEgg&&h.push({done:i.egg,label:this.t("太阳蛋","Egg"),tap:"egg"}),h.push({done:i.sauce===n.sauce,label:n.sauce==="houseMayo"?this.t("秘制白酱","Mayo"):this.t("甜辣酱","Chilli"),tap:n.sauce==="houseMayo"?"sauce_mayo":"sauce_chilli"}),h.push({done:i.bunTop,label:this.t("盖顶旗","Crown"),tap:"bun"}),e.order.side){const d=i.sideReady===e.order.side?Pn[e.order.side].nameZh.slice(0,4):i.fryerStage==="fried_plain"?this.t("淋明太子","Sauce!"):i.fryerStage==="frying"?this.t("油炸中…","Frying"):this.t("炸脆薯","Fry");h.push({done:i.sideReady===e.order.side,label:d,tap:i.fryerStage==="fried_plain"?"mentaiko":"fryer"})}e.order.drink&&h.push({done:i.drinkReady===e.order.drink,label:this.zh()?Yi[e.order.drink].nameZh.slice(0,4):"Tea",tap:"drink"});const f=t.isFoodCraftedForCustomer(e);let u="";return f&&(e.service==="dinein"?u=`<button class="mini-go green" data-kitchen-tap="pack">${this.t("装木托盘出餐 ✓","Serve Tray ✓")}</button>`:i.packStage==="open"?u=`<button class="mini-go orange" data-kitchen-tap="pack">${this.t("① 合汉堡盒","1. Box It")}</button>`:i.packStage==="wrapped_box"?u=`<button class="mini-go orange" data-kitchen-tap="pack">${this.t("② 装牛皮纸袋","2. Bag It")}</button>`:i.packStage==="in_bag"&&(u=`<button class="mini-go green" data-kitchen-tap="pack">${this.t("③ 贴猪猪封口贴 ✓","3. Seal Bag ✓")}</button>`)),`
      <div class="kitchen-ticket">
        <div class="kt-head">
          ${l}
          <b class="kt-burger">${this.zh()?n.nameZh:n.nameEn}</b>
          <div class="pat-track"><div class="pat-fill" style="width:${a}%;background:${o}"></div></div>
        </div>
        <div class="kt-steps">
          ${h.map(d=>`<button class="step-chip ${d.done?"done":""}" data-kitchen-tap="${d.tap}">${d.done?"✓ ":""}${d.label}</button>`).join("")}
          ${u}
        </div>
      </div>`}const c=t.isOrderReadyToHandOver(e);return`
    <div class="visual-strip">
      ${l}
      <span class="svc-ic ${e.service}">${R0(e.service)}</span>
      <span class="step-ic"><img src="${n.img}" alt="" /></span>
      ${e.order.side?`<span class="step-ic"><img src="${Pn[e.order.side].img}" alt="" /></span>`:""}
      ${e.order.drink?`<span class="drink-dot" style="background:${Yi[e.order.drink].liquidColor}">茶</span>`:""}
      <b class="ord-price">${le(e.order.total)}</b>
      <div class="pat-track"><div class="pat-fill" style="width:${a}%;background:${o}"></div></div>
      ${e.phase==="paying"?t.station!=="cashier"?`<button class="mini-go green" data-go-station="cashier">${this.t("去收银","Checkout")}</button>`:"":c?`<button class="mini-go green" data-serve-order>${this.t("出餐","Serve")}</button>`:`<button class="mini-go orange" data-go-station="kitchen">${this.t("去做堡","Prep")}</button>`}
    </div>`}renderKitchenBenchLabels(){const t=this.game.s.stock;return`
    <div class="bench-bar">
      <button class="gn-pill" data-kitchen-tap="bun">${this.t("面包","Bun")} <b>${t.bun}</b></button>
      <button class="gn-pill" data-kitchen-tap="lettuce">${this.t("生菜","Veg")} <b>${t.lettuce}</b></button>
      <button class="gn-pill" data-kitchen-tap="patty">${this.t("下肉饼","Patty")} <b>${t.porkPatty}</b></button>
      <button class="gn-pill spice" data-kitchen-tap="spice">${this.t("撒黑椒","Spice")}</button>
      <button class="gn-pill" data-kitchen-tap="cheese">${this.t("芝士","Cheese")} <b>${t.cheese}</b></button>
      <button class="gn-pill" data-kitchen-tap="pineapple">${this.t("烤菠萝","Pine")} <b>${t.pineapple}</b></button>
      <button class="gn-pill" data-kitchen-tap="egg">${this.t("煎蛋","Egg")} <b>${t.egg}</b></button>
      <button class="gn-pill sauce1" data-kitchen-tap="sauce_mayo">${this.t("秘制白酱","Mayo")}</button>
      <button class="gn-pill sauce2" data-kitchen-tap="sauce_chilli">${this.t("甜辣酱","Chilli")}</button>
      <button class="gn-pill fry" data-kitchen-tap="fryer">${this.t("炸脆薯","Fry")} <b>${t.fries}</b></button>
      <button class="gn-pill mentaiko" data-kitchen-tap="mentaiko">${this.t("淋明太子","Mentaiko")}</button>
      <button class="gn-pill tea" data-kitchen-tap="drink">${this.t("萃冰茶","Tea")} <b>${t.teaCup}</b></button>
    </div>`}renderStationControls(){const t=this.game,e=t.getCounterCustomer();if(t.station==="kitchen")return`
      <div class="back-corner">
        <button class="ft-back-btn" data-go-station="overview">${this.t("返回","Back")}</button>
      </div>
      ${this.renderKitchenBenchLabels()}
      <div class="grill-corner-tools">
        <button class="ft-reset-btn" data-clear-burger title="Reset">↺</button>
      </div>`;if(t.station==="drawer"){const a=e?.payment,o=a?ee((a.cashTendered??a.total)-a.total):0,l=!!(a&&Math.abs(a.changeGiven-o)<.01);return`
      <div class="back-corner">
        <button class="ft-back-btn" data-go-station="cashier">${this.t("返回","Back")}</button>
      </div>
      <div class="ft-drawer-stack">
        <button class="ft-hint-btn" data-drawer-hint>${this.t("提示","Hint")}</button>
        <button class="ft-give-btn ${l?"exact":""}" data-drawer-confirm>${this.t("给出","Give")}</button>
      </div>`}if(t.station==="cashier"){let a="";if(e?.phase==="paying"&&e.payment){const o=e.payment;if(o.method==="qr"&&o.qrReceipt){const l=o.qrReceipt,c=l.flaw==="pending";return`
          <div class="back-corner">
            <button class="ft-back-btn" data-go-station="overview">${this.t("返回","Back")}</button>
          </div>
          <div class="qr-verify-card">
            <div class="qr-banner">
              <span>DuitNow · 转账核验</span>
              <b>${this.t("应付","Due")} ${le(o.total)}</b>
            </div>
            <div class="qr-screen-box">
              <div class="qr-row"><span>${this.t("收款商户","Merchant")}</span><b>Stupiak’s Pork Burger</b></div>
              <div class="qr-amt-box">
                <small>${this.t("顾客转账金额","Paid Amount")}</small>
                <strong>${le(l.shownAmount)}</strong>
              </div>
              <div class="qr-row">
                <span>${this.t("状态","Status")}</span>
                <b class="${c?"amber-txt":"green-txt"}">${this.zh()?l.statusTextZh:l.statusTextEn}</b>
              </div>
              <div class="qr-row">
                <span>${this.t("时间","Time")}</span>
                <b>${this.zh()?l.timeTextZh:l.timeTextEn}</b>
              </div>
            </div>
            ${o.feedback?`<div class="pay-warn ${o.feedback.kind}">${o.feedback.text}</div>`:""}
            <div class="qr-actions">
              <button class="qr-reject-btn" data-qr-verify="reject">${this.t("↻ 有问题·请重付","↻ Ask Re-pay")}</button>
              <button class="qr-ok-btn" data-qr-verify="approve">${this.t("✓ 核对无误·收款","✓ Confirm Paid")}</button>
            </div>
          </div>`}o.method==="card"&&(a=`
          <div class="ft-slate-pos">
            <div class="slate-lcd">
              <small>${this.t("金额","Total")} ${le(o.total)}</small>
              <strong>RM ${o.keypadInput||"0.00"}</strong>
            </div>
            ${o.feedback?`<div class="pay-warn warn">${o.feedback.text}</div>`:""}
            <div class="slate-grid">
              ${["1","2","3","4","5","6","7","8","9"].map(l=>`<button class="slate-key" data-kp="${l}">${l}</button>`).join("")}
              <button class="slate-key del" data-kp="BS">${this.t("删除","Del")}</button>
              <button class="slate-key" data-kp="0">0</button>
              <button class="slate-key ok" data-kp-ok>${this.t("确认","OK")}</button>
            </div>
            <div class="slate-dot-row">
              <button class="slate-dot-btn" data-kp=".">● ${this.t("小数点 .","Decimal .")}</button>
              <button class="slate-dot-btn" data-kp="C">${this.t("清空","Clear")}</button>
            </div>
          </div>`)}return`
      <div class="back-corner">
        <button class="ft-back-btn" data-go-station="overview">${this.t("返回","Back")}</button>
      </div>
      ${a}`}const n=t.s.stock.porkPatty<=2||t.s.stock.bun<=2||t.s.stock.lettuce<=2||t.s.stock.fries<=2,i=e?.phase==="paying"?1:0,r=e?.phase==="ordering"?1:0;return`
    <nav class="ft-dock-tray left">
      <button class="ft-btn coral" data-go-station="cashier">
        <img src="./assets/dock_cashier.png" alt="" /><span>${this.t("收银台","Cashier")}</span>
        ${i?'<em class="gold-num">1</em>':""}
      </button>
      <button class="ft-btn amber" data-go-station="kitchen">
        <img src="./assets/dock_kitchen.png" alt="" /><span>${this.t("主厨台","Kitchen")}</span>
        ${r?'<em class="gold-num">1</em>':""}
      </button>
      <button class="ft-btn yellow ${n?"pulse":""}" data-open-modal="wholesaler">
        <img src="./assets/dock_phone.png" alt="" /><span>${this.t("批发商","Supply")}</span>
        ${n?'<em class="mini-dot">!</em>':""}
      </button>
    </nav>
    <nav class="ft-dock-tray right">
      <button class="ft-btn purple" data-open-modal="handbook">
        <img src="./assets/dock_menu.png" alt="" /><span>${this.t("手帐","Book")}</span>
        ${t.s.regulars.length>0?`<em class="mini-dot ok">${t.s.regulars.length}</em>`:""}
      </button>
      <button class="ft-btn mint" data-open-modal="licenses">
        <img src="./assets/food_burger.png" alt="" /><span>${this.t("许可证","Permit")}</span>
      </button>
    </nav>`}renderWholesalerModal(){const t=this.game;return`
    <div class="modal-bg" data-close-bg>
      <div class="ft-ribbon-modal wide">
        <div class="ft-ribbon amber">
          <span>${this.t("阿笨中央厨房批发商","Fresh Ingredient Wholesaler")}</span>
          <small>${this.t("下单后送达门口木托盘拆箱","Delivered to door pallet")}</small>
        </div>
        <button class="ft-red-x" data-open-modal="none">✕</button>
        <div class="pack-grid">
          ${Al.map(e=>{const n=t.s.stock[e.id]??0,i=t.s.money>=e.cost;return`
            <div class="pack-card">
              <div class="pack-thumb">
                <img src="${e.img}" alt="" />
                <span class="stk-badge ${n<=2?"low":""}">${n}</span>
              </div>
              <div class="pack-title">${this.zh()?e.nameZh:e.nameEn}</div>
              <div class="pack-qty">+${e.qty}</div>
              <button class="buy-pill ${i?"":"off"}" data-buy-pack="${e.id}">RM ${e.cost}</button>
            </div>`}).join("")}
        </div>
      </div>
    </div>`}renderHandbookModal(){const t=this.game,e=t.s.unlockedRecipes.length+t.s.unlockedSides.length+Ki.length,n=ir.length+sr.length+Ki.length;let i="";if(this.bookTab==="catalog"){const r=[];for(const a of ir){const o=hn[a],l=t.s.unlockedRecipes.includes(a),c=t.s.soldCounts[a]??0,h=Math.min(100,Math.round(c/20*100));r.push(`
          <div class="cat-card ${l?"":"locked"}">
            <div class="cat-img-wrap"><img src="${o.img}" alt="" /></div>
            <b>${l?this.zh()?o.nameZh:o.nameEn:"???"}</b>
            ${l?`<small>${c}/20</small><div class="cat-bar"><div style="width:${h}%"></div></div>`:`<small>${this.t("许可证未解锁","Locked")}</small>`}
          </div>`)}for(const a of sr){const o=Pn[a],l=t.s.unlockedSides.includes(a),c=t.s.soldCounts[a]??0,h=Math.min(100,Math.round(c/20*100));r.push(`
          <div class="cat-card ${l?"":"locked"}">
            <div class="cat-img-wrap"><img src="${o.img}" alt="" /></div>
            <b>${l?this.zh()?o.nameZh:o.nameEn:"???"}</b>
            ${l?`<small>${c}/20</small><div class="cat-bar"><div style="width:${h}%"></div></div>`:`<small>${this.t("许可证未解锁","Locked")}</small>`}
          </div>`)}for(const a of Ki){const o=Yi[a],l=t.s.soldCounts[a]??0,c=Math.min(100,Math.round(l/20*100));r.push(`
          <div class="cat-card">
            <div class="cat-img-wrap"><span class="tea-swatch" style="background:${o.liquidColor}">茶</span></div>
            <b>${this.zh()?o.nameZh:o.nameEn}</b>
            <small>${l}/20</small>
            <div class="cat-bar"><div style="width:${c}%"></div></div>
          </div>`)}i=`<div class="catalog-grid">${r.join("")}</div>`}else this.bookTab==="regulars"?i=t.s.regulars.length===0?`<div class="empty-note">${this.t("用心做好每一单猪堡，满意的新客就会登记进手帐成为你的老顾客（每次回店额外打赏！）","Delight New Customers to register them as Returning Regulars!")}</div>`:`<div class="reg-grid">
              ${t.s.regulars.map(r=>{const a=hn[r.favBurger];return`
                  <div class="reg-card">
                    <div class="reg-top">
                      <b>♥ ${this.zh()?r.nameZh:r.nameEn}</b>
                      <span class="reg-cnt">${this.t(`到店 ${r.visits} 次`,`${r.visits} Visits`)}</span>
                    </div>
                    <div class="reg-fav">${this.t("最爱：","Fav: ")}${this.zh()?a.nameZh:a.nameEn}</div>
                    <div class="reg-spent">${this.t("累计消费","Spent")} ${le(r.totalSpent)}</div>
                  </div>`}).join("")}
            </div>`:i=`
      <div class="reviews-head-bar">
        <div class="rating-hero">★ ${t.s.rating.toFixed(1)}</div>
        <div class="rating-sub">${this.t(`古晋门店食客真实评价日记 (${t.s.reviews.length} 条)`,`Guest Reviews (${t.s.reviews.length})`)}</div>
      </div>
      <div class="reviews-list">
        ${t.s.reviews.map(r=>`
          <div class="rev-card ${r.stars<=2?"bad":""}">
            <div class="rev-top">
              <div>
                <b>${this.zh()?r.authorZh:r.authorEn}</b>
                <span class="rev-badge ${r.isRegular?"reg":""}">${r.isRegular?this.t(`熟客×${r.visitCount}`,`Reg×${r.visitCount}`):this.t("新客","New")}</span>
              </div>
              <span class="rev-stars">${"★".repeat(r.stars)}${"☆".repeat(5-r.stars)}</span>
            </div>
            <div class="rev-text">“${this.zh()?r.textZh:r.textEn}”</div>
            <div class="rev-meta">${this.t(`第${r.day}天`,`Day ${r.day}`)} · ${this.zh()?r.orderTagZh:r.orderTagEn}</div>
          </div>`).join("")}
      </div>`;return`
    <div class="modal-bg" data-close-bg>
      <div class="ft-ribbon-modal wide">
        <div class="ft-ribbon purple">
          <div class="ribbon-tabs">
            <button class="r-tab ${this.bookTab==="catalog"?"on":""}" data-book-tab="catalog">${this.t("餐点图鉴","Catalog")}</button>
            <button class="r-tab ${this.bookTab==="regulars"?"on":""}" data-book-tab="regulars">${this.t("老顾客","Regulars")} (${t.s.regulars.length})</button>
            <button class="r-tab ${this.bookTab==="reviews"?"on":""}" data-book-tab="reviews">${this.t("食客日记","Reviews")} ★${t.s.rating.toFixed(1)}</button>
          </div>
          <small>${this.t(`已解锁 ${e}/${n}`,`Found ${e}/${n}`)}</small>
        </div>
        <button class="ft-red-x" data-open-modal="none">✕</button>
        ${i}
      </div>
    </div>`}renderLicensesModal(){const t=this.game;return`
    <div class="modal-bg" data-close-bg>
      <div class="ft-ribbon-modal wide">
        <div class="ft-ribbon mint">
          <span>${this.t("阿笨独家配方许可证","Menu Recipe Licenses")}</span>
          <small>${this.t("每张许可证解锁新招牌餐点","Unlock new signature items")}</small>
        </div>
        <button class="ft-red-x" data-open-modal="none">✕</button>
        <div class="license-rows">
          ${ir.map(e=>{const n=hn[e],i=t.s.unlockedRecipes.includes(e),r=t.s.money>=n.unlockCost;return`
            <div class="lic-card ${i?"owned":""}">
              <img src="${n.img}" alt="" />
              <div class="lic-mid">
                <b>${this.zh()?n.nameZh:n.nameEn}</b>
                <small>${this.t("售价","Sell")} ${le(n.price)} · ${n.sauce==="houseMayo"?this.t("配秘制蒜香白酱","House Garlic Mayo"):this.t("配泰式甜辣煎蛋","Thai Sweet Chilli & Egg")}</small>
              </div>
              ${i?`<span class="lic-owned-pill">${this.t("已拥有 ✓","Owned ✓")}</span>`:`<button class="lic-buy-btn ${r?"":"off"}" data-unlock-burger="${e}">${this.t("解锁","Unlock")} RM ${n.unlockCost}</button>`}
            </div>`}).join("")}
          ${sr.map(e=>{const n=Pn[e],i=t.s.unlockedSides.includes(e),r=t.s.money>=n.unlockCost;return`
            <div class="lic-card ${i?"owned":""}">
              <img src="${n.img}" alt="" />
              <div class="lic-mid">
                <b>${this.zh()?n.nameZh:n.nameEn}</b>
                <small>${this.t("售价","Sell")} ${le(n.price)} · ${this.t("现炸酥脆人气配餐","Freshly fried crispy side")}</small>
              </div>
              ${i?`<span class="lic-owned-pill">${this.t("已拥有 ✓","Owned ✓")}</span>`:`<button class="lic-buy-btn ${r?"":"off"}" data-unlock-side="${e}">${this.t("解锁","Unlock")} RM ${n.unlockCost}</button>`}
            </div>`}).join("")}
        </div>
      </div>
    </div>`}renderWheelModal(){const t=this.game,e=t.s.vouchers.filter(r=>!r.redeemed).length,n=`
      <div class="wheel-layout">
        <div class="wheel-stage">
          <canvas id="lucky-wheel-canvas" class="wheel-canvas"></canvas>
        </div>
        <div class="wheel-side">
          <div class="spin-count-box">
            <span>${this.t("剩余抽奖次数","Available Spins")}</span>
            <strong>${t.s.spinTokens}</strong>
          </div>
          ${this.lastWonBanner?`<div class="won-banner ${this.lastWonBanner.isVoucher?"voucher":""}">
                  <b>★ ${this.lastWonBanner.title}</b>
                  <p>${this.lastWonBanner.sub}</p>
                  ${this.lastWonBanner.isVoucher?`<button class="mini-go green" data-wheel-tab="vouchers">${this.t("打开礼券包 →","Open Wallet →")}</button>`:""}
                </div>`:`<div class="wheel-desc">
                  <b>${this.t("阿笨门店真实福利大转盘","Stupiak’s Real Voucher Spin")}</b>
                  <p>${this.t("达成左上角目标即可赢取转盘机会！抽中的猪堡抵用券、免费加芝士/烤菠萝券可直接到古晋门店出示核销。","Complete shop goals to earn spins! Win real discount & free-topping vouchers for Stupiak’s Kuching.")}</p>
                </div>`}
          <button class="spin-cta-btn ${t.s.spinTokens>0?"":"off"}" data-trigger-spin>
            ${t.s.spinTokens>0?this.t("立即转动幸运轮盘!","SPIN NOW!"):this.t("完成左上角目标领次数","Complete Goals for Spins")}
          </button>
        </div>
      </div>`,i=t.s.vouchers.length===0?`<div class="empty-note">${this.t("还没有抽中门店礼券哦，快去左侧「幸运转盘」试试手气吧！","No vouchers yet—spin the Lucky Wheel to win real store perks!")}</div>`:`<div class="voucher-list">
            ${t.s.vouchers.map(r=>`
              <div class="voucher-ticket ${r.redeemed?"used":""}">
                <div class="vt-left" style="background:${r.accentColor}">
                  <span class="vt-badge">${r.badgeText}</span>
                  <small>STUPIAK’S</small>
                </div>
                <div class="vt-mid">
                  <div class="vt-title">${this.zh()?r.titleZh:r.titleEn}</div>
                  <div class="vt-desc">${this.zh()?r.descZh:r.descEn}</div>
                  <div class="vt-foot">
                    <span class="vt-code">${r.code}</span>
                    <span class="vt-live">● ${this.t("动态防截图","Live")} <b class="live-v-clock">--:--:--</b></span>
                  </div>
                </div>
                <div class="vt-right">
                  ${r.redeemed?`<span class="used-stamp">${this.t("已核销","USED")}<br/><small>${r.redeemedAt??""}</small></span>`:`<button class="redeem-hold-btn" data-hold-redeem="${r.id}">${this.t("长按核销","Hold Use")}<small>${this.t("店员操作","Staff Only")}</small></button>`}
                </div>
              </div>`).join("")}
          </div>`;return`
    <div class="modal-bg" data-close-bg>
      <div class="ft-ribbon-modal wide">
        <div class="ft-ribbon coral">
          <div class="ribbon-tabs">
            <button class="r-tab ${this.wheelTab==="spin"?"on":""}" data-wheel-tab="spin">${this.t("阿笨幸运转盘","Lucky Wheel")} (<span class="spin-tok-num">${t.s.spinTokens}</span>)</button>
            <button class="r-tab ${this.wheelTab==="vouchers"?"on":""}" data-wheel-tab="vouchers">${this.t("我的门店礼券包","Voucher Wallet")} (${e})</button>
          </div>
        </div>
        <button class="ft-red-x" data-open-modal="none">✕</button>
        ${this.wheelTab==="spin"?n:i}
      </div>
    </div>`}renderModals(){const t=this.game;if(t.shopState==="summary"&&t.summary){const e=t.summary;return`
      <div class="modal-bg">
        <div class="ft-ribbon-modal narrow">
          <div class="ft-ribbon coral"><span>${this.t(`第 ${e.day} 天营业打烊报告`,`Day ${e.day} Summary`)}</span></div>
          <div class="sum-list">
            <div><span>${this.t("出餐总单数","Orders Served")}</span><b>${e.served} (${this.t(`堂食${e.dineIn} · 外卖${e.delivery}`,`${e.dineIn} Dine · ${e.delivery} Rider`)})</b></div>
            <div><span>${this.t("今日顾客均分","Today Rating")}</span><b>★ ${e.avgStars.toFixed(1)}</b></div>
            <div><span>${this.t("新增老顾客","New Regulars")}</span><b class="green">+${e.newRegulars}</b></div>
            <div><span>${this.t("营业收入","Revenue")}</span><b class="green">+${le(e.revenue)}</b></div>
            <div><span>${this.t("批发支出","Supplies")}</span><b class="red">-${le(e.supplyCost)}</b></div>
            <div class="sum-net"><span>${this.t("今日净赚","Net Profit")}</span><b>${e.net>=0?"+":""}${le(e.net)}</b></div>
          </div>
          <button class="gloss-green-btn full" data-next-day>${this.t(`迎接第 ${e.day+1} 天 →`,`Start Day ${e.day+1} →`)}</button>
        </div>
      </div>`}return this.modal==="wholesaler"?this.renderWholesalerModal():this.modal==="handbook"?this.renderHandbookModal():this.modal==="licenses"?this.renderLicensesModal():this.modal==="wheel"?this.renderWheelModal():this.modal==="settings"?`
      <div class="modal-bg" data-close-bg>
        <div class="ft-ribbon-modal narrow">
          <div class="ft-ribbon purple"><span>${this.t("店铺设置","Settings")}</span></div>
          <button class="ft-red-x" data-open-modal="none">✕</button>
          <div class="set-rows">
            <div class="set-row">
              <span>${this.t("游戏音效","Sound Effects")}</span>
              <button class="pill-toggle" data-toggle-sound>${t.s.sound?"ON":"OFF"}</button>
            </div>
            <div class="set-row">
              <span>Language / 语言</span>
              <div class="lang-pair">
                <button class="pill-toggle ${t.s.lang==="zh"?"on":""}" data-set-lang="zh">中文</button>
                <button class="pill-toggle ${t.s.lang==="en"?"on":""}" data-set-lang="en">EN</button>
              </div>
            </div>
            <div class="set-row">
              <span>${this.t("招财小猪","Mascot Piggy")}</span>
              <b>${t.s.piggyName}</b>
            </div>
            <div class="set-row">
              <span>${this.t("重置本机进度","Reset Save")}</span>
              <button class="pill-toggle danger" data-reset-save>${this.t("重置","Reset")}</button>
            </div>
          </div>
        </div>
      </div>`:""}render(){const t=this.game,e=this.portraitDismissed?"":`<div class="portrait-guard">
          <div class="pg-box">
            <img src="./brand.jpg" class="pg-img" alt="" />
            <b>${this.t("请横屏握持手机体验最佳视野","Rotate Phone to Landscape")}</b>
            <button class="pill-toggle" data-dismiss-portrait>${this.t("继续进入","Continue")}</button>
          </div>
        </div>`;if(t.screen==="splash"||t.screen==="loading"){this.overlayRoot.innerHTML=e+this.renderSplashAndLoading(),this.bind();return}if(t.screen==="exterior"){this.overlayRoot.innerHTML=e+this.renderExteriorOverlay()+this.renderModals()+'<div class="floats-layer"></div>',this.bind(),this.mountWheelIfVisible();return}const n=Math.max(1,Math.floor(t.s.totalServed/4)+1),i=t.s.totalServed%4/4*100;this.overlayRoot.innerHTML=`
      ${e}
      <div class="spatial-badges"></div>
      <div class="floats-layer"></div>
      ${t.toast?`<div class="top-toast ${t.toast.kind}">${t.toast.text}</div>`:""}

      <header class="ft-top-hud">
        <div class="ft-left">
          <button class="ft-pause-btn" data-open-modal="settings">${Sl()}</button>
          ${t.station!=="drawer"?`<div class="ft-rep-pill" data-open-modal="handbook" data-sub-tab="reviews" style="cursor:pointer">
                  <span class="star-lv">★ ${n}</span>
                  <div class="lv-bar"><div class="lv-fill" style="width:${i}%"></div></div>
                  <span class="rep-score">★ ${t.s.rating.toFixed(1)}</span>
                </div>`:""}
        </div>

        ${t.station!=="drawer"?`<div class="ft-center">
                <div class="ft-time-pill">${bl()}<span class="hud-time">${this.t(`第${t.s.day}天`,`Day ${t.s.day}`)} · ${t.timeLabel()}</span></div>
                ${t.shopState==="prep"?`<button class="ft-open-btn" data-open-doors>☀ ${this.t("开店","Open")}</button>`:""}
              </div>`:""}

        <div class="ft-right">
          <div class="ft-cash-pill"><span class="coin-wrap">${Ml()}</span><b>${le(t.s.money)}</b></div>
        </div>
      </header>

      ${this.renderSubLeftQuestAndWheel()}
      ${this.renderOrderStrip()}
      ${this.renderStationControls()}
      ${t.showPiggyNaming?this.renderPiggyNaming():""}
      ${this.renderModals()}
    `,this.bind(),this.mountWheelIfVisible(),this.tickLive()}mountWheelIfVisible(){if(this.modal==="wheel"&&this.wheelTab==="spin"){const t=this.overlayRoot.querySelector("#lucky-wheel-canvas");t&&(this.wheelInstance&&this.wheelInstance.destroy(),this.wheelInstance=new C0(t,()=>this.game.zh(),e=>{const n=this.game.commitWheelPrize(e);this.lastWonBanner=n?{title:this.zh()?n.titleZh:n.titleEn,sub:`${this.t("核销码","Code")}: ${n.code} · ${this.t("已存入门店礼券包","Saved in Wallet")}`,isVoucher:!0}:{title:this.zh()?e.labelZh:e.labelEn,sub:this.t("奖励已实时发放到店铺账户！","Credited to your shop!"),isVoucher:!1},this.render()}))}else this.wheelInstance&&(this.wheelInstance.destroy(),this.wheelInstance=null)}bind(){const t=e=>this.overlayRoot.querySelectorAll(e);t("[data-dismiss-portrait]").forEach(e=>e.addEventListener("click",()=>{this.portraitDismissed=!0,this.render()})),t("[data-enter-shop]").forEach(e=>e.addEventListener("click",()=>this.game.enterShopFromExterior())),t("[data-open-doors]").forEach(e=>e.addEventListener("click",()=>this.game.openDoorsForBusiness())),t("[data-piggy-input]").forEach(e=>e.addEventListener("input",()=>{this.draftPiggyName=e.value})),t("[data-pick-name]").forEach(e=>e.addEventListener("click",()=>{this.draftPiggyName=e.dataset.pickName||"",st.tick(3),this.render()})),t("[data-confirm-piggy]").forEach(e=>e.addEventListener("click",()=>this.game.confirmPiggyName(this.draftPiggyName))),t("[data-go-station]").forEach(e=>e.addEventListener("click",n=>{n.stopPropagation(),this.game.setStation(e.dataset.goStation)})),t("[data-open-modal]").forEach(e=>e.addEventListener("click",n=>{n.stopPropagation(),this.openModal(e.dataset.openModal||"none",e.dataset.subTab)})),t("[data-book-tab]").forEach(e=>e.addEventListener("click",()=>{this.bookTab=e.dataset.bookTab,st.tick(2),this.render()})),t("[data-wheel-tab]").forEach(e=>e.addEventListener("click",()=>{this.wheelTab=e.dataset.wheelTab,st.tick(2),this.render()})),t("[data-claim-quest]").forEach(e=>e.addEventListener("click",()=>{this.game.claimQuestReward()&&this.openModal("wheel","spin")})),t("[data-trigger-spin]").forEach(e=>e.addEventListener("click",()=>{if(!this.wheelInstance||this.wheelInstance.isSpinning())return;const n=this.game.pickWheelWinnerIndex();if(n<0){st.alert();return}this.lastWonBanner=null,this.overlayRoot.querySelectorAll(".spin-count-box strong, .spin-tok-num").forEach(r=>r.textContent=String(this.game.s.spinTokens)),this.wheelInstance.spin(n)})),t("[data-hold-redeem]").forEach(e=>{const n=e.dataset.holdRedeem,i=()=>{e.classList.add("holding"),this.holdTimer&&window.clearTimeout(this.holdTimer),this.holdTimer=window.setTimeout(()=>{this.game.redeemStoreVoucher(n)},1200)},r=()=>{e.classList.remove("holding"),this.holdTimer&&(window.clearTimeout(this.holdTimer),this.holdTimer=null)};e.addEventListener("pointerdown",i),e.addEventListener("pointerup",r),e.addEventListener("pointerleave",r)}),t("[data-close-bg]").forEach(e=>e.addEventListener("click",n=>{n.target===e&&this.openModal("none")})),t("[data-kitchen-tap]").forEach(e=>e.addEventListener("click",n=>{n.stopPropagation(),this.game.handleKitchenTap(e.dataset.kitchenTap)})),t("[data-clear-burger]").forEach(e=>e.addEventListener("click",()=>this.game.clearAssembly())),t("[data-serve-order]").forEach(e=>e.addEventListener("click",()=>this.game.serveBuiltOrder())),t("[data-drawer-hint]").forEach(e=>e.addEventListener("click",()=>this.game.requestDrawerHint())),t("[data-drawer-confirm]").forEach(e=>e.addEventListener("click",()=>this.game.confirmCashCheckout())),t("[data-qr-verify]").forEach(e=>e.addEventListener("click",()=>{this.game.verifyQrPayment(e.dataset.qrVerify==="approve")})),t("[data-kp]").forEach(e=>e.addEventListener("click",()=>this.game.pressKeypad(e.dataset.kp))),t("[data-kp-ok]").forEach(e=>e.addEventListener("click",()=>this.game.confirmKeypadCheckout())),t("[data-buy-pack]").forEach(e=>e.addEventListener("click",()=>{this.game.orderSupply(e.dataset.buyPack)})),t("[data-unlock-burger]").forEach(e=>e.addEventListener("click",()=>this.game.unlockRecipe(e.dataset.unlockBurger))),t("[data-unlock-side]").forEach(e=>e.addEventListener("click",()=>this.game.unlockSide(e.dataset.unlockSide))),t("[data-toggle-sound]").forEach(e=>e.addEventListener("click",()=>this.game.toggleSound())),t("[data-set-lang]").forEach(e=>e.addEventListener("click",()=>this.game.setLang(e.dataset.setLang))),t("[data-reset-save]").forEach(e=>e.addEventListener("click",()=>{window.confirm(this.t("确定清除本设备存档并重新开始？","Reset save on this device?"))&&(this.openModal("none"),this.game.resetSave())})),t("[data-next-day]").forEach(e=>e.addEventListener("click",()=>this.game.nextDay()))}}document.addEventListener("gesturestart",s=>s.preventDefault(),{passive:!1});document.addEventListener("gesturechange",s=>s.preventDefault(),{passive:!1});let El=0;document.addEventListener("touchend",s=>{if(s.target?.tagName==="INPUT")return;const e=Date.now();e-El<=320&&s.preventDefault(),El=e},{passive:!1});const L0=document.getElementById("root");L0.innerHTML=`
  <div class="app-shell">
    <div class="canvas-host" id="canvas-host"></div>
    <div class="ui-overlay" id="ui-overlay"></div>
  </div>
`;const D0=document.getElementById("canvas-host"),I0=document.getElementById("ui-overlay"),re=new Ic;let ja;const cn=new T0(D0,s=>{re.screen!=="play"||re.showPiggyNaming||(s.type==="station"?re.setStation(s.station):s.type==="piggy"?re.petPiggy():s.type==="phone"?ja.openModal("wholesaler"):s.type==="unpackCrate"?re.unpackPalletCrate():s.type==="kitchenTap"?re.handleKitchenTap(s.target):s.type==="patty"?re.interactPatty(s.id):s.type==="takeCash"?re.takeCustomerCashBill():s.type==="drawerDenom"?re.addDrawerDenom(s.value):s.type==="undoDenom"&&re.undoLastDrawerDenom())});ja=new P0(I0,re,s=>cn.projectAnchor(s));re.onTriggerVan=()=>cn.triggerDeliveryVan(1);re.onTriggerPiggyHop=()=>cn.triggerPiggyHop();let Tl=performance.now();function Sc(s){requestAnimationFrame(Sc);const t=Math.min(.05,(s-Tl)/1e3);Tl=s,re.step(t);const e=re.getCounterCustomer(),n=re.station==="cashier"&&e?.phase==="paying"&&e.payment?.method==="cash"&&!e.payment.cashTaken,i=!!(re.station==="drawer"||e?.phase==="paying"&&e.payment?.method==="cash"&&e.payment.cashTaken),r=e?.phase==="paying"&&e.payment?.method==="card";cn.setCameraStation(re.station),cn.setShopState(re.shopState),cn.syncHighlight(re.getNextHighlightKey()),cn.syncPalletCrates(re.s.pendingCrates.length),cn.syncCashState(i,n,e?.payment?.cashBills,e?.payment?.givenDenoms??[],e?.payment?.total??0,e?.payment?.cashTendered??0,re.drawerHintDenom,r),cn.syncKitchen(re.patties,re.assembly,re.spiceShakeAnim),cn.syncCustomers(re.customers),cn.render(t,re.patties.length>0||re.assembly.fryerStage==="frying"),ja.tickLive()}requestAnimationFrame(Sc);"serviceWorker"in navigator&&location.protocol==="https:"&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});
