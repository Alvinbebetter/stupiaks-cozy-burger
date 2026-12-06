(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();class Pc{ctx=null;enabled=!0;ensure(){if(!this.enabled)return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}tone(t,e,n,i="sine",r=.08,a=0){const o=this.ensure();if(!o)return;const l=o.currentTime+a,c=o.createOscillator(),h=o.createGain();c.type=i,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(Math.max(40,e),l+n),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(r,l+.012),h.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(h),h.connect(o.destination),c.start(l),c.stop(l+n+.02)}noise(t,e=.04,n=2200){const i=this.ensure();if(!i)return;const r=Math.floor(i.sampleRate*t),a=i.createBuffer(1,r,i.sampleRate),o=a.getChannelData(0);for(let u=0;u<r;u++)o[u]=(Math.random()*2-1)*(1-u/r);const l=i.createBufferSource();l.buffer=a;const c=i.createBiquadFilter();c.type="bandpass",c.frequency.value=n;const h=i.createGain();h.gain.setValueAtTime(e,i.currentTime),h.gain.exponentialRampToValueAtTime(1e-4,i.currentTime+t),l.connect(c),c.connect(h),h.connect(i.destination),l.start()}tick(t=0){const e=[440,493.88,523.25,587.33,659.25,698.46,783.99,880],n=e[t%e.length];this.tone(n,n*1.12,.085,"triangle",.08)}bell(){this.tone(1046.5,1046.5,.36,"sine",.07,0),this.tone(1318.5,1318.5,.45,"sine",.06,.11)}shutter(){this.noise(.32,.06,850),this.tone(240,420,.25,"triangle",.05)}sizzle(){this.noise(.28,.055,3600),this.tone(280,190,.08,"sine",.04)}flip(){this.tone(360,620,.1,"triangle",.08),this.noise(.14,.035,3200)}plop(){this.tone(310,480,.09,"sine",.09)}squirt(){this.tone(420,740,.14,"sine",.06),this.noise(.12,.025,1600)}poke(){this.tone(660,1180,.11,"triangle",.09)}pour(){this.tone(520,840,.12,"sine",.05),this.noise(.18,.03,2400)}cash(){this.tone(987.77,987.77,.12,"triangle",.08,0),this.tone(1318.5,1318.5,.34,"sine",.09,.09),this.tone(1975.5,1975.5,.24,"sine",.04,.12)}scan(){this.tone(1480,1480,.09,"square",.045)}alert(){this.tone(320,220,.16,"sawtooth",.06,0),this.tone(250,170,.22,"sawtooth",.06,.16)}catchWin(){this.tone(587.33,587.33,.1,"triangle",.08,0),this.tone(783.99,783.99,.1,"triangle",.08,.09),this.tone(1174.66,1174.66,.24,"triangle",.09,.18)}pig(){this.tone(360,540,.08,"triangle",.07,0),this.tone(420,620,.1,"triangle",.07,.09)}unlock(){[523.25,659.25,783.99,1046.5].forEach((t,e)=>this.tone(t,t*1.02,.22,"triangle",.08,e*.08))}receipt(){for(let t=0;t<4;t++)this.tone(260+t*25,220,.04,"square",.02,t*.06)}}const it=new Pc,un={signaturePork:{id:"signaturePork",nameZh:"招牌菠萝猪堡",nameEn:"Signature Pork",price:19.9,unlockCost:0,patties:1,needsCheese:!0,needsPineapple:!0,needsEgg:!1,sauce:"houseMayo",img:"./assets/food_burger.png"},sweetChilliPork:{id:"sweetChilliPork",nameZh:"甜辣煎蛋猪堡",nameEn:"Sweet Chilli Pork",price:22.9,unlockCost:55,patties:1,needsCheese:!0,needsPineapple:!1,needsEgg:!0,sauce:"sweetChilli",img:"./assets/food_burger.png"},doublePork:{id:"doublePork",nameZh:"双层厚猪堡",nameEn:"Double Pork",price:27.9,unlockCost:95,patties:2,needsCheese:!0,needsPineapple:!0,needsEgg:!1,sauce:"houseMayo",img:"./assets/food_burger.png"}},ar=["signaturePork","sweetChilliPork","doublePork"],xn={mentaikoFries:{id:"mentaikoFries",nameZh:"明太子脆薯",nameEn:"Mentaiko Fries",price:18.9,unlockCost:0,ingredient:"fries",img:"./assets/food_fries.png"},cheesyBoom:{id:"cheesyBoom",nameZh:"芝士猪球",nameEn:"Cheesy Pork Boom",price:19.9,unlockCost:65,ingredient:"porkPatty",img:"./assets/food_boom.png"}},or=["mentaikoFries","cheesyBoom"],Ri={thaiGreenTea:{id:"thaiGreenTea",nameZh:"泰式冰绿茶",nameEn:"Thai Iced Green Tea",price:6.5,liquidColor:"#63b86c",foamColor:"#f7f3e6"},icedLemonTea:{id:"icedLemonTea",nameZh:"手标冰柠茶",nameEn:"Iced Lemon Tea",price:5.9,liquidColor:"#c96d28",foamColor:"#ffe57f"}},ji=["thaiGreenTea","icedLemonTea"],Pl=[{id:"porkPatty",nameZh:"纯猪里脊肉饼",nameEn:"Pork Patties",qty:8,cost:34,img:"./assets/food_patty.png"},{id:"bun",nameZh:"芝麻布里欧包",nameEn:"Brioche Buns",qty:10,cost:16,img:"./assets/food_bun.png"},{id:"lettuce",nameZh:"鲜脆珊瑚生菜",nameEn:"Crisp Lettuce",qty:12,cost:11,img:"./assets/food_burger.png"},{id:"cheese",nameZh:"浓郁车打芝士",nameEn:"Cheddar Slices",qty:10,cost:14,img:"./assets/food_cheese.png"},{id:"pineapple",nameZh:"焦糖烤菠萝圈",nameEn:"Pineapple Rings",qty:10,cost:14,img:"./assets/food_pineapple.png"},{id:"egg",nameZh:"农场太阳煎蛋",nameEn:"Farm Eggs",qty:8,cost:12,img:"./assets/food_egg.png"},{id:"fries",nameZh:"粗切鲜炸薯条",nameEn:"Fresh Cut Fries",qty:8,cost:22,img:"./assets/food_fries.png"},{id:"teaCup",nameZh:"现萃冰茶原料杯",nameEn:"Iced Tea Cups",qty:10,cost:15,img:"./assets/food_boom.png"}],Lc={smk_girl:[{zh:"陈嘉欣",en:"Jia Xin"},{zh:"林小敏",en:"Xiao Min"},{zh:"黄芷晴",en:"Zhi Qing"}],smk_boy:[{zh:"张俊杰",en:"Jun Jie"},{zh:"刘子轩",en:"Zi Xuan"},{zh:"王伟伦",en:"Wei Lun"}],uncle:[{zh:"林叔",en:"Uncle Lim"},{zh:"黄伯",en:"Uncle Wong"},{zh:"陈哥",en:"Bro Tan"}],office_lady:[{zh:"阿May",en:"May Ling"},{zh:"周小姐",en:"Ms. Chew"},{zh:"吴佩珊",en:"Pei Shan"}],college_guy:[{zh:"阿豪",en:"Ah Hao"},{zh:"Kelvin",en:"Kelvin"},{zh:"郑凯文",en:"Kai Wen"}],xmas_girl:[{zh:"Chloe",en:"Chloe"},{zh:"李思思",en:"Si Si"},{zh:"Rachel",en:"Rachel"}],rider_green:[{zh:"骑手阿杰",en:"Rider Jay"},{zh:"骑手阿明",en:"Rider Ming"}],rider_pink:[{zh:"骑手小雯",en:"Rider Wen"},{zh:"骑手阿康",en:"Rider Kang"}]},ai=[{id:"v_rm2",kind:"voucher",labelZh:"RM 2 猪堡抵用券",labelEn:"RM 2 Burger Voucher",shortZh:"RM2 抵用券",shortEn:"RM2 OFF",color:"#d9434e",textColor:"#fffdf6",voucherTitleZh:"RM 2 招牌猪堡现金抵用券",voucherTitleEn:"RM 2 OFF Any Pork Burger",voucherDescZh:"到店点任意阿笨猪堡立减 RM 2（满 RM 19 可用 · 堂食外带通用）",voucherDescEn:"RM 2 off any handcrafted Stupiak's Pork Burger (min spend RM 19).",voucherBadge:"RM 2 OFF"},{id:"c_rm25",kind:"cash",labelZh:"经营资金 +RM 25",labelEn:"Shop Fund +RM 25",shortZh:"+RM 25",shortEn:"+RM 25",color:"#fff3d6",textColor:"#4a2f20",cashAmount:25},{id:"v_cheese",kind:"voucher",labelZh:"免费加车打芝士券",labelEn:"Free Extra Cheese",shortZh:"免费加芝士",shortEn:"FREE CHEESE",color:"#f2a922",textColor:"#432816",voucherTitleZh:"免费升级浓郁车打芝士片券",voucherTitleEn:"Free Extra Cheddar Cheese Slice",voucherDescZh:"到店购买任意猪堡，免费加赠浓郁车打芝士一片",voucherDescEn:"Free melted cheddar slice upgrade with any burger purchase.",voucherBadge:"FREE CHEESE"},{id:"c_tip",kind:"tipBoost",labelZh:"秘制酱人气加成",labelEn:"Sauce Tip Boost",shortZh:"小费翻倍",shortEn:"2X TIPS",color:"#57b579",textColor:"#ffffff",cashAmount:15},{id:"v_fries3",kind:"voucher",labelZh:"明太子脆薯减 RM3",labelEn:"RM 3 OFF Fries",shortZh:"脆薯减RM3",shortEn:"FRIES -RM3",color:"#e66c37",textColor:"#fffdf6",voucherTitleZh:"人气明太子脆薯立减 RM 3 券",voucherTitleEn:"RM 3 OFF Mentaiko Coated Fries",voucherDescZh:"搭配任意汉堡加购明太子脆薯立减 RM 3",voucherDescEn:"Save RM 3 on freshly torched Mentaiko Coated Fries with any burger.",voucherBadge:"FRIES -RM3"},{id:"c_rm40",kind:"cash",labelZh:"店长红包 +RM 40",labelEn:"Bonus +RM 40",shortZh:"+RM 40",shortEn:"+RM 40",color:"#fff3d6",textColor:"#4a2f20",cashAmount:40},{id:"v_pineapple",kind:"voucher",labelZh:"免费焦糖烤菠萝券",labelEn:"Free Grilled Pineapple",shortZh:"免费烤菠萝",shortEn:"FREE PINE",color:"#7c58c4",textColor:"#ffffff",voucherTitleZh:"免费加焦糖烤菠萝圈体验券",voucherTitleEn:"Free Caramelized Pineapple Topping",voucherDescZh:"到店点任意猪堡免费加一块阿笨灵魂焦糖烤菠萝",voucherDescEn:"Add a juicy caramelized pineapple ring to any burger for free.",voucherBadge:"FREE TOPPING"},{id:"v_rm5_duo",kind:"voucher",labelZh:"熟客双人减 RM 5 券",labelEn:"RM 5 Duo Voucher",shortZh:"双人减RM5",shortEn:"RM5 DUO",color:"#c72c41",textColor:"#ffe999",voucherTitleZh:"熟客专享 · 双人猪堡套餐立减 RM 5 券",voucherTitleEn:"RM 5 OFF Twin Burger Combo",voucherDescZh:"双人同行满 RM 45 立减 RM 5（Royal Richmond Square 门店出示核销）",voucherDescEn:"RM 5 off orders RM 45+ at Stupiak's Royal Richmond Square Kuching.",voucherBadge:"RM 5 OFF"}];function Ll(s){const t=[{kind:"serve_total",titleZh:"新客首单：亲手出餐 1 份猪堡",titleEn:"First Order: Serve 1 Pork Burger",target:1,cashReward:15},{kind:"fry_sides",titleZh:"现炸人气王：炸制售出 2 份脆薯小食",titleEn:"Crispy Hit: Fry & Serve 2 Sides",target:2,cashReward:22},{kind:"delivery_sealed",titleZh:"严实打包：封口送出 1 单骑手外卖",titleEn:"Seal & Pack: Complete 1 Delivery Bag",target:1,cashReward:25},{kind:"five_star",titleZh:"五星口碑：收获 3 条五星好评",titleEn:"5-Star Reputation: Earn 3 5★ Reviews",target:3,cashReward:30},{kind:"regular_served",titleZh:"熟客回流：招待 2 位回头熟客",titleEn:"Loyal Regulars: Serve 2 Returning Guests",target:2,cashReward:35}];if(s<t.length)return{index:s,progress:0,...t[s]};const e=s-t.length;return{index:s,kind:e%2===0?"serve_total":"five_star",titleZh:e%2===0?`爆单店长：再服务 ${3+e%3} 位顾客`:"口碑狂飙：再拿 3 条五星好评",titleEn:e%2===0?`Busy Grill: Serve ${3+e%3} More Guests`:"Top Rated: Earn 3 More 5★ Reviews",progress:0,target:3+e%2,cashReward:35}}const Dc=["阿笨","笨笨","波波","肉丸","胖胖","团子"],Ic=["Stupiak","Benben","Bobo","Mochi","Chubby","Truffle"];function Hi(){return{version:7,lang:"zh",sound:!0,piggyName:"阿笨",namedPiggy:!1,day:1,money:120,rating:4.9,totalServed:0,stock:{porkPatty:10,bun:10,lettuce:12,cheese:10,pineapple:10,egg:8,fries:8,teaCup:10},unlockedRecipes:["signaturePork"],unlockedSides:["mentaikoFries"],reviews:[{id:1,day:1,authorZh:"古晋吃货团",authorEn:"Kuching Foodie",archetype:"college_guy",isRegular:!0,visitCount:2,stars:5,textZh:"Royal Richmond Square 必吃纯猪肉汉堡！焦糖烤菠萝配秘制白酱超多汁！",textEn:"Best 100% pork burger in Kuching! Juicy patty + grilled pineapple is unbeatable!",orderTagZh:"招牌菠萝猪堡",orderTagEn:"Signature Pork"}],regulars:[],spinTokens:1,totalSpins:0,vouchers:[],quest:Ll(0),tipBoostDays:0,soldCounts:{signaturePork:0,sweetChilliPork:0,doublePork:0,mentaikoFries:0,cheesyBoom:0,thaiGreenTea:0,icedLemonTea:0},pendingCrates:[],dirtyTables:[{dirty:!1,tipAmount:0},{dirty:!1,tipAmount:0},{dirty:!1,tipAmount:0}],floorTrashCount:0}}const Ci=[{id:0,label:"1号桌",seatX:-1.55,seatZ:1.55,tableX:-1.55,tableZ:.62},{id:1,label:"2号桌",seatX:1.55,seatZ:1.55,tableX:1.55,tableZ:.62},{id:2,label:"3号桌",seatX:0,seatZ:-2.05,tableX:0,tableZ:-2.92}],lr="stupiaks.fresh3d.v9";function re(s){return Math.round(s*10)/10}function ce(s){return`RM ${s.toFixed(2)}`}function fi(){return{bunBottom:!1,lettuce:!1,patties:0,seasonedPatties:0,cheeseCount:0,pineapple:!1,egg:!1,sauce:null,bunTop:!1,fryerTarget:null,fryerStage:"idle",fryerProgress:0,sideReady:void 0,drinkTarget:null,drinkStage:"idle",drinkProgress:0,drinkReady:void 0,grillEgg:{cooking:!1,progress:0},packStage:"open",bounceAnim:0,sauceAnim:0}}function Nc(s){return s<=20?{tendered:20,bills:[20]}:s<=30?{tendered:30,bills:[20,10]}:s<=40?{tendered:40,bills:[20,20]}:s<=50?{tendered:50,bills:[50]}:s<=60?{tendered:60,bills:[50,10]}:s<=70?{tendered:70,bills:[50,20]}:{tendered:100,bills:[50,50]}}function xo(s="STP"){const t="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let e="",n="";for(let i=0;i<4;i++)e+=t[Math.floor(Math.random()*t.length)];for(let i=0;i<2;i++)n+=t[Math.floor(Math.random()*t.length)];return`${s}-${e}-${n}`}class Uc{s;screen="splash";station="exterior";shopState="prep";splashAge=0;loadingPct=0;showPiggyNaming=!1;dayTime=0;dayDuration=125;customers=[];nextCustomerId=1;orderSeq=101;spawnTimer=1;patties=[];nextPattyId=1;assembly=fi();dayServed=0;dayDineIn=0;dayDelivery=0;dayRev=0;daySupplyCost=0;dayErrors=0;dayStarSum=0;dayStarCount=0;dayNewRegulars=0;summary=null;floats=[];floatId=1;toast=null;petCooldown=0;spiceShakeAnim=0;drawerHintDenom=null;onTriggerVan;onTriggerPiggyHop;onTriggerCounterPigWobble;onTriggerCleanSparkle;listeners=new Set;constructor(){this.s=this.load(),it.enabled=this.s.sound}onChange(t){return this.listeners.add(t),()=>this.listeners.delete(t)}emit(){for(const t of this.listeners)t()}load(){try{const t=localStorage.getItem(lr);if(!t)return Hi();const e=JSON.parse(t);if(e.version!==7||!e.stock)return Hi();const n=Hi();return{...n,...e,stock:{...n.stock,...e.stock},reviews:Array.isArray(e.reviews)?e.reviews:n.reviews,regulars:Array.isArray(e.regulars)?e.regulars:[],vouchers:Array.isArray(e.vouchers)?e.vouchers:[],quest:e.quest??n.quest,soldCounts:{...n.soldCounts,...e.soldCounts??{}},pendingCrates:Array.isArray(e.pendingCrates)?e.pendingCrates:[],dirtyTables:Array.isArray(e.dirtyTables)&&e.dirtyTables.length===3?e.dirtyTables:n.dirtyTables.map(i=>({...i})),floorTrashCount:typeof e.floorTrashCount=="number"?e.floorTrashCount:0}}catch{return Hi()}}save(){try{localStorage.setItem(lr,JSON.stringify(this.s))}catch{}}setLang(t){this.s.lang=t,it.tick(3),this.save(),this.emit()}toggleSound(){this.s.sound=!this.s.sound,it.enabled=this.s.sound,this.s.sound&&it.tick(4),this.save(),this.emit()}resetSave(){localStorage.removeItem(lr),this.s=Hi(),it.enabled=this.s.sound,this.customers=[],this.patties=[],this.assembly=fi(),this.shopState="prep",this.summary=null,this.screen="exterior",this.station="exterior",this.save(),this.emit()}zh(){return this.s.lang==="zh"}t(t,e){return this.zh()?t:e}pushFloat(t,e="#2c7a36"){this.floats.push({id:this.floatId++,text:t,color:e,age:0})}showToast(t,e="ok"){this.toast={text:t,kind:e,ttl:2.3},this.emit()}timeLabel(){if(this.shopState==="prep")return this.t("准备中","PREP");const t=Math.floor(660+Math.min(1,this.dayTime/this.dayDuration)*10*60),e=Math.floor(t/60),n=t%60,i=e>=12?"PM":"AM";return`${e>12?e-12:e}:${String(n).padStart(2,"0")} ${i}`}enterShopFromExterior(){it.shutter(),this.screen="play",this.station="overview",this.shopState="prep",this.customers=[],this.patties=[],this.assembly=fi(),this.s.namedPiggy||(this.showPiggyNaming=!0),this.emit()}confirmPiggyName(t){const e=t.trim().slice(0,12);this.s.piggyName=e||(this.zh()?"阿笨":"Stupiak"),this.s.namedPiggy=!0,this.showPiggyNaming=!1,it.pig(),this.onTriggerPiggyHop?.(),this.save(),this.emit()}openDoorsForBusiness(){this.shopState==="prep"&&(this.shopState="open",this.dayTime=0,this.spawnTimer=.7,this.dayServed=0,this.dayDineIn=0,this.dayDelivery=0,this.dayRev=0,this.daySupplyCost=0,this.dayErrors=0,this.dayStarSum=0,this.dayStarCount=0,this.dayNewRegulars=0,this.summary=null,it.bell(),this.emit())}setStation(t){this.screen==="play"&&this.station!==t&&(this.station=t,it.tick(2),this.emit())}petFloorPiggy(){it.pig(),this.onTriggerPiggyHop?.(),this.petCooldown<=0&&(this.s.money=re(this.s.money+1),this.petCooldown=5,this.pushFloat("+RM 1.00","#d93b60"),this.save(),this.emit())}tapCounterPiggyBank(){it.tick(5),this.onTriggerCounterPigWobble?.()}totalMessCount(){return this.s.dirtyTables.filter(e=>e.dirty).length+this.s.floorTrashCount}cleanTable(t){const e=this.s.dirtyTables[t];if(!e||!e.dirty)return;const n=e.tipAmount;e.dirty=!1,e.tipAmount=0,n>0?(this.s.money=re(this.s.money+n),this.dayRev=re(this.dayRev+n),this.pushFloat(`擦桌整洁 +${ce(n)}`,"#2c7a36"),it.cash()):(this.pushFloat(this.t("桌面已擦净 ✦","Table Wiped Clean ✦"),"#2c7a36"),it.tick(6));const i=Ci[t];i&&this.onTriggerCleanSparkle?.(i.tableX,i.tableZ),this.save(),this.emit()}sweepFloorTrash(){this.s.floorTrashCount<=0||(this.s.floorTrashCount=Math.max(0,this.s.floorTrashCount-1),this.s.rating=Number(Math.min(5,this.s.rating+.05).toFixed(1)),it.tick(7),this.onTriggerCleanSparkle?.(0,-1.9),this.pushFloat(this.t("地面清扫干净 ✦","Floor Swept Clean ✦"),"#2c7a36"),this.save(),this.emit())}cleanNextMess(){const t=this.s.dirtyTables.findIndex(e=>e.dirty);if(t>=0){this.cleanTable(t);return}if(this.s.floorTrashCount>0){this.sweepFloorTrash();return}this.showToast(this.t("店内目前干干净净，一尘不染！","Shop is spotless!"),"ok")}getCounterCustomer(){return this.customers.find(t=>t.phase==="ordering"||t.phase==="paying")??null}advanceQuest(t,e=1){this.s.quest.kind===t&&(this.s.quest.progress>=this.s.quest.target||(this.s.quest.progress=Math.min(this.s.quest.target,this.s.quest.progress+e),this.s.quest.progress>=this.s.quest.target&&(it.unlock(),this.showToast(this.t("目标达成！点击左上角领幸运转盘","Goal Met! Claim Lucky Spin"),"ok")),this.save()))}claimQuestReward(){if(this.s.quest.progress<this.s.quest.target)return!1;const t=this.s.quest.cashReward;return this.s.money=re(this.s.money+t),this.s.spinTokens+=1,this.pushFloat(`+${ce(t)} · +1`,"#d98218"),this.s.quest=Ll(this.s.quest.index+1),it.unlock(),this.save(),this.emit(),!0}pickWheelWinnerIndex(){if(this.s.spinTokens<=0)return-1;this.s.spinTokens-=1,this.s.totalSpins+=1;const t=ai.map((n,i)=>n.kind==="voucher"?i:-1).filter(n=>n>=0);let e;return this.s.totalSpins<=2||Math.random()<.65?e=t[Math.floor(Math.random()*t.length)]:e=Math.floor(Math.random()*ai.length),this.save(),e}commitWheelPrize(t){if(t.kind==="cash"&&t.cashAmount)return this.s.money=re(this.s.money+t.cashAmount),this.pushFloat(`+${ce(t.cashAmount)}`,"#2c7a36"),this.save(),this.emit(),null;if(t.kind==="tipBoost")return this.s.tipBoostDays+=2,t.cashAmount&&(this.s.money=re(this.s.money+t.cashAmount)),this.pushFloat(this.t("小费加成已激活！","2x Tips Active!"),"#2c7a36"),this.save(),this.emit(),null;const e=new Date,n=`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`,i={id:`${Date.now()}_${Math.random().toString(36).slice(2,6)}`,code:xo("STP"),titleZh:t.voucherTitleZh??t.labelZh,titleEn:t.voucherTitleEn??t.labelEn,descZh:t.voucherDescZh??"",descEn:t.voucherDescEn??"",badgeText:t.voucherBadge??"VOUCHER",accentColor:t.color,wonAt:n,redeemed:!1};return this.s.vouchers.unshift(i),this.pushFloat(this.t("获得阿笨门店礼券！","Store Voucher Won!"),"#d93b60"),this.save(),this.emit(),i}redeemStoreVoucher(t){const e=this.s.vouchers.find(i=>i.id===t);if(!e||e.redeemed)return;e.redeemed=!0;const n=new Date;e.redeemedAt=`${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}`,it.cash(),this.save(),this.emit()}spawnCustomer(){if(this.customers.some(g=>g.phase==="entering"||g.phase==="ordering"||g.phase==="paying"))return;const e=this.dayServed>0&&Math.random()<.36,n=["smk_girl","smk_boy","uncle","office_lady","college_guy","xmas_girl"],i=["rider_green","rider_pink"],r=!e&&this.s.regulars.length>0&&Math.random()<.45;let a,o,l,c=!1,h=1,u,f;if(r){const g=this.s.regulars[Math.floor(Math.random()*this.s.regulars.length)];a=g.archetype,o=g.nameZh,l=g.nameEn,c=!0,h=g.visits+1,u=g.id,f=this.s.unlockedRecipes.includes(g.favBurger)?g.favBurger:void 0}else{a=e?i[Math.floor(Math.random()*i.length)]:n[Math.floor(Math.random()*n.length)];const g=Lc[a],S=g[Math.floor(Math.random()*g.length)];o=S.zh,l=S.en}const d=f??this.s.unlockedRecipes[Math.floor(Math.random()*this.s.unlockedRecipes.length)]??"signaturePork",v=c&&Math.random()<.45,p=this.s.unlockedSides.length>0&&(this.dayServed===1||Math.random()<.56)?this.s.unlockedSides[Math.floor(Math.random()*this.s.unlockedSides.length)]:void 0,_=this.dayServed>=1&&Math.random()<.5?ji[Math.floor(Math.random()*ji.length)]:void 0,w=re(un[d].price+(v?2.5:0)+(p?xn[p].price:0)+(_?Ri[_].price:0)),A={code:`#A${this.orderSeq++}`,burger:d,extraCheese:v,side:p,drink:_,service:e?"delivery":"dinein",total:w},T=e?64:74;this.customers.push({id:this.nextCustomerId++,archetype:a,nameZh:o,nameEn:l,isRegular:c,visitCount:h,regularId:u,service:A.service,phase:"entering",order:A,patience:1,maxPatienceSec:T,x:0,z:-5.4,targetX:-3.05,targetZ:-1.1,rotY:0,eatTimer:0,seatIndex:-1,hasFood:!1,seasonedBonus:!1}),it.bell(),this.emit()}orderSupply(t){const e=Pl.find(n=>n.id===t);return e?this.s.money<e.cost?(it.alert(),this.showToast(this.t("经营资金不足","Low RM"),"warn"),!1):(this.s.money=re(this.s.money-e.cost),this.daySupplyCost=re(this.daySupplyCost+e.cost),it.cash(),this.onTriggerVan?.(),this.station==="overview"?(this.s.pendingCrates.push({id:t,qty:e.qty,nameZh:e.nameZh,nameEn:e.nameEn}),this.pushFloat(this.t("货箱已送达门口木托盘！","Crate delivered to pallet!"),"#c76c16")):(this.s.stock[t]=(this.s.stock[t]||0)+e.qty,this.pushFloat(`+${e.qty} ${this.zh()?e.nameZh:e.nameEn}`,"#c76c16")),this.save(),this.emit(),!0):!1}unpackPalletCrate(){if(this.s.pendingCrates.length===0)return;const t=this.s.pendingCrates.shift();this.s.stock[t.id]=(this.s.stock[t.id]||0)+t.qty,it.plop(),this.pushFloat(`+${t.qty} ${this.zh()?t.nameZh:t.nameEn}`,"#2c7a36"),this.save(),this.emit()}handleKitchenTap(t){if(!(this.assembly.packStage!=="open"&&t!=="pack")){if(t==="bun"){if(this.assembly.bunBottom)this.assembly.patties>0&&!this.assembly.bunTop?(this.assembly.bunTop=!0,this.assembly.bounceAnim=1,it.poke(),this.emit()):it.tick(1);else{if((this.s.stock.bun||0)<=0){it.alert(),this.showToast(this.t("面包用完啦，快打开手机进货","Out of Buns! Order in Phone"),"warn");return}this.s.stock.bun--,this.assembly.bunBottom=!0,this.assembly.bounceAnim=1,it.plop(),this.save(),this.emit()}return}if(t==="lettuce"){if(!this.assembly.bunBottom){this.showToast(this.t("请先放汉堡面包","Place Bun First"),"warn"),it.tick(0);return}if(this.assembly.lettuce||this.assembly.bunTop)return;if((this.s.stock.lettuce||0)<=0){it.alert(),this.showToast(this.t("生菜缺货，请手机补货","Out of Lettuce!"),"warn");return}this.s.stock.lettuce--,this.assembly.lettuce=!0,this.assembly.bounceAnim=1,it.plop(),this.save(),this.emit();return}if(t==="patty"){this.dropPatty();return}if(t==="spice"){if(this.patties.length===0){it.tick(0);return}let e=!1;for(const n of this.patties)n.seasoned||(n.seasoned=!0,e=!0);this.spiceShakeAnim=1,e?(it.sizzle(),this.pushFloat(this.t("秘制黑椒提香","Secret Spice!"),"#c77816")):it.tick(4),this.emit();return}if(t==="cheese"){if(!this.assembly.bunBottom||this.assembly.bunTop||this.assembly.cheeseCount>=2)return;if((this.s.stock.cheese||0)<=0){it.alert(),this.showToast(this.t("芝士片缺货","No Cheddar!"),"warn");return}this.s.stock.cheese--,this.assembly.cheeseCount++,this.assembly.bounceAnim=1,it.plop(),this.save(),this.emit();return}if(t==="pineapple"){if(!this.assembly.bunBottom||this.assembly.bunTop||this.assembly.pineapple)return;if((this.s.stock.pineapple||0)<=0){it.alert(),this.showToast(this.t("烤菠萝缺货","No Pineapple!"),"warn");return}this.s.stock.pineapple--,this.assembly.pineapple=!0,this.assembly.bounceAnim=1,it.plop(),this.save(),this.emit();return}if(t==="egg_carton"){if(this.assembly.grillEgg.cooking){it.tick(1);return}if((this.s.stock.egg||0)<=0){it.alert(),this.showToast(this.t("农场鲜鸡蛋缺货，请批发商补货","No Farm Eggs!"),"warn");return}this.s.stock.egg--,this.assembly.grillEgg={cooking:!0,progress:.02},it.sizzle(),this.save(),this.emit();return}if(t==="grill_egg"){if(!this.assembly.grillEgg.cooking)return;if(this.assembly.grillEgg.progress>1.38){this.assembly.grillEgg={cooking:!1,progress:0},it.alert(),this.showToast(this.t("煎蛋焦了已铲除","Burnt Egg Cleared"),"warn"),this.emit();return}if(this.assembly.grillEgg.progress<.72){it.tick(1);return}if(!this.assembly.bunBottom||this.assembly.bunTop||this.assembly.egg)return;this.assembly.egg=!0,this.assembly.grillEgg={cooking:!1,progress:0},this.assembly.bounceAnim=1,it.plop(),this.emit();return}if(t==="sauce_mayo"||t==="sauce_chilli"){if(!this.assembly.bunBottom||this.assembly.bunTop)return;const e=t==="sauce_mayo"?"houseMayo":"sweetChilli";this.assembly.sauce=e,this.assembly.sauceAnim=1,this.assembly.bounceAnim=.8,it.squirt(),this.emit();return}if(t==="fryer"){this.interactFryer(!1);return}if(t==="mentaiko"){this.interactFryer(!0);return}if(t==="drink_green"){this.interactDrinkDispenser("thaiGreenTea");return}if(t==="drink_lemon"){this.interactDrinkDispenser("icedLemonTea");return}t==="pack"&&this.advancePackagingOrServe()}}dropPatty(){if((this.s.stock.porkPatty||0)<=0)return it.alert(),this.showToast(this.t("缺纯猪里脊肉饼，请手机进货","Out of Pork Patties!"),"warn"),!1;const t=new Set(this.patties.map(n=>n.slot)),e=[0,1,2].find(n=>!t.has(n));return e===void 0?!1:(this.s.stock.porkPatty--,this.patties.push({id:this.nextPattyId++,slot:e,sideA:0,sideB:0,seasoned:!1,flipped:!1,flipAnim:0,dropAnim:.01}),it.sizzle(),this.save(),this.emit(),!0)}interactPatty(t){const e=this.patties.findIndex(i=>i.id===t);if(e<0)return;const n=this.patties[e];if(!(n.dropAnim<.9)){if(n.sideA>1.28||n.sideB>1.28){this.patties.splice(e,1),it.alert(),this.showToast(this.t("肉饼煎焦已丢弃","Burnt Patty Cleared"),"warn"),this.emit();return}if(!n.flipped){if(n.sideA<.55){it.tick(1);return}n.flipped=!0,n.flipAnim=.01,it.flip(),this.emit();return}if(n.sideB>=.68){if(!this.assembly.bunBottom){if((this.s.stock.bun||0)<=0){it.alert(),this.showToast(this.t("请先补货汉堡面包","No Buns!"),"warn");return}this.s.stock.bun--,this.assembly.bunBottom=!0}if(this.assembly.bunTop||this.assembly.patties>=2)return;this.assembly.patties++,n.seasoned&&this.assembly.seasonedPatties++,this.assembly.bounceAnim=1,this.patties.splice(e,1),it.plop(),this.save(),this.emit()}else it.tick(1)}}interactFryer(t){const n=this.getCounterCustomer()?.order.side??this.s.unlockedSides[0]??"mentaikoFries";if(this.assembly.fryerStage==="idle"&&!t){const i=xn[n];if((this.s.stock[i.ingredient]||0)<=0){it.alert(),this.showToast(this.t("炸物原料不足，请进货","Out of Fries Stock!"),"warn");return}this.s.stock[i.ingredient]--,this.assembly.fryerTarget=n,this.assembly.fryerStage="frying",this.assembly.fryerProgress=.02,it.sizzle(),this.save(),this.emit();return}this.assembly.fryerStage==="fried_plain"?(this.assembly.fryerStage="ready",this.assembly.sideReady=this.assembly.fryerTarget??n,this.assembly.bounceAnim=.9,it.squirt(),this.emit()):it.tick(2)}interactDrinkDispenser(t){if(this.assembly.drinkStage!=="pouring"){if((this.s.stock.teaCup||0)<=0){it.alert(),this.showToast(this.t("冰茶杯缺货，请进货","Out of Tea Cups!"),"warn");return}this.s.stock.teaCup--,this.assembly.drinkTarget=t,this.assembly.drinkReady=void 0,this.assembly.drinkStage="pouring",this.assembly.drinkProgress=.02,it.pour(),this.save(),this.emit()}}clearAssembly(){this.assembly=fi(),it.tick(0),this.emit()}isFoodCraftedForCustomer(t){const e=un[t.order.burger],n=e.needsCheese?t.order.extraCheese?2:1:0;return!(!this.assembly.bunBottom||!this.assembly.bunTop||!this.assembly.lettuce||this.assembly.patties<e.patties||this.assembly.cheeseCount<n||e.needsPineapple&&!this.assembly.pineapple||e.needsEgg&&!this.assembly.egg||this.assembly.sauce!==e.sauce||t.order.side&&this.assembly.sideReady!==t.order.side||t.order.drink&&this.assembly.drinkReady!==t.order.drink)}isOrderReadyToHandOver(t){return this.isFoodCraftedForCustomer(t)?t.service==="delivery"?this.assembly.packStage==="sealed_delivery":!0:!1}advancePackagingOrServe(){const t=this.getCounterCustomer();if(t){if(!this.isFoodCraftedForCustomer(t)){it.alert(),this.showToast(this.t("请按顶部订单条补齐汉堡/酱料/配餐","Complete all order items first!"),"warn");return}if(t.service==="dinein"){this.assembly.packStage="on_tray",it.plop(),this.serveBuiltOrder();return}if(this.assembly.packStage==="open"){this.assembly.packStage="wrapped_box",this.assembly.bounceAnim=1,it.flip(),this.emit();return}if(this.assembly.packStage==="wrapped_box"){this.assembly.packStage="in_bag",this.assembly.bounceAnim=1,it.shutter(),this.emit();return}this.assembly.packStage==="in_bag"&&(this.assembly.packStage="sealed_delivery",this.assembly.bounceAnim=1,it.poke(),this.advanceQuest("delivery_sealed",1),this.serveBuiltOrder())}}getNextHighlightKey(){const t=this.getCounterCustomer();if(!t||this.station!=="kitchen")return null;const e=un[t.order.burger],n=e.needsCheese?t.order.extraCheese?2:1:0;return this.assembly.bunBottom?this.assembly.lettuce?this.assembly.patties<e.patties&&this.patties.length===0?"tray_patty":this.patties.some(i=>!i.seasoned&&i.dropAnim>=.9)?"tray_spice":t.order.side&&this.assembly.fryerStage==="idle"?"tray_fryer":this.assembly.fryerStage==="fried_plain"?"tray_mentaiko":t.order.drink&&this.assembly.drinkStage==="idle"?t.order.drink==="thaiGreenTea"?"tray_drink_green":"tray_drink_lemon":e.needsEgg&&!this.assembly.egg&&!this.assembly.grillEgg.cooking?"tray_egg_carton":e.needsEgg&&!this.assembly.egg&&this.assembly.grillEgg.cooking&&this.assembly.grillEgg.progress>=.72?"tray_grill_egg":this.assembly.patties<e.patties?null:this.assembly.cheeseCount<n?"tray_cheese":e.needsPineapple&&!this.assembly.pineapple?"tray_pineapple":e.needsEgg&&!this.assembly.egg?null:this.assembly.sauce!==e.sauce?e.sauce==="houseMayo"?"tray_sauce_mayo":"tray_sauce_chilli":this.assembly.bunTop?t.order.side&&!this.assembly.sideReady||t.order.drink&&!this.assembly.drinkReady?null:"tray_pack":"tray_bun":"tray_lettuce":"tray_bun"}serveBuiltOrder(){const t=this.getCounterCustomer();if(!t||!this.isFoodCraftedForCustomer(t)){it.alert();return}if(t.service==="delivery"&&this.assembly.packStage!=="sealed_delivery"){this.advancePackagingOrServe();return}t.seasonedBonus=this.assembly.seasonedPatties>0,t.phase="paying";const e=Math.random(),n=this.s.day===1&&this.dayServed===0?"cash":t.service==="delivery"?"qr":e<.45?"cash":e<.8?"qr":"card";let i,r,a;if(n==="cash"){const o=Nc(t.order.total);i=o.tendered,r=o.bills}else if(n==="qr"){const o=!t.isRegular&&this.dayServed>=1&&Math.random()<.34;let l="none",c=t.order.total,h="✓ 已到账 · Successful",u="✓ Successful Transfer",f=`今天 ${this.timeLabel()}`,d=`Today ${this.timeLabel()}`;if(o){const v=Math.random();v<.45?(l="underpaid",c=re(Math.max(1.9,Number((t.order.total/10).toFixed(2))))):v<.78?(l="pending",h="! 处理中 · Pending (未扣款)",u="! Pending (Unpaid)"):(l="old_date",f="2025-11-14 · 历史旧截图",d="14 Nov 2025 · Old Screenshot")}a={flaw:l,shownAmount:c,statusTextZh:h,statusTextEn:u,timeTextZh:f,timeTextEn:d,refCode:xo("DNW"),retried:!1}}t.payment={method:n,total:t.order.total,cashTendered:i,cashBills:r,cashTaken:!1,changeGiven:0,givenDenoms:[],keypadInput:"",qrReceipt:a},this.station="cashier",it.bell(),this.emit()}takeCustomerCashBill(){const t=this.getCounterCustomer();!t?.payment||t.payment.method!=="cash"||t.payment.cashTaken||(t.payment.cashTaken=!0,this.station="drawer",it.shutter(),this.emit())}addDrawerDenom(t){const e=this.getCounterCustomer();!e?.payment||e.payment.method!=="cash"||!e.payment.cashTaken||(e.payment.changeGiven=re(e.payment.changeGiven+t),e.payment.givenDenoms.push(t),e.payment.feedback=void 0,this.drawerHintDenom=null,it.tick(3),this.emit())}requestDrawerHint(){const t=this.getCounterCustomer();if(!t?.payment||t.payment.method!=="cash")return;const e=re((t.payment.cashTendered??t.payment.total)-t.payment.total),n=re(e-t.payment.changeGiven);if(n<-.01){this.drawerHintDenom="undo",it.tick(1),this.emit();return}const i=[50,20,10,5,1,.5,.2,.1];this.drawerHintDenom=i.find(r=>r<=n+.001)??null,it.tick(5),this.emit()}undoLastDrawerDenom(){const t=this.getCounterCustomer();if(!t?.payment||t.payment.method!=="cash"||t.payment.givenDenoms.length===0)return;const e=t.payment.givenDenoms.pop();t.payment.changeGiven=Math.max(0,re(t.payment.changeGiven-e)),t.payment.feedback=void 0,this.drawerHintDenom=null,it.tick(1),this.emit()}clearDrawerChange(){const t=this.getCounterCustomer();!t?.payment||t.payment.method!=="cash"||(t.payment.changeGiven=0,t.payment.givenDenoms=[],t.payment.feedback=void 0,it.tick(0),this.emit())}confirmCashCheckout(){const t=this.getCounterCustomer();if(!t?.payment||t.payment.method!=="cash")return;const e=t.payment,n=re((e.cashTendered??e.total)-e.total),i=re(e.changeGiven-n);if(i<-.01){it.alert(),this.dayErrors++,e.feedback={text:this.t(`少找了 ${ce(Math.abs(i))}`,`Short ${ce(Math.abs(i))}`),kind:"warn"},this.emit();return}if(i>.01){it.alert(),this.dayErrors++,this.completeOrder(t,Math.max(0,re(e.total-i)),`-${ce(i)}`,!0);return}this.completeOrder(t,e.total,void 0,!1)}verifyQrPayment(t){const e=this.getCounterCustomer();if(!e?.payment||e.payment.method!=="qr"||!e.payment.qrReceipt)return;const n=e.payment.qrReceipt;if(t){if(n.flaw==="none")it.scan(),this.completeOrder(e,e.payment.total,void 0,!1);else{it.alert(),this.dayErrors++;const i=n.flaw==="underpaid"?n.shownAmount:0,r=re(e.payment.total-i);this.showToast(this.t(`未核验截图被逃单！损失 ${ce(r)}`,`Missed fake QR! Lost ${ce(r)}`),"warn"),this.completeOrder(e,i,`逃单 -${ce(r)}`,!0)}return}n.flaw!=="none"?(it.catchWin(),n.flaw="none",n.shownAmount=e.payment.total,n.statusTextZh="✓ 重新付款已到账",n.statusTextEn="✓ Re-paid & Verified",n.timeTextZh=`今天 ${this.timeLabel()}`,n.timeTextEn=`Today ${this.timeLabel()}`,n.retried=!0,this.s.money=re(this.s.money+3),this.pushFloat(this.t("识破逃单 +RM 3.00","Caught Scam +RM 3"),"#2c7a36"),e.payment.feedback={text:this.t("已让顾客重新全额转账，请确认收款","Customer re-paid full amount!"),kind:"ok"},this.emit()):(it.alert(),e.patience=Math.max(.15,e.patience-.18),e.payment.feedback={text:this.t("这笔转账已经到账无误哦！","This transfer is already valid!"),kind:"warn"},this.emit())}pressKeypad(t){const e=this.getCounterCustomer();if(!e?.payment||e.payment.method!=="card")return;const n=e.payment;if(n.feedback=void 0,t==="C")n.keypadInput="",it.tick(0);else if(t==="BS")n.keypadInput=n.keypadInput.slice(0,-1),it.tick(1);else if(t===".")n.keypadInput.includes(".")||(n.keypadInput=n.keypadInput===""?"0.":n.keypadInput+".",it.tick(2));else if(/^[0-9]$/.test(t)&&n.keypadInput.length<6){const i=n.keypadInput.split(".");(!i[1]||i[1].length<2)&&(n.keypadInput+=t,it.tick(3))}this.emit()}confirmKeypadCheckout(){const t=this.getCounterCustomer();if(!t?.payment||t.payment.method!=="card")return;const e=t.payment,n=Number(e.keypadInput);if(!Number.isFinite(n)||n<=0){it.alert();return}const i=re(n-e.total);if(i>.01){it.alert(),this.dayErrors++,e.feedback={text:this.t(`多输了 ${ce(i)}`,`Overcharged ${ce(i)}`),kind:"warn"},this.emit();return}if(i<-.01){it.alert(),this.dayErrors++,this.completeOrder(t,n,`-${ce(Math.abs(i))}`,!0);return}this.completeOrder(t,e.total,void 0,!1)}recordCustomerReview(t,e,n){const i=un[t.order.burger];let r="",a="";e===5?t.service==="delivery"?(r="防油盒加牛皮袋封口贴超严实，送到手上猪堡还是滚烫多汁的！",a="Tamper-sealed kraft bag kept the pork burger piping hot & juicy!"):t.isRegular?(r=`第 ${t.visitCount} 次来阿笨吃${i.nameZh}了，黑椒肉汁配秘制酱永远吃不腻！`,a=`Visit #${t.visitCount}! Juicy seasoned pork patty & house sauce never miss!`):(r=`${i.nameZh}现煎猪肉饼太香了，出餐又快，已收藏下次再来！`,a=`Freshly seared ${i.nameEn} was super juicy and fast—definitely coming back!`):e===4?(r=`${i.nameZh}味道很正宗，就是高峰期稍微等了一下下。`,a=`Great ${i.nameEn} flavor, just a slight wait during rush hour.`):(r=n?"猪堡好吃但结账收银有点小失误，希望店长留意核对哦。":"等餐等得有点久，希望出餐速度再快一点！",a=n?"Tasty burger, though checkout had a small mix-up.":"Waited quite long for the food, hope service gets faster!");const o={id:Date.now()+Math.floor(Math.random()*999),day:this.s.day,authorZh:t.nameZh,authorEn:t.nameEn,archetype:t.archetype,isRegular:t.isRegular,visitCount:t.visitCount,stars:e,textZh:r,textEn:a,orderTagZh:i.nameZh+(t.order.side?` + ${xn[t.order.side].nameZh}`:""),orderTagEn:i.nameEn+(t.order.side?` + ${xn[t.order.side].nameEn}`:"")};this.s.reviews.unshift(o),this.s.reviews.length>24&&(this.s.reviews.length=24),this.dayStarSum+=e,this.dayStarCount+=1,this.s.rating=Number(Math.min(5,Math.max(3.5,this.s.rating*.86+e*.14)).toFixed(1))}completeOrder(t,e,n,i=!1){let r=0;i||(t.patience>=.6&&(r+=1.5),t.seasonedBonus&&(r+=1),t.isRegular&&(r+=2),this.s.tipBoostDays>0&&(r*=2),r=re(r));const a=re(e+r);this.s.money=re(this.s.money+a),this.s.totalServed++,this.dayServed++,t.service==="dinein"?this.dayDineIn++:this.dayDelivery++,this.dayRev=re(this.dayRev+a);const o=i?3:t.patience>=.42?5:4;if(t.headBubble={stars:o,ttl:3.6},this.s.soldCounts[t.order.burger]=(this.s.soldCounts[t.order.burger]||0)+1,t.order.side&&(this.s.soldCounts[t.order.side]=(this.s.soldCounts[t.order.side]||0)+1),t.order.drink&&(this.s.soldCounts[t.order.drink]=(this.s.soldCounts[t.order.drink]||0)+1),this.recordCustomerReview(t,o,i),this.advanceQuest("serve_total",1),t.order.side&&this.advanceQuest("fry_sides",1),o===5&&this.advanceQuest("five_star",1),t.isRegular&&!i&&this.advanceQuest("regular_served",1),t.service==="dinein"&&!i&&o>=4){if(t.isRegular&&t.regularId){const l=this.s.regulars.find(c=>c.id===t.regularId);l&&(l.visits+=1,l.totalSpent=re(l.totalSpent+a))}else if(this.s.regulars.length<12){const l=this.s.regulars.find(c=>c.nameZh===t.nameZh);l?(l.visits+=1,l.totalSpent=re(l.totalSpent+a)):(this.s.regulars.push({id:`reg_${Date.now()}_${t.id}`,archetype:t.archetype,nameZh:t.nameZh,nameEn:t.nameEn,visits:1,favBurger:t.order.burger,totalSpent:a}),this.dayNewRegulars++)}}if(this.assembly=fi(),t.hasFood=!0,t.payment=void 0,n)this.pushFloat(n,"#d43b4a");else{it.cash();const l=r>0?` (+小费 ${ce(r)})`:"";this.pushFloat(`+${ce(a)}${this.zh()?l:""}`,"#2c7a36")}if(t.service==="dinein"){const l=new Set(this.customers.map(h=>h.seatIndex)),c=[0,1,2].find(h=>!l.has(h)&&!this.s.dirtyTables[h]?.dirty);if(c!==void 0){const h=Ci[c];t.seatIndex=c,t.phase="dining",t.targetX=h.seatX,t.targetZ=h.seatZ,t.eatTimer=8.5}else this.s.dirtyTables.some(u=>u.dirty)&&this.showToast(this.t("堂食桌还没打扫干净，客人只能带走了！快擦桌子","Tables dirty! Wipe tables for dine-in"),"warn"),t.phase="leaving",t.targetX=.2,t.targetZ=-5.6}else t.phase="leaving",t.targetX=.2,t.targetZ=-5.6;this.station="overview",this.save(),this.emit()}unlockRecipe(t){const e=un[t];this.s.unlockedRecipes.includes(t)||this.s.money<e.unlockCost||(this.s.money=re(this.s.money-e.unlockCost),this.s.unlockedRecipes.push(t),it.unlock(),this.save(),this.emit())}unlockSide(t){const e=xn[t];this.s.unlockedSides.includes(t)||this.s.money<e.unlockCost||(this.s.money=re(this.s.money-e.unlockCost),this.s.unlockedSides.push(t),it.unlock(),this.save(),this.emit())}finishDay(){this.shopState="summary",this.station="overview",this.s.tipBoostDays>0&&this.s.tipBoostDays--;const t=this.dayStarCount>0?Number((this.dayStarSum/this.dayStarCount).toFixed(1)):5;this.summary={day:this.s.day,served:this.dayServed,dineIn:this.dayDineIn,delivery:this.dayDelivery,revenue:this.dayRev,supplyCost:this.daySupplyCost,errors:this.dayErrors,avgStars:t,newRegulars:this.dayNewRegulars,net:re(this.dayRev-this.daySupplyCost)},this.dayServed>=2&&t>=4.5&&(this.s.spinTokens+=1),it.cash(),this.save(),this.emit()}nextDay(){this.s.day++,this.summary=null,this.shopState="prep",this.screen="exterior",this.station="exterior",this.save(),this.emit()}step(t){if(this.screen==="splash"){this.splashAge+=t,this.splashAge>=1.15&&(this.screen="loading",this.splashAge=0,this.emit());return}if(this.screen==="loading"){this.loadingPct=Math.min(100,this.loadingPct+t*85),this.loadingPct>=100&&(this.screen="exterior",this.station="exterior",this.emit());return}this.petCooldown>0&&(this.petCooldown=Math.max(0,this.petCooldown-t)),this.spiceShakeAnim>0&&(this.spiceShakeAnim=Math.max(0,this.spiceShakeAnim-t*3.2)),this.assembly.bounceAnim>0&&(this.assembly.bounceAnim=Math.max(0,this.assembly.bounceAnim-t*4.5)),this.assembly.sauceAnim>0&&(this.assembly.sauceAnim=Math.max(0,this.assembly.sauceAnim-t*3)),this.toast&&(this.toast.ttl-=t,this.toast.ttl<=0&&(this.toast=null,this.emit()));for(let r=this.floats.length-1;r>=0;r--)this.floats[r].age+=t,this.floats[r].age>1.55&&this.floats.splice(r,1);let e=!1;for(const r of this.patties){if(r.dropAnim<1){r.dropAnim=Math.min(1,r.dropAnim+t*4);continue}r.flipAnim>0&&r.flipAnim<1&&(r.flipAnim=Math.min(1,r.flipAnim+t*4.5),r.flipAnim>=1&&(r.flipAnim=0));const a=r.sideA,o=r.sideB;r.flipped?r.sideB=Math.min(1.42,r.sideB+t*.32):r.sideA=Math.min(1.42,r.sideA+t*.32),(a<.72&&r.sideA>=.72||o<.68&&r.sideB>=.68)&&(it.tick(6),e=!0),(a<1.28&&r.sideA>=1.28||o<1.28&&r.sideB>=1.28)&&(it.alert(),e=!0)}if(this.assembly.grillEgg.cooking){const r=this.assembly.grillEgg.progress;this.assembly.grillEgg.progress=Math.min(1.5,r+t*.36),r<.72&&this.assembly.grillEgg.progress>=.72&&(it.tick(6),e=!0),r<1.38&&this.assembly.grillEgg.progress>=1.38&&(it.alert(),e=!0)}if(this.assembly.fryerStage==="frying"&&(this.assembly.fryerProgress=Math.min(1,this.assembly.fryerProgress+t*.52),this.assembly.fryerProgress>=1&&(this.assembly.fryerStage="fried_plain",it.bell(),e=!0)),this.assembly.drinkStage==="pouring"&&(this.assembly.drinkProgress=Math.min(1,this.assembly.drinkProgress+t*.68),this.assembly.drinkProgress>=1&&(this.assembly.drinkStage="ready",this.assembly.drinkReady=this.assembly.drinkTarget??"thaiGreenTea",it.tick(7),e=!0)),e&&this.emit(),this.shopState!=="open")return;this.dayTime+=t,this.dayTime<this.dayDuration&&(this.spawnTimer-=t,this.spawnTimer<=0&&(this.spawnCustomer(),this.spawnTimer=2.6));let n=!1;for(const r of this.customers){if(r.headBubble&&(r.headBubble.ttl-=t,r.headBubble.ttl<=0&&(r.headBubble=void 0)),r.phase==="ordering"&&(r.patience=Math.max(0,r.patience-t/r.maxPatienceSec),r.patience<=0)){r.phase="angry_leaving",r.headBubble={stars:1,ttl:3.6},r.targetX=0,r.targetZ=-5.8,this.dayErrors++,this.assembly=fi(),(this.station==="kitchen"||this.station==="cashier")&&(this.station="overview"),it.alert(),this.showToast(this.t(`${r.nameZh} 等太久生气离开，留下 1★ 差评！`,`${r.nameEn} left angry (1★)!`),"warn"),this.s.reviews.unshift({id:Date.now()+r.id,day:this.s.day,authorZh:r.nameZh,authorEn:r.nameEn,archetype:r.archetype,isRegular:r.isRegular,visitCount:r.visitCount,stars:1,textZh:"站在柜台等了半天都没出餐，饿扁了直接走人！",textEn:"Waited forever at the counter with no burger in sight. Walked out hungry!",orderTagZh:un[r.order.burger].nameZh,orderTagEn:un[r.order.burger].nameEn}),this.dayStarSum+=1,this.dayStarCount+=1,this.s.rating=Number(Math.max(3.5,this.s.rating-.2).toFixed(1)),this.save(),n=!0;continue}const a=r.targetX-r.x,o=r.targetZ-r.z,l=Math.hypot(a,o),c=r.phase==="angry_leaving"?3.5:2.75;if(l>.08){const h=Math.min(l,c*t);r.x+=a/l*h,r.z+=o/l*h,r.rotY=Math.atan2(a,o)}else if(r.phase==="entering")r.phase="ordering",r.rotY=-Math.PI/2,n=!0;else if(r.phase==="dining"&&(r.eatTimer-=t,r.eatTimer<=0)){const h=r.seatIndex;h>=0&&this.s.dirtyTables[h]&&(this.s.dirtyTables[h]={dirty:!0,tipAmount:Math.random()<.75?2:1.5},Math.random()<.45&&this.s.floorTrashCount<3&&this.s.floorTrashCount++,this.save()),r.phase="leaving",r.seatIndex=-1,r.hasFood=!1,r.targetX=0,r.targetZ=-5.6,n=!0}}const i=this.customers.length;if(this.customers=this.customers.filter(r=>!((r.phase==="leaving"||r.phase==="angry_leaving")&&r.z<-5.3)),this.customers.length!==i&&(n=!0),this.dayTime>=this.dayDuration&&this.customers.length===0){this.finishDay();return}n&&this.emit()}}const Ua="187",Fc=0,yo=1,kc=2,Gs=1,Dl=2,Ji=3,Un=0,Qe=1,We=2,Pi=0,ts=1,Mo=2,So=3,bo=4,Oc=5,Ai=100,Bc=101,zc=102,Gc=103,Hc=104,Vc=200,Wc=201,$c=202,Xc=203,Il=204,Nl=205,qc=206,Zc=207,Yc=208,Kc=209,Jc=210,Qc=211,jc=212,th=213,eh=214,$r=0,Xr=1,qr=2,is=3,Zr=4,Yr=5,Kr=6,Jr=7,Ul=0,nh=1,ih=2,In=0,Fl=1,kl=2,Ol=3,Fa=4,Bl=5,zl=6,Gl=7,Hl=300,Ii=301,ss=302,cr=303,hr=304,Ni=1e3,Dn=1001,Qr=1002,ke=1003,sh=1004,ms=1005,Je=1006,dr=1007,Zn=1008,sn=1009,Vl=1010,Wl=1011,rs=1012,ka=1013,bn=1014,yn=1015,wn=1016,Oa=1017,Ba=1018,Ui=1020,$l=35902,Xl=35899,ql=1021,Zl=1022,Mn=1023,Jn=1026,Yn=1027,Yl=1028,za=1029,hi=1030,Ga=1031,Ha=1033,Hs=33776,Vs=33777,Ws=33778,$s=33779,jr=35840,ta=35841,ea=35842,na=35843,ia=36196,sa=37492,ra=37496,aa=37488,oa=37489,Zs=37490,la=37491,ca=37808,ha=37809,da=37810,ua=37811,fa=37812,pa=37813,ma=37814,ga=37815,va=37816,_a=37817,xa=37818,ya=37819,Ma=37820,Sa=37821,ba=36492,wa=36494,Ea=36495,Ta=36283,Aa=36284,Ys=36285,Ra=36286,rh=3200,Ca=0,ah=1,qn="",fe="srgb",Ks="srgb-linear",Js="linear",de="srgb",ur=7680,oh=519,lh=512,ch=513,hh=514,Kl=515,dh=516,uh=517,Jl=518,Ql=519,fh=35044,wo="300 es",pn=2e3,as=2001;function ph(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function os(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function mh(){const s=os("canvas");return s.style.display="block",s}const Eo={};function To(...s){const t="THREE."+s.shift();console.log(t,...s)}function jl(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ft(...s){s=jl(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ae(...s){s=jl(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Li(...s){const t=s.join(" ");t in Eo||(Eo[t]=!0,Ft(...s))}function gh(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const vh={[$r]:$r,[qr]:Kr,[Zr]:Zr,[is]:Yr,[Xr]:Xr,[Kr]:qr,[Jr]:Jr,[Yr]:is};class ui{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fr=Math.PI/180,Pa=180/Math.PI;function cs(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[s&255]+He[s>>8&255]+He[s>>16&255]+He[s>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function qt(s,t,e){return Math.max(t,Math.min(e,s))}function _h(s,t){return(s%t+t)%t}function pr(s,t,e){return(1-e)*s+e*t}function xh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Va(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yh(s,t){if(t.constructor===Float32Array)return s;const e=Va(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Mh(s,t){if(t.constructor===Float32Array)return s;const e=Va(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const io=class io{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};io.prototype.isVector2=!0;let Pt=io;class Oi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],v=r[a+2],y=r[a+3];if(u!==y||l!==f||c!==d||h!==v){let p=l*f+c*d+h*v+u*y;p<0&&(f=-f,d=-d,v=-v,y=-y,p=-p);let m=1-o;if(p<.9995){const _=Math.acos(p),w=Math.sin(_);m=Math.sin(m*_)/w,o=Math.sin(o*_)/w,l=l*m+f*o,c=c*m+d*o,h=h*m+v*o,u=u*m+y*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+v*o,u=u*m+y*o;const _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],v=r[a+3];return t[e]=o*v+h*u+l*d-c*f,t[e+1]=l*v+h*f+c*u-o*d,t[e+2]=c*v+h*d+o*f-l*u,t[e+3]=h*v-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),v=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"YXZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"ZXY":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"ZYX":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"YZX":this._x=f*h*u+c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u-f*d*v;break;case"XZY":this._x=f*h*u-c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u+f*d*v;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const so=class so{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ao.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ao.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mr.copy(this).projectOnVector(t),this.sub(mr)}reflect(t){return this.sub(mr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};so.prototype.isVector3=!0;let L=so;const mr=new L,Ao=new Oi,ro=class ro{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],v=n[8],y=i[0],p=i[3],m=i[6],_=i[1],w=i[4],b=i[7],A=i[2],T=i[5],g=i[8];return r[0]=a*y+o*_+l*A,r[3]=a*p+o*w+l*T,r[6]=a*m+o*b+l*g,r[1]=c*y+h*_+u*A,r[4]=c*p+h*w+u*T,r[7]=c*m+h*b+u*g,r[2]=f*y+d*_+v*A,r[5]=f*p+d*w+v*T,r[8]=f*m+d*b+v*g,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,v=e*u+n*f+i*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/v;return t[0]=u*y,t[1]=(i*c-h*n)*y,t[2]=(o*n-i*a)*y,t[3]=f*y,t[4]=(h*e-i*l)*y,t[5]=(i*r-o*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gr.makeScale(t,e)),this}rotate(t){return Li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gr.makeRotation(-t)),this}translate(t,e){return Li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ro.prototype.isMatrix3=!0;let Bt=ro;const gr=new Bt,Ro=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Co=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sh(){const s={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===de&&(i.r=Nn(i.r),i.g=Nn(i.g),i.b=Nn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(i.r=Di(i.r),i.g=Di(i.g),i.b=Di(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qn?Js:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ks]:{primaries:t,whitePoint:n,transfer:Js,toXYZ:Ro,fromXYZ:Co,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fe},outputColorSpaceConfig:{drawingBufferColorSpace:fe}},[fe]:{primaries:t,whitePoint:n,transfer:de,toXYZ:Ro,fromXYZ:Co,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fe}}}),s}const jt=Sh();function Nn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Di(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let pi;class bh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{pi===void 0&&(pi=os("canvas")),pi.width=t.width,pi.height=t.height;const i=pi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=pi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=os("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Nn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Nn(e[n]/255)*255):e[n]=Nn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wh=0;class Wa{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(vr(i[a].image)):r.push(vr(i[a]))}else r=vr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function vr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?bh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}let Eh=0;const _r=new L;class Oe extends ui{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,n=Dn,i=Dn,r=Je,a=Zn,o=Mn,l=sn,c=Oe.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=cs(),this.name="",this.source=new Wa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_r).x}get height(){return this.source.getSize(_r).y}get depth(){return this.source.getSize(_r).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ni:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case Qr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ni:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case Qr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=Hl;Oe.DEFAULT_ANISOTROPY=1;const ao=class ao{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],v=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(v+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,b=(d+1)/2,A=(m+1)/2,T=(h+f)/4,g=(u+y)/4,S=(v+p)/4;return w>b&&w>A?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=T/n,r=g/n):b>A?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=T/i,r=S/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=g/r,i=S/r),this.set(n,i,r,e),this}let _=Math.sqrt((p-v)*(p-v)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-v)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ao.prototype.isVector4=!0;let Me=ao;class Th extends ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Oe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Wa(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sn extends Th{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class tc extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ah extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const tr=class tr{constructor(t,e,n,i,r,a,o,l,c,h,u,f,d,v,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,d,v,y,p)}set(t,e,n,i,r,a,o,l,c,h,u,f,d,v,y,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=v,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/mi.setFromMatrixColumn(t,0).length(),r=1/mi.setFromMatrixColumn(t,1).length(),a=1/mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,v=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+v*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=v+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,v=c*h,y=c*u;e[0]=f+y*o,e[4]=v*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-v,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,v=c*h,y=c*u;e[0]=f-y*o,e[4]=-a*u,e[8]=v+d*o,e[1]=d+v*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,v=o*h,y=o*u;e[0]=l*h,e[4]=v*c-d,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=d*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,v=o*l,y=o*c;e[0]=l*h,e[4]=y-f*u,e[8]=v*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+v,e[10]=f-y*u}else if(t.order==="XZY"){const f=a*l,d=a*c,v=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=a*h,e[9]=d*u-v,e[2]=v*u-d,e[6]=o*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rh,t,Ch)}lookAt(t,e,n){const i=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),Bn.crossVectors(n,en),Bn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Bn.crossVectors(n,en)),Bn.normalize(),gs.crossVectors(en,Bn),i[0]=Bn.x,i[4]=gs.x,i[8]=en.x,i[1]=Bn.y,i[5]=gs.y,i[9]=en.y,i[2]=Bn.z,i[6]=gs.z,i[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],v=n[2],y=n[6],p=n[10],m=n[14],_=n[3],w=n[7],b=n[11],A=n[15],T=i[0],g=i[4],S=i[8],D=i[12],E=i[1],P=i[5],U=i[9],H=i[13],N=i[2],z=i[6],O=i[10],B=i[14],q=i[3],G=i[7],K=i[11],tt=i[15];return r[0]=a*T+o*E+l*N+c*q,r[4]=a*g+o*P+l*z+c*G,r[8]=a*S+o*U+l*O+c*K,r[12]=a*D+o*H+l*B+c*tt,r[1]=h*T+u*E+f*N+d*q,r[5]=h*g+u*P+f*z+d*G,r[9]=h*S+u*U+f*O+d*K,r[13]=h*D+u*H+f*B+d*tt,r[2]=v*T+y*E+p*N+m*q,r[6]=v*g+y*P+p*z+m*G,r[10]=v*S+y*U+p*O+m*K,r[14]=v*D+y*H+p*B+m*tt,r[3]=_*T+w*E+b*N+A*q,r[7]=_*g+w*P+b*z+A*G,r[11]=_*S+w*U+b*O+A*K,r[15]=_*D+w*H+b*B+A*tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],v=t[3],y=t[7],p=t[11],m=t[15],_=l*d-c*f,w=o*d-c*u,b=o*f-l*u,A=a*d-c*h,T=a*f-l*h,g=a*u-o*h;return e*(y*_-p*w+m*b)-n*(v*_-p*A+m*T)+i*(v*w-y*A+m*g)-r*(v*b-y*T+p*g)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],v=t[12],y=t[13],p=t[14],m=t[15],_=e*o-n*a,w=e*l-i*a,b=e*c-r*a,A=n*l-i*o,T=n*c-r*o,g=i*c-r*l,S=h*y-u*v,D=h*p-f*v,E=h*m-d*v,P=u*p-f*y,U=u*m-d*y,H=f*m-d*p,N=_*H-w*U+b*P+A*E-T*D+g*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/N;return t[0]=(o*H-l*U+c*P)*z,t[1]=(i*U-n*H-r*P)*z,t[2]=(y*g-p*T+m*A)*z,t[3]=(f*T-u*g-d*A)*z,t[4]=(l*E-a*H-c*D)*z,t[5]=(e*H-i*E+r*D)*z,t[6]=(p*b-v*g-m*w)*z,t[7]=(h*g-f*b+d*w)*z,t[8]=(a*U-o*E+c*S)*z,t[9]=(n*E-e*U-r*S)*z,t[10]=(v*T-y*b+m*_)*z,t[11]=(u*b-h*T-d*_)*z,t[12]=(o*D-a*P-l*S)*z,t[13]=(e*P-n*D+i*S)*z,t[14]=(y*w-v*A-p*_)*z,t[15]=(h*A-u*w+f*_)*z,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,v=r*u,y=a*h,p=a*u,m=o*u,_=l*c,w=l*h,b=l*u,A=n.x,T=n.y,g=n.z;return i[0]=(1-(y+m))*A,i[1]=(d+b)*A,i[2]=(v-w)*A,i[3]=0,i[4]=(d-b)*T,i[5]=(1-(f+m))*T,i[6]=(p+_)*T,i[7]=0,i[8]=(v+w)*g,i[9]=(p-_)*g,i[10]=(1-(f+y))*g,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=mi.set(i[0],i[1],i[2]).length();const o=mi.set(i[4],i[5],i[6]).length(),l=mi.set(i[8],i[9],i[10]).length();r<0&&(a=-a),cn.copy(this);const c=1/a,h=1/o,u=1/l;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,e.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=pn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let v,y;if(l)v=r/(a-r),y=a*r/(a-r);else if(o===pn)v=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===as)v=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=pn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let v,y;if(l)v=1/(a-r),y=a/(a-r);else if(o===pn)v=-2/(a-r),y=-(a+r)/(a-r);else if(o===as)v=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};tr.prototype.isMatrix4=!0;let ge=tr;const mi=new L,cn=new ge,Rh=new L(0,0,0),Ch=new L(1,1,1),Bn=new L,gs=new L,en=new L,Po=new ge,Lo=new Oi;class Qn{constructor(t=0,e=0,n=0,i=Qn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Po.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Po,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lo.setFromEuler(this),this.setFromQuaternion(Lo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qn.DEFAULT_ORDER="XYZ";class $a{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ph=0;const Do=new L,gi=new Oi,Tn=new ge,vs=new L,Vi=new L,Lh=new L,Dh=new Oi,Io=new L(1,0,0),No=new L(0,1,0),Uo=new L(0,0,1),Fo={type:"added"},Ih={type:"removed"},vi={type:"childadded",child:null},xr={type:"childremoved",child:null};class Ne extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new L,e=new Qn,n=new Oi,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new Bt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.multiply(gi),this}rotateOnWorldAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.premultiply(gi),this}rotateX(t){return this.rotateOnAxis(Io,t)}rotateY(t){return this.rotateOnAxis(No,t)}rotateZ(t){return this.rotateOnAxis(Uo,t)}translateOnAxis(t,e){return Do.copy(t).applyQuaternion(this.quaternion),this.position.add(Do.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Io,t)}translateY(t){return this.translateOnAxis(No,t)}translateZ(t){return this.translateOnAxis(Uo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vs.copy(t):vs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Vi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(Vi,vs,this.up):Tn.lookAt(vs,Vi,this.up),this.quaternion.setFromRotationMatrix(Tn),i&&(Tn.extractRotation(i.matrixWorld),gi.setFromRotationMatrix(Tn),this.quaternion.premultiply(gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fo),vi.child=t,this.dispatchEvent(vi),vi.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ih),xr.child=t,this.dispatchEvent(xr),xr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fo),vi.child=t,this.dispatchEvent(vi),vi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,t,Lh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,Dh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ne.DEFAULT_UP=new L(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class bt extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nh={type:"move"};class yr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const y of t.hand.values()){const p=e.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,v=.005;c.inputState.pinching&&f>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nh)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ec={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},_s={h:0,s:0,l:0};function Mr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class $t{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=jt.workingColorSpace){if(t=_h(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Mr(a,r,t+1/3),this.g=Mr(a,r,t),this.b=Mr(a,r,t-1/3)}return jt.colorSpaceToWorking(this,i),this}setStyle(t,e=fe){function n(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fe){const n=ec[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fe){return jt.workingToColorSpace(Ve.copy(this),t),Math.round(qt(Ve.r*255,0,255))*65536+Math.round(qt(Ve.g*255,0,255))*256+Math.round(qt(Ve.b*255,0,255))}getHexString(t=fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(Ve.copy(this),e);const n=Ve.r,i=Ve.g,r=Ve.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=fe){jt.workingToColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,i=Ve.b;return t!==fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(_s);const n=pr(zn.h,_s.h,e),i=pr(zn.s,_s.s,e),r=pr(zn.l,_s.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new $t;$t.NAMES=ec;class Xa{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new $t(t),this.near=e,this.far=n}clone(){return new Xa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Uh extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const hn=new L,An=new L,Sr=new L,Rn=new L,_i=new L,xi=new L,ko=new L,br=new L,wr=new L,Er=new L,Tr=new Me,Ar=new Me,Rr=new Me;class fn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),hn.subVectors(t,e),i.cross(hn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){hn.subVectors(i,e),An.subVectors(n,e),Sr.subVectors(t,e);const a=hn.dot(hn),o=hn.dot(An),l=hn.dot(Sr),c=An.dot(An),h=An.dot(Sr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,v=(a*h-o*l)*f;return r.set(1-d-v,v,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rn.x),l.addScaledVector(a,Rn.y),l.addScaledVector(o,Rn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Tr.setScalar(0),Ar.setScalar(0),Rr.setScalar(0),Tr.fromBufferAttribute(t,e),Ar.fromBufferAttribute(t,n),Rr.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Tr,r.x),a.addScaledVector(Ar,r.y),a.addScaledVector(Rr,r.z),a}static isFrontFacing(t,e,n,i){return hn.subVectors(n,e),An.subVectors(t,e),hn.cross(An).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),An.subVectors(this.a,this.b),hn.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return fn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;_i.subVectors(i,n),xi.subVectors(r,n),br.subVectors(t,n);const l=_i.dot(br),c=xi.dot(br);if(l<=0&&c<=0)return e.copy(n);wr.subVectors(t,i);const h=_i.dot(wr),u=xi.dot(wr);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(_i,a);Er.subVectors(t,r);const d=_i.dot(Er),v=xi.dot(Er);if(v>=0&&d<=v)return e.copy(r);const y=d*c-l*v;if(y<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(xi,o);const p=h*v-d*u;if(p<=0&&u-h>=0&&d-v>=0)return ko.subVectors(r,i),o=(u-h)/(u-h+(d-v)),e.copy(i).addScaledVector(ko,o);const m=1/(p+y+f);return a=y*m,o=f*m,e.copy(n).addScaledVector(_i,a).addScaledVector(xi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class hs{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xs.copy(n.boundingBox)),xs.applyMatrix4(t.matrixWorld),this.union(xs)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wi),ys.subVectors(this.max,Wi),yi.subVectors(t.a,Wi),Mi.subVectors(t.b,Wi),Si.subVectors(t.c,Wi),Gn.subVectors(Mi,yi),Hn.subVectors(Si,Mi),ni.subVectors(yi,Si);let e=[0,-Gn.z,Gn.y,0,-Hn.z,Hn.y,0,-ni.z,ni.y,Gn.z,0,-Gn.x,Hn.z,0,-Hn.x,ni.z,0,-ni.x,-Gn.y,Gn.x,0,-Hn.y,Hn.x,0,-ni.y,ni.x,0];return!Cr(e,yi,Mi,Si,ys)||(e=[1,0,0,0,1,0,0,0,1],!Cr(e,yi,Mi,Si,ys))?!1:(Ms.crossVectors(Gn,Hn),e=[Ms.x,Ms.y,Ms.z],Cr(e,yi,Mi,Si,ys))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Cn=[new L,new L,new L,new L,new L,new L,new L,new L],dn=new L,xs=new hs,yi=new L,Mi=new L,Si=new L,Gn=new L,Hn=new L,ni=new L,Wi=new L,ys=new L,Ms=new L,ii=new L;function Cr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ii.fromArray(s,r);const o=i.x*Math.abs(ii.x)+i.y*Math.abs(ii.y)+i.z*Math.abs(ii.z),l=t.dot(ii),c=e.dot(ii),h=n.dot(ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ee=new L,Ss=new Pt;let Fh=0;class Kn extends ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fh,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=t!==void 0?Va(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ss.fromBufferAttribute(this,e),Ss.applyMatrix3(t),this.setXY(e,Ss.x,Ss.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yh(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mh(t,this.array)}}class nc extends Kn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ic extends Kn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ie extends Kn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const kh=new hs,$i=new L,Pr=new L;class er{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):kh.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$i.subVectors(t,this.center);const e=$i.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector($i,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($i.copy(t.center).add(Pr)),this.expandByPoint($i.copy(t.center).sub(Pr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Oh=0;const rn=new ge,Lr=new Ne,bi=new L,nn=new hs,Xi=new hs,Ie=new L;class Be extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ph(t)?ic:nc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return Lr.lookAt(t),Lr.updateMatrix(),this.applyMatrix4(Lr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bi).negate(),this.translate(bi.x,bi.y,bi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new er);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Xi.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(nn.min,Xi.min),nn.expandByPoint(Ie),Ie.addVectors(nn.max,Xi.max),nn.expandByPoint(Ie)):(nn.expandByPoint(Xi.min),nn.expandByPoint(Xi.max))}nn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ie.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ie));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ie.fromBufferAttribute(o,c),l&&(bi.fromBufferAttribute(t,c),Ie.add(bi)),i=Math.max(i,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Kn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new L,l[D]=new L;const h=new L,u=new L,f=new L,d=new Pt,v=new Pt,y=new Pt,p=new L,m=new L;function _(D,E,P){c[D]=c[E]=c[P]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,P),d.fromBufferAttribute(r,D),v.fromBufferAttribute(r,E),y.fromBufferAttribute(r,P),u.sub(h),f.sub(h),v.sub(d),y.sub(d);const U=1/(v.x*y.y-y.x*v.y);isFinite(U)&&(p.copy(u).multiplyScalar(y.y).addScaledVector(f,-v.y).multiplyScalar(U),m.copy(f).multiplyScalar(v.x).addScaledVector(u,-y.x).multiplyScalar(U),o[D].add(p),o[E].add(p),o[P].add(p),l[D].add(m),l[E].add(m),l[P].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,E=w.length;D<E;++D){const P=w[D],U=P.start,H=P.count;for(let N=U,z=U+H;N<z;N+=3)_(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const b=new L,A=new L,T=new L,g=new L;function S(D){T.fromBufferAttribute(i,D),g.copy(T);const E=o[D];b.copy(E),b.sub(T.multiplyScalar(T.dot(E))).normalize(),A.crossVectors(g,E);const U=A.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,U)}for(let D=0,E=n.count;D<E;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Kn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){const v=t.getX(f+0),y=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,v),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,v=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let m=0;m<h;m++)f[v++]=c[d++]}return new Kn(f,h,u)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Be,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Dr=new L,Bh=new L,zh=new Bt;class Xn{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Dr.subVectors(n,e).cross(Bh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(Dr),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||zh.getNormalMatrix(t),i=this.coplanarPoint(Dr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Gh=0;class Bi extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=ts,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Nl,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Pn=new L,Ir=new L,bs=new L,ws=new L;class qa{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ir.copy(t).add(e).multiplyScalar(.5),bs.copy(e).sub(t).normalize(),ws.copy(this.origin).sub(Ir);const r=t.distanceTo(e)*.5,a=-this.direction.dot(bs),o=ws.dot(this.direction),l=-ws.dot(bs),c=ws.lengthSq(),h=Math.abs(1-a*a);let u,f,d,v;if(h>0)if(u=a*l-o,f=a*o-l,v=r*h,u>=0)if(f>=-v)if(f<=v){const y=1/h;u*=y,f*=y,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-v?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=v?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ir).addScaledVector(bs,f),d}intersectSphere(t,e){if(t.radius<0)return null;Pn.subVectors(t.center,this.origin);const n=Pn.dot(this.direction),i=Pn.dot(Pn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,i,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,v=e.x-a.x,y=e.y-a.y,p=e.z-a.z,m=n.x-a.x,_=n.y-a.y,w=n.z-a.z,b=Math.abs(l),A=Math.abs(c),T=Math.abs(h);let g,S,D,E,P,U,H,N,z,O,B,q;if(b>=A&&b>=T?(D=l,U=u,z=v,q=m,l>=0?(g=c,S=h,E=f,P=d,H=y,N=p,O=_,B=w):(g=h,S=c,E=d,P=f,H=p,N=y,O=w,B=_)):A>=T?(D=c,U=f,z=y,q=_,c>=0?(g=h,S=l,E=d,P=u,H=p,N=v,O=w,B=m):(g=l,S=h,E=u,P=d,H=v,N=p,O=m,B=w)):(D=h,U=d,z=p,q=w,h>=0?(g=l,S=c,E=u,P=f,H=v,N=y,O=m,B=_):(g=c,S=l,E=f,P=u,H=y,N=v,O=_,B=m)),D===0)return null;const G=g/D,K=S/D,tt=1/D,Mt=E-G*U,wt=P-K*U,Z=H-G*z,lt=N-K*z,xt=O-G*q,Dt=B-K*q,nt=xt*lt-Dt*Z,St=Mt*Dt-wt*xt,oe=Z*wt-lt*Mt;if(i){if(nt<0||St<0||oe<0)return null}else if((nt<0||St<0||oe<0)&&(nt>0||St>0||oe>0))return null;const Lt=nt+St+oe;if(Lt===0)return null;const ee=tt*(nt*U+St*z+oe*q);return(Lt>0?ee<0:ee>0)?null:this.at(ee/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xt extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Oo=new ge,si=new qa,Es=new er,Bo=new L,Ts=new L,As=new L,Rs=new L,Nr=new L,Cs=new L,zo=new L,Ps=new L;class C extends Ne{constructor(t=new Be,e=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Cs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Nr.fromBufferAttribute(u,t),a?Cs.addScaledVector(Nr,h):Cs.addScaledVector(Nr.sub(e),h))}e.add(Cs)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(r),si.copy(t.ray).recast(t.near),!(Es.containsPoint(si.origin)===!1&&(si.intersectSphere(Es,Bo)===null||si.origin.distanceToSquared(Bo)>(t.far-t.near)**2))&&(Oo.copy(r).invert(),si.copy(t.ray).applyMatrix4(Oo),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,si)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=f.length;v<y;v++){const p=f[v],m=a[p.materialIndex],_=Math.max(p.start,d.start),w=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let b=_,A=w;b<A;b+=3){const T=o.getX(b),g=o.getX(b+1),S=o.getX(b+2);i=Ls(this,m,t,n,c,h,u,T,g,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const v=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let p=v,m=y;p<m;p+=3){const _=o.getX(p),w=o.getX(p+1),b=o.getX(p+2);i=Ls(this,a,t,n,c,h,u,_,w,b),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,y=f.length;v<y;v++){const p=f[v],m=a[p.materialIndex],_=Math.max(p.start,d.start),w=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let b=_,A=w;b<A;b+=3){const T=b,g=b+1,S=b+2;i=Ls(this,m,t,n,c,h,u,T,g,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const v=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let p=v,m=y;p<m;p+=3){const _=p,w=p+1,b=p+2;i=Ls(this,a,t,n,c,h,u,_,w,b),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function Hh(s,t,e,n,i,r,a,o){let l;if(t.side===Qe?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Un,o),l===null)return null;Ps.copy(o),Ps.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Ps);return c<e.near||c>e.far?null:{distance:c,point:Ps.clone(),object:s}}function Ls(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Ts),s.getVertexPosition(l,As),s.getVertexPosition(c,Rs);const h=Hh(s,t,e,n,Ts,As,Rs,zo);if(h){const u=new L;fn.getBarycoord(zo,Ts,As,Rs,u),i&&(h.uv=fn.getInterpolatedAttribute(i,o,l,c,u,new Pt)),r&&(h.uv1=fn.getInterpolatedAttribute(r,o,l,c,u,new Pt)),a&&(h.normal=fn.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new L,materialIndex:0};fn.getNormal(Ts,As,Rs,f.normal),h.face=f,h.barycoord=u}return h}class Vh extends Oe{constructor(t=null,e=1,n=1,i,r,a,o,l,c=ke,h=ke,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ri=new er,Wh=new Pt(.5,.5),Ds=new L;class ls{constructor(t=new Xn,e=new Xn,n=new Xn,i=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pn,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],v=r[8],y=r[9],p=r[10],m=r[11],_=r[12],w=r[13],b=r[14],A=r[15];if(i[0].setComponents(c-a,d-h,m-v,A-_).normalize(),i[1].setComponents(c+a,d+h,m+v,A+_).normalize(),i[2].setComponents(c+o,d+u,m+y,A+w).normalize(),i[3].setComponents(c-o,d-u,m-y,A-w).normalize(),n)i[4].setComponents(l,f,p,b).normalize(),i[5].setComponents(c-l,d-f,m-p,A-b).normalize();else if(i[4].setComponents(c-l,d-f,m-p,A-b).normalize(),e===pn)i[5].setComponents(c+l,d+f,m+p,A+b).normalize();else if(e===as)i[5].setComponents(l,f,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(t){ri.center.set(0,0,0);const e=Wh.distanceTo(t.center);return ri.radius=.7071067811865476+e,ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ds.x=i.normal.x>0?t.max.x:t.min.x,Ds.y=i.normal.y>0?t.max.y:t.min.y,Ds.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ds)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Go=new ge;class Za{constructor(){this.coordinateSystem=pn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const r=e[i];Go.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ls),n[i].setFromProjectionMatrix(Go,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ls),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new Za().copy(this)}}class sc extends Bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ho=new ge,La=new qa,Is=new er,Ns=new L;class $h extends Ne{constructor(t=new Be,e=new sc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Is.copy(n.boundingSphere),Is.applyMatrix4(i),Is.radius+=r,t.ray.intersectsSphere(Is)===!1)return;Ho.copy(i).invert(),La.copy(t.ray).applyMatrix4(Ho);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let v=f,y=d;v<y;v++){const p=c.getX(v);Ns.fromBufferAttribute(u,p),Vo(Ns,p,l,i,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let v=f,y=d;v<y;v++)Ns.fromBufferAttribute(u,v),Vo(Ns,v,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Vo(s,t,e,n,i,r,a){const o=La.distanceSqToPoint(s);if(o<e){const l=new L;La.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class rc extends Oe{constructor(t=[],e=Ii,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class je extends Oe{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fi extends Oe{constructor(t,e,n=bn,i,r,a,o=ke,l=ke,c,h=Jn,u=1){if(h!==Jn&&h!==Yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class ac extends Fi{constructor(t,e=bn,n=Ii,i,r,a=ke,o=ke,l,c=Jn){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class oc extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class te extends Be{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,i,a,2),v("x","z","y",1,-1,t,n,-e,i,a,3),v("x","y","z",1,-1,t,e,n,i,r,4),v("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function v(y,p,m,_,w,b,A,T,g,S,D){const E=b/g,P=A/S,U=b/2,H=A/2,N=T/2,z=g+1,O=S+1;let B=0,q=0;const G=new L;for(let K=0;K<O;K++){const tt=K*P-H;for(let Mt=0;Mt<z;Mt++){const wt=Mt*E-U;G[y]=wt*_,G[p]=tt*w,G[m]=N,c.push(G.x,G.y,G.z),G[y]=0,G[p]=0,G[m]=T>0?1:-1,h.push(G.x,G.y,G.z),u.push(Mt/g),u.push(1-K/S),B+=1}}for(let K=0;K<S;K++)for(let tt=0;tt<g;tt++){const Mt=f+tt+z*K,wt=f+tt+z*(K+1),Z=f+(tt+1)+z*(K+1),lt=f+(tt+1)+z*K;l.push(Mt,wt,lt),l.push(wt,Z,lt),q+=6}o.addGroup(d,q,D),d+=q,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new te(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Qs extends Be{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,v=n*2+r,y=i+1,p=new L,m=new L;for(let _=0;_<=v;_++){let w=0,b=0,A=0,T=0;if(_<=n){const D=_/n,E=D*Math.PI/2;b=-h-t*Math.cos(E),A=t*Math.sin(E),T=-t*Math.cos(E),w=D*u}else if(_<=n+r){const D=(_-n)/r;b=-h+D*e,A=t,T=0,w=u+D*f}else{const D=(_-n-r)/n,E=D*Math.PI/2;b=h+t*Math.sin(E),A=t*Math.cos(E),T=t*Math.sin(E),w=u+f+D*u}const g=Math.max(0,Math.min(1,w/d));let S=0;_===0?S=.5/i:_===v&&(S=-.5/i);for(let D=0;D<=i;D++){const E=D/i,P=E*Math.PI*2,U=Math.sin(P),H=Math.cos(P);m.x=-A*H,m.y=b,m.z=A*U,o.push(m.x,m.y,m.z),p.set(-A*H,T,A*U),p.normalize(),l.push(p.x,p.y,p.z),c.push(E+S,g)}if(_>0){const D=(_-1)*y;for(let E=0;E<i;E++){const P=D+E,U=D+E+1,H=_*y+E,N=_*y+E+1;a.push(P,U,H),a.push(U,N,H)}}}this.setIndex(a),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qs(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class vn extends Be{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new L,h=new Pt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Rt extends Be{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let v=0;const y=[],p=n/2;let m=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(d,2));function _(){const b=new L,A=new L;let T=0;const g=(e-t)/n;for(let S=0;S<=r;S++){const D=[],E=S/r,P=E*(e-t)+t;for(let U=0;U<=i;U++){const H=U/i,N=H*l+o,z=Math.sin(N),O=Math.cos(N);A.x=P*z,A.y=-E*n+p,A.z=P*O,u.push(A.x,A.y,A.z),b.set(z,g,O).normalize(),f.push(b.x,b.y,b.z),d.push(H,1-E),D.push(v++)}y.push(D)}for(let S=0;S<i;S++)for(let D=0;D<r;D++){const E=y[D][S],P=y[D+1][S],U=y[D+1][S+1],H=y[D][S+1];(t>0||D!==0)&&(h.push(E,P,H),T+=3),(e>0||D!==r-1)&&(h.push(P,U,H),T+=3)}c.addGroup(m,T,0),m+=T}function w(b){const A=v,T=new Pt,g=new L;let S=0;const D=b===!0?t:e,E=b===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,p*E,0),f.push(0,E,0),d.push(.5,.5),v++;const P=v;for(let U=0;U<=i;U++){const N=U/i*l+o,z=Math.cos(N),O=Math.sin(N);g.x=D*O,g.y=p*E,g.z=D*z,u.push(g.x,g.y,g.z),f.push(0,E,0),T.x=z*.5+.5,T.y=O*.5*E+.5,d.push(T.x,T.y),v++}for(let U=0;U<i;U++){const H=A+U,N=P+U;b===!0?h.push(N,N+1,H):h.push(N+1,N,H),S+=3}c.addGroup(m,S,b===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class oi extends Rt{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new oi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ya extends Be{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const w=new L,b=new L,A=new L;for(let T=0;T<e.length;T+=3)d(e[T+0],w),d(e[T+1],b),d(e[T+2],A),l(w,b,A,_)}function l(_,w,b,A){const T=A+1,g=[];for(let S=0;S<=T;S++){g[S]=[];const D=_.clone().lerp(b,S/T),E=w.clone().lerp(b,S/T),P=T-S;for(let U=0;U<=P;U++)U===0&&S===T?g[S][U]=D:g[S][U]=D.clone().lerp(E,U/P)}for(let S=0;S<T;S++)for(let D=0;D<2*(T-S)-1;D++){const E=Math.floor(D/2);D%2===0?(f(g[S][E+1]),f(g[S+1][E]),f(g[S][E])):(f(g[S][E+1]),f(g[S+1][E+1]),f(g[S+1][E]))}}function c(_){const w=new L;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(_),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function h(){const _=new L;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];const b=p(_)/2/Math.PI+.5,A=m(_)/Math.PI+.5;a.push(b,1-A)}v(),u()}function u(){for(let _=0;_<a.length;_+=6){const w=a[_+0],b=a[_+2],A=a[_+4],T=Math.max(w,b,A),g=Math.min(w,b,A);T>.9&&g<.1&&(w<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,w){const b=_*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function v(){const _=new L,w=new L,b=new L,A=new L,T=new Pt,g=new Pt,S=new Pt;for(let D=0,E=0;D<r.length;D+=9,E+=6){_.set(r[D+0],r[D+1],r[D+2]),w.set(r[D+3],r[D+4],r[D+5]),b.set(r[D+6],r[D+7],r[D+8]),T.set(a[E+0],a[E+1]),g.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),A.copy(_).add(w).add(b).divideScalar(3);const P=p(A);y(T,E+0,_,P),y(g,E+2,w,P),y(S,E+4,b,P)}}function y(_,w,b,A){A<0&&_.x===1&&(a[w]=_.x-1),b.x===0&&b.z===0&&(a[w]=A/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ya(t.vertices,t.indices,t.radius,t.detail)}}class li extends Ya{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new li(t.radius,t.detail)}}class Fn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ft("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Pt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,i=[],r=[],a=[],o=new L,l=new ge;for(let d=0;d<=t;d++){const v=d/t;i[d]=this.getTangentAt(v,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(qt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,v))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(qt(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(i[v],d*v)),a[v].crossVectors(i[v],r[v])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class lc extends Fn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Pt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Xh extends lc{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ka(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Wo=new L,$o=new L,Ur=new Ka,Fr=new Ka,kr=new Ka;class Ja extends Fn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:($o.subVectors(i[0],i[1]).add(i[0]),c=$o);const u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Wo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Wo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),v<1e-4&&(v=y),p<1e-4&&(p=y),Ur.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,v,y,p),Fr.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,v,y,p),kr.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,v,y,p)}else this.curveType==="catmullrom"&&(Ur.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Fr.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),kr.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ur.calc(l),Fr.calc(l),kr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Xo(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function qh(s,t){const e=1-s;return e*e*t}function Zh(s,t){return 2*(1-s)*s*t}function Yh(s,t){return s*s*t}function es(s,t,e,n){return qh(s,t)+Zh(s,e)+Yh(s,n)}function Kh(s,t){const e=1-s;return e*e*e*t}function Jh(s,t){const e=1-s;return 3*e*e*s*t}function Qh(s,t){return 3*(1-s)*s*s*t}function jh(s,t){return s*s*s*t}function ns(s,t,e,n,i){return Kh(s,t)+Jh(s,e)+Qh(s,n)+jh(s,i)}class td extends Fn{constructor(t=new Pt,e=new Pt,n=new Pt,i=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Pt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ns(t,i.x,r.x,a.x,o.x),ns(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ed extends Fn{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ns(t,i.x,r.x,a.x,o.x),ns(t,i.y,r.y,a.y,o.y),ns(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class nd extends Fn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class id extends Fn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sd extends Fn{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(es(t,i.x,r.x,a.x),es(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qa extends Fn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(es(t,i.x,r.x,a.x),es(t,i.y,r.y,a.y),es(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rd extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Xo(o,l.x,c.x,h.x,u.x),Xo(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Pt().fromArray(i))}return this}}var ad=Object.freeze({__proto__:null,ArcCurve:Xh,CatmullRomCurve3:Ja,CubicBezierCurve:td,CubicBezierCurve3:ed,EllipseCurve:lc,LineCurve:nd,LineCurve3:id,QuadraticBezierCurve:sd,QuadraticBezierCurve3:Qa,SplineCurve:rd});class xe extends Be{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],v=[],y=[],p=[];for(let m=0;m<h;m++){const _=m*f-a;for(let w=0;w<c;w++){const b=w*u-r;v.push(b,-_,0),y.push(0,0,1),p.push(w/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){const w=_+c*m,b=_+c*(m+1),A=_+1+c*(m+1),T=_+1+c*m;d.push(w,b,T),d.push(b,A,T)}this.setIndex(d),this.setAttribute("position",new ie(v,3)),this.setAttribute("normal",new ie(y,3)),this.setAttribute("uv",new ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xe(t.width,t.height,t.widthSegments,t.heightSegments)}}class ci extends Be{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,d=new L,v=new Pt;for(let y=0;y<=i;y++){for(let p=0;p<=n;p++){const m=r+p/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),v.x=(d.x/e+1)/2,v.y=(d.y/e+1)/2,h.push(v.x,v.y)}u+=f}for(let y=0;y<i;y++){const p=y*(n+1);for(let m=0;m<n;m++){const _=m+p,w=_,b=_+n+1,A=_+n+2,T=_+1;o.push(w,b,T),o.push(b,A,T)}}this.setIndex(o),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Zt extends Be{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new L,f=new L,d=[],v=[],y=[],p=[];for(let m=0;m<=n;m++){const _=[],w=m/n,b=a+w*o,A=t*Math.cos(b),T=Math.sqrt(t*t-A*A);let g=0;m===0&&a===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){const D=S/e,E=i+D*r;u.x=-T*Math.cos(E),u.y=A,u.z=T*Math.sin(E),v.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),p.push(D+g,1-w),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){const w=h[m][_+1],b=h[m][_],A=h[m+1][_],T=h[m+1][_+1];(m!==0||a>0)&&d.push(w,b,T),(m!==n-1||l<Math.PI)&&d.push(b,A,T)}this.setIndex(d),this.setAttribute("position",new ie(v,3)),this.setAttribute("normal",new ie(y,3)),this.setAttribute("uv",new ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ln extends Be{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],u=[],f=new L,d=new L,v=new L;for(let y=0;y<=n;y++){const p=a+y/n*o;for(let m=0;m<=i;m++){const _=m/i*r;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),v.subVectors(d,f).normalize(),h.push(v.x,v.y,v.z),u.push(m/i),u.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=i;p++){const m=(i+1)*y+p-1,_=(i+1)*(y-1)+p-1,w=(i+1)*(y-1)+p,b=(i+1)*y+p;l.push(m,_,b),l.push(_,w,b)}this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class ds extends Be{constructor(t=new Qa(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new L,l=new L,c=new Pt;let h=new L;const u=[],f=[],d=[],v=[];y(),this.setIndex(v),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(d,2));function y(){for(let w=0;w<e;w++)p(w);p(r===!1?e:0),_(),m()}function p(w){h=t.getPointAt(w/e,h);const b=a.normals[w],A=a.binormals[w];for(let T=0;T<=i;T++){const g=T/i*Math.PI*2,S=Math.sin(g),D=-Math.cos(g);l.x=D*b.x+S*A.x,l.y=D*b.y+S*A.y,l.z=D*b.z+S*A.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let w=1;w<=e;w++)for(let b=1;b<=i;b++){const A=(i+1)*(w-1)+(b-1),T=(i+1)*w+(b-1),g=(i+1)*w+b,S=(i+1)*(w-1)+b;v.push(A,T,S),v.push(T,g,S)}}function _(){for(let w=0;w<=e;w++)for(let b=0;b<=i;b++)c.x=w/e,c.y=b/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ds(new ad[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function ki(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(qo(i))i.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(qo(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Ye(s){const t={};for(let e=0;e<s.length;e++){const n=ki(s[e]);for(const i in n)t[i]=n[i]}return t}function qo(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function od(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function cc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const ld={clone:ki,merge:Ye};var cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class di extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cd,this.fragmentShader=hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ki(t.uniforms),this.uniformsGroups=od(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(i.value);break;case"v2":this.uniforms[n].value=new Pt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new L().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Bt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class dd extends di{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ot extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xs extends Ot{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class ud extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class fd extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Or={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Zo(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Zo(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Zo(s){try{const t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class pd{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],v=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const md=new pd;class ja{constructor(t){this.manager=t!==void 0?t:md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}ja.DEFAULT_MATERIAL_NAME="__DEFAULT";const wi=new WeakMap;class gd extends ja{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Or.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=wi.get(a);u===void 0&&(u=[],wi.set(a,u)),u.push({onLoad:e,onError:i})}return a}const o=os("img");function l(){h(),e&&e(this);const u=wi.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}wi.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),Or.remove(`image:${t}`);const f=wi.get(this)||[];for(let d=0;d<f.length;d++){const v=f[d];v.onError&&v.onError(u)}wi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Or.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}}class vd extends ja{constructor(t){super(t)}load(t,e,n,i){const r=new Oe,a=new gd(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class to extends Ne{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class _d extends to{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Br=new ge,Yo=new L,Ko=new L;class hc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Yo.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yo),Ko.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ko),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Br.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Br,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===as||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Br)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Us=new L,Fs=new Oi,mn=new L;class dc extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Us,Fs,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Us,Fs,mn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Us,Fs,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Us,Fs,mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Vn=new L,Jo=new Pt,Qo=new Pt;class on extends dc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Pa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pa*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z)}getViewSize(t,e){return this.getViewBounds(t,Jo,Qo),e.subVectors(Qo,Jo)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(fr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class xd extends hc{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}}class yd extends to{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new xd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class uc extends dc{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Md extends hc{constructor(){super(new uc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sd extends to{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new Md}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Ei=-90,Ti=1;class Da extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new on(Ei,Ti,t,e);i.layers=this.layers,this.add(i);const r=new on(Ei,Ti,t,e);r.layers=this.layers,this.add(r);const a=new on(Ei,Ti,t,e);a.layers=this.layers,this.add(a);const o=new on(Ei,Ti,t,e);o.layers=this.layers,this.add(o);const l=new on(Ei,Ti,t,e);l.layers=this.layers,this.add(l);const c=new on(Ei,Ti,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===as)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class bd extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const jo=new ge;class wd{constructor(t,e,n=0,i=1/0){this.ray=new qa(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new $a,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ae("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return jo.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jo),this}intersectObject(t,e=!0,n=[]){return Ia(t,this,n,e),n.sort(tl),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Ia(t[i],this,n,e);return n.sort(tl),n}}function tl(s,t){return s.distance-t.distance}function Ia(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)Ia(r[a],t,e,!0)}}function el(s,t,e,n){const i=Ed(n);switch(e){case ql:return s*t;case Yl:return s*t/i.components*i.byteLength;case za:return s*t/i.components*i.byteLength;case hi:return s*t*2/i.components*i.byteLength;case Ga:return s*t*2/i.components*i.byteLength;case Zl:return s*t*3/i.components*i.byteLength;case Mn:return s*t*4/i.components*i.byteLength;case Ha:return s*t*4/i.components*i.byteLength;case Hs:case Vs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ws:case $s:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ta:case na:return Math.max(s,16)*Math.max(t,8)/4;case jr:case ea:return Math.max(s,8)*Math.max(t,8)/2;case ia:case sa:case aa:case oa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ra:case Zs:case la:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ca:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ha:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case da:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ua:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case fa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case pa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ma:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ga:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case va:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case _a:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case xa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ya:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ma:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Sa:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ba:case wa:case Ea:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ta:case Aa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ys:case Ra:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ed(s){switch(s){case sn:case Vl:return{byteLength:1,components:1};case rs:case Wl:case wn:return{byteLength:2,components:1};case Oa:case Ba:return{byteLength:2,components:4};case bn:case ka:case yn:return{byteLength:4,components:1};case $l:case Xl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ua}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ua);function fc(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Td(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,v)=>d.start-v.start);let f=0;for(let d=1;d<u.length;d++){const v=u[f],y=u[d];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,v=u.length;d<v;d++){const y=u[d];s.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Ad=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rd=`#ifdef USE_ALPHAHASH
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
#endif`,Cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ld=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Id=`#ifdef USE_AOMAP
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
#endif`,Nd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ud=`#ifdef USE_BATCHING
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
#endif`,Fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Od=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zd=`#ifdef USE_IRIDESCENCE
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
#endif`,Gd=`#ifdef USE_BUMPMAP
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Kd=`#define PI 3.141592653589793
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
} // validated`,Jd=`vec3 transformedNormal = objectNormal;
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
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nu="gl_FragColor = linearToOutputTexel( gl_FragColor );",iu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,su=`#ifdef USE_ENVMAP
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
#endif`,ru=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,au=`#ifdef USE_ENVMAP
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
#endif`,ou=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lu=`#ifdef USE_ENVMAP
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
#endif`,cu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,du=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fu=`#ifdef USE_GRADIENTMAP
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
}`,pu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_u=`#ifdef USE_ENVMAP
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
#endif`,xu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Su=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bu=`PhysicalMaterial material;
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
#endif`,wu=`uniform sampler2D dfgLUT;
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
}`,Eu=`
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
#endif`,Tu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Au=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ru=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Du=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Iu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fu=`#if defined( USE_POINTS_UV )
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
#endif`,ku=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ou=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zu=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hu=`#ifdef USE_MORPHTARGETS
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
#endif`,Vu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$u=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yu=`#ifdef USE_NORMALMAP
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
#endif`,Ku=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ju=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ju=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ef=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,af=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,of=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,df=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uf=`float getShadowMask() {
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
}`,ff=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pf=`#ifdef USE_SKINNING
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
#endif`,mf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gf=`#ifdef USE_SKINNING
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
#endif`,vf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_f=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mf=`#ifdef USE_TRANSMISSION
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
#endif`,Sf=`#ifdef USE_TRANSMISSION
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
#endif`,bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Af=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rf=`uniform sampler2D t2D;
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
}`,Cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pf=`uniform float backgroundBlurriness;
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
}`,Lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Df=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,If=`#include <common>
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
}`,Nf=`#if DEPTH_PACKING == 3200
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
}`,Uf=`#define DISTANCE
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
}`,Ff=`#define DISTANCE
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
}`,kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Of=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bf=`uniform float scale;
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
}`,zf=`uniform vec3 diffuse;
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
}`,Gf=`#include <common>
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
}`,Hf=`uniform vec3 diffuse;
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
}`,Vf=`#define LAMBERT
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
}`,Wf=`#define LAMBERT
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
}`,$f=`#define MATCAP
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
}`,Xf=`#define MATCAP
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
}`,qf=`#define NORMAL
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
}`,Zf=`#define NORMAL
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
}`,Yf=`#define PHONG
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
}`,Kf=`#define PHONG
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
}`,Jf=`#define STANDARD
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
}`,Qf=`#define STANDARD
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
}`,jf=`#define TOON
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
}`,tp=`#define TOON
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
}`,ep=`uniform float size;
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
}`,np=`uniform vec3 diffuse;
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
}`,ip=`#include <common>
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
}`,sp=`uniform vec3 color;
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
}`,rp=`uniform float rotation;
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
}`,ap=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Ad,alphahash_pars_fragment:Rd,alphamap_fragment:Cd,alphamap_pars_fragment:Pd,alphatest_fragment:Ld,alphatest_pars_fragment:Dd,aomap_fragment:Id,aomap_pars_fragment:Nd,batching_pars_vertex:Ud,batching_vertex:Fd,begin_vertex:kd,beginnormal_vertex:Od,bsdfs:Bd,iridescence_fragment:zd,bumpmap_pars_fragment:Gd,clipping_planes_fragment:Hd,clipping_planes_pars_fragment:Vd,clipping_planes_pars_vertex:Wd,clipping_planes_vertex:$d,color_fragment:Xd,color_pars_fragment:qd,color_pars_vertex:Zd,color_vertex:Yd,common:Kd,defaultnormal_vertex:Jd,displacementmap_pars_vertex:Qd,displacementmap_vertex:jd,emissivemap_fragment:tu,emissivemap_pars_fragment:eu,colorspace_fragment:nu,colorspace_pars_fragment:iu,envmap_fragment:su,envmap_common_pars_fragment:ru,envmap_pars_fragment:au,envmap_pars_vertex:ou,envmap_physical_pars_fragment:_u,envmap_vertex:lu,fog_vertex:cu,fog_pars_vertex:hu,fog_fragment:du,fog_pars_fragment:uu,gradientmap_pars_fragment:fu,lightmap_pars_fragment:pu,lights_lambert_fragment:mu,lights_lambert_pars_fragment:gu,lights_pars_begin:vu,lights_toon_fragment:xu,lights_toon_pars_fragment:yu,lights_phong_fragment:Mu,lights_phong_pars_fragment:Su,lights_physical_fragment:bu,lights_physical_pars_fragment:wu,lights_fragment_begin:Eu,lights_fragment_maps:Tu,lights_fragment_end:Au,lightprobes_pars_fragment:Ru,logdepthbuf_fragment:Cu,logdepthbuf_pars_fragment:Pu,logdepthbuf_pars_vertex:Lu,logdepthbuf_vertex:Du,map_fragment:Iu,map_pars_fragment:Nu,map_particle_fragment:Uu,map_particle_pars_fragment:Fu,metalnessmap_fragment:ku,metalnessmap_pars_fragment:Ou,morphinstance_vertex:Bu,morphcolor_vertex:zu,morphnormal_vertex:Gu,morphtarget_pars_vertex:Hu,morphtarget_vertex:Vu,normal_fragment_begin:Wu,normal_fragment_maps:$u,normal_pars_fragment:Xu,normal_pars_vertex:qu,normal_vertex:Zu,normalmap_pars_fragment:Yu,clearcoat_normal_fragment_begin:Ku,clearcoat_normal_fragment_maps:Ju,clearcoat_pars_fragment:Qu,iridescence_pars_fragment:ju,opaque_fragment:tf,packing:ef,premultiplied_alpha_fragment:nf,project_vertex:sf,dithering_fragment:rf,dithering_pars_fragment:af,roughnessmap_fragment:of,roughnessmap_pars_fragment:lf,shadowmap_pars_fragment:cf,shadowmap_pars_vertex:hf,shadowmap_vertex:df,shadowmask_pars_fragment:uf,skinbase_vertex:ff,skinning_pars_vertex:pf,skinning_vertex:mf,skinnormal_vertex:gf,specularmap_fragment:vf,specularmap_pars_fragment:_f,tonemapping_fragment:xf,tonemapping_pars_fragment:yf,transmission_fragment:Mf,transmission_pars_fragment:Sf,uv_pars_fragment:bf,uv_pars_vertex:wf,uv_vertex:Ef,worldpos_vertex:Tf,background_vert:Af,background_frag:Rf,backgroundCube_vert:Cf,backgroundCube_frag:Pf,cube_vert:Lf,cube_frag:Df,depth_vert:If,depth_frag:Nf,distance_vert:Uf,distance_frag:Ff,equirect_vert:kf,equirect_frag:Of,linedashed_vert:Bf,linedashed_frag:zf,meshbasic_vert:Gf,meshbasic_frag:Hf,meshlambert_vert:Vf,meshlambert_frag:Wf,meshmatcap_vert:$f,meshmatcap_frag:Xf,meshnormal_vert:qf,meshnormal_frag:Zf,meshphong_vert:Yf,meshphong_frag:Kf,meshphysical_vert:Jf,meshphysical_frag:Qf,meshtoon_vert:jf,meshtoon_frag:tp,points_vert:ep,points_frag:np,shadow_vert:ip,shadow_frag:sp,sprite_vert:rp,sprite_frag:ap},_t={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},_n={basic:{uniforms:Ye([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ye([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ye([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ye([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ye([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new $t(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ye([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ye([_t.points,_t.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ye([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ye([_t.common,_t.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ye([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ye([_t.sprite,_t.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:Ye([_t.common,_t.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:Ye([_t.lights,_t.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};_n.physical={uniforms:Ye([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const ks={r:0,b:0,g:0},op=new ge,pc=new Bt;pc.set(-1,0,0,0,1,0,0,0,1);function lp(s,t,e,n,i,r){const a=new $t(0);let o=i===!0?0:1,l,c,h=null,u=0,f=null;function d(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){const b=_.backgroundBlurriness>0;w=t.get(w,b)}return w}function v(_){let w=!1;const b=d(_);b===null?p(a,o):b&&b.isColor&&(p(b,1),w=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(_,w){const b=d(w);b&&b.isCubeTexture?(c===void 0&&(c=new C(new te(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:ki(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(op.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pc),c.material.toneMapped=jt.getTransfer(b.colorSpace)!==de,(h!==b||u!==b.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,f=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new C(new xe(2,2),new di({name:"BackgroundMaterial",uniforms:ki(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=jt.getTransfer(b.colorSpace)!==de,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,f=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,w){_.getRGB(ks,cc(s)),e.buffers.color.setClear(ks.r,ks.g,ks.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,w=1){a.set(_),o=w,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:v,addToRenderList:y,dispose:m}}function cp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(P,U,H,N,z){let O=!1;const B=u(P,N,H,U);r!==B&&(r=B,c(r.object)),O=d(P,N,H,z),O&&v(P,N,H,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,b(P,U,H,N),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function u(P,U,H,N){const z=N.wireframe===!0;let O=n[U.id];O===void 0&&(O={},n[U.id]=O);const B=P.isInstancedMesh===!0?P.id:0;let q=O[B];q===void 0&&(q={},O[B]=q);let G=q[H.id];G===void 0&&(G={},q[H.id]=G);let K=G[z];return K===void 0&&(K=f(l()),G[z]=K),K}function f(P){const U=[],H=[],N=[];for(let z=0;z<e;z++)U[z]=0,H[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:N,object:P,attributes:{},index:null}}function d(P,U,H,N){const z=r.attributes,O=U.attributes;let B=0;const q=H.getAttributes();for(const G in q)if(q[G].location>=0){const tt=z[G];let Mt=O[G];if(Mt===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(Mt=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(Mt=P.instanceColor)),tt===void 0||tt.attribute!==Mt||Mt&&tt.data!==Mt.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function v(P,U,H,N){const z={},O=U.attributes;let B=0;const q=H.getAttributes();for(const G in q)if(q[G].location>=0){let tt=O[G];tt===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor));const Mt={};Mt.attribute=tt,tt&&tt.data&&(Mt.data=tt.data),z[G]=Mt,B++}r.attributes=z,r.attributesNum=B,r.index=N}function y(){const P=r.newAttributes;for(let U=0,H=P.length;U<H;U++)P[U]=0}function p(P){m(P,0)}function m(P,U){const H=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;H[P]=1,N[P]===0&&(s.enableVertexAttribArray(P),N[P]=1),z[P]!==U&&(s.vertexAttribDivisor(P,U),z[P]=U)}function _(){const P=r.newAttributes,U=r.enabledAttributes;for(let H=0,N=U.length;H<N;H++)U[H]!==P[H]&&(s.disableVertexAttribArray(H),U[H]=0)}function w(P,U,H,N,z,O,B){B===!0?s.vertexAttribIPointer(P,U,H,z,O):s.vertexAttribPointer(P,U,H,N,z,O)}function b(P,U,H,N){y();const z=N.attributes,O=H.getAttributes(),B=U.defaultAttributeValues;for(const q in O){const G=O[q];if(G.location>=0){let K=z[q];if(K===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){const tt=K.normalized,Mt=K.itemSize,wt=t.get(K);if(wt===void 0)continue;const Z=wt.buffer,lt=wt.type,xt=wt.bytesPerElement,Dt=lt===s.INT||lt===s.UNSIGNED_INT||K.gpuType===ka;if(K.isInterleavedBufferAttribute){const nt=K.data,St=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,oe=K.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let Lt=0;Lt<G.locationSize;Lt++)m(G.location+Lt,nt.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Lt=0;Lt<G.locationSize;Lt++)p(G.location+Lt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Lt=0;Lt<G.locationSize;Lt++)w(G.location+Lt,Mt/G.locationSize,lt,tt,St*xt,(oe+Mt/G.locationSize*Lt)*xt,Dt)}else{if(K.isInstancedBufferAttribute){for(let nt=0;nt<G.locationSize;nt++)m(G.location+nt,K.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let nt=0;nt<G.locationSize;nt++)p(G.location+nt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let nt=0;nt<G.locationSize;nt++)w(G.location+nt,Mt/G.locationSize,lt,tt,Mt*xt,Mt/G.locationSize*nt*xt,Dt)}}else if(B!==void 0){const tt=B[q];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(G.location,tt);break;case 3:s.vertexAttrib3fv(G.location,tt);break;case 4:s.vertexAttrib4fv(G.location,tt);break;default:s.vertexAttrib1fv(G.location,tt)}}}}_()}function A(){D();for(const P in n){const U=n[P];for(const H in U){const N=U[H];for(const z in N){const O=N[z];for(const B in O)h(O[B].object),delete O[B];delete N[z]}}delete n[P]}}function T(P){if(n[P.id]===void 0)return;const U=n[P.id];for(const H in U){const N=U[H];for(const z in N){const O=N[z];for(const B in O)h(O[B].object),delete O[B];delete N[z]}}delete n[P.id]}function g(P){for(const U in n){const H=n[U];for(const N in H){const z=H[N];if(z[P.id]===void 0)continue;const O=z[P.id];for(const B in O)h(O[B].object),delete O[B];delete z[P.id]}}}function S(P){for(const U in n){const H=n[U],N=P.isInstancedMesh===!0?P.id:0,z=H[N];if(z!==void 0){for(const O in z){const B=z[O];for(const q in B)h(B[q].object),delete B[q];delete z[O]}delete H[N],Object.keys(H).length===0&&delete n[U]}}}function D(){E(),a=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:p,disableUnusedAttributes:_}}function hp(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function dp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const g=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(g){return!(g!==Mn&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const S=g===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==sn&&g!==yn&&!S&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Ft("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:b,maxSamples:A,samples:T}}function up(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Xn,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const v=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||v===null||v.length===0||r&&!p)r?h(null):c();else{const _=r?0:n,w=_*4;let b=m.clippingState||null;l.value=b,b=h(v,f,w,d);for(let A=0;A!==w;++A)b[A]=e[A];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,v){const y=u!==null?u.length:0;let p=null;if(y!==0){if(p=l.value,v!==!0||p===null){const m=d+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,b=d;w!==y;++w,b+=4)a.copy(u[w]).applyMatrix4(_,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}class eo extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new rc(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new te(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:Pi});r.uniforms.tEquirect.value=e;const a=new C(i,r),o=e.minFilter;return e.minFilter===Zn&&(e.minFilter=Je),new Da(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const nl=256,fp=3,pp=20,mc=256,gc=16,mp=3,gp=new L,vp=new $t;class js{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Da(1,10,null),this._boxMesh=new C(new te(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=gp}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(vp));const p=new Da(n,i,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=v,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nl,xh(t))}_fromTexture(t,e){t.mapping===Ii||t.mapping===ss?this._setSize(t.image.length===0?nl:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=il(t,!1,!1),n=Math.log2(t)-fp;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=il(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ii||t.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=rl()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sl()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_p(),this._integrationMaterial=xp());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gc);for(let a=0;a<=n;a++){const o=js.lodToRoughness(a,n);if(a>n-mp)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(mc*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=yp());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}}function il(s,t,e){return new eo(s,{minFilter:Zn,generateMipmaps:t,type:wn,colorSpace:Ks,depthBuffer:e})}function us(s,t,e){return new di({name:s,uniforms:t,vertexShader:Wt.cube_vert,fragmentShader:e,side:Qe,blending:Pi,depthTest:!1,depthWrite:!1})}function _p(){return us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mc}u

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
	`)}function xp(){return us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gc}},`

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
	`)}function yp(){return us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pp}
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
	`)}function sl(){return us("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rl(){return us("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Mp(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===cr||d===hr)if(t.has(f)){const v=t.get(f).texture;return o(v,f.mapping)}else{const v=f.image;if(v&&v.height>0){const y=new eo(v.height);return y.fromEquirectangularTexture(s,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,v=d===cr||d===hr,y=d===Ii||d===ss;if(v||y){let p=e.get(f);const m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new js(s)),p=v?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{const _=f.image;return v&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new js(s)),p=v?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===cr?f.mapping=Ii:d===hr&&(f.mapping=ss),f}function l(f){let d=0;const v=6;for(let y=0;y<v;y++)f[y]!==void 0&&d++;return d===v}function c(f){const d=f.target;d.removeEventListener("dispose",c);const v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Sp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Li("WebGLRenderer: "+n+" extension not supported."),i}}}function bp(s,t,e,n){const i={},r=new WeakMap,a=new FinalizationRegistry(v=>delete i[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(const p in v.attributes)t.remove(v.attributes[p]);v.removeEventListener("dispose",o),delete i[v.id],a.unregister(v);const y=r.get(v);y&&(t.remove(y),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,y){return i[y.id]!==void 0||(y.addEventListener("dispose",o),i[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(v){const y=v.attributes;for(const p in y)t.update(y[p],s.ARRAY_BUFFER)}function u(v){const y=v.index,p=v.attributes.position;let m=0;if(p===void 0)return;const _=y!==null?y.array.length:p.array.length/3-1,w=p.count>=65535?ic:nc,b=new w(Math.ceil(_/3)*6,1),A=b.array;if(y!==null){const g=y.array;m=y.version;for(let S=0,D=0;S<_;S+=3){const E=g[S+0],P=g[S+1],U=g[S+2];A[D++]=E,A[D++]=P,A[D++]=P,A[D++]=U,A[D++]=U,A[D++]=E}}else{m=p.version;for(let g=0,S=0;g<_;g+=3){const D=g+0,E=g+1,P=g+2;A[S++]=D,A[S++]=E,A[S++]=E,A[S++]=P,A[S++]=P,A[S++]=D}}b.version=m;const T=r.get(v);T&&t.remove(T),r.set(v,b)}function f(v){const y=r.get(v);if(y){const p=v.index;p!==null&&y.version<p.version&&u(v)}else u(v);return r.get(v)}function d(){for(const v in i){const y=i[v].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function wp(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let y=0;for(let p=0;p<d;p++)y+=f[p];e.update(y,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ep(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:ae("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Tp(s,t,e){const n=new WeakMap,i=new Me;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let E=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",E)};var d=E;f!==void 0&&f.texture.dispose();const v=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let b=0;v===!0&&(b=1),y===!0&&(b=2),p===!0&&(b=3);let A=o.attributes.position.count*b,T=1;A>t.maxTextureSize&&(T=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const g=new Float32Array(A*T*4*u),S=new tc(g,A,T,u);S.type=yn,S.needsUpdate=!0;const D=b*4;for(let P=0;P<u;P++){const U=m[P],H=_[P],N=w[P],z=A*T*4*P;for(let O=0;O<U.count;O++){const B=O*D;v===!0&&(i.fromBufferAttribute(U,O),g[z+B+0]=i.x,g[z+B+1]=i.y,g[z+B+2]=i.z,g[z+B+3]=0),y===!0&&(i.fromBufferAttribute(H,O),g[z+B+4]=i.x,g[z+B+5]=i.y,g[z+B+6]=i.z,g[z+B+7]=0),p===!0&&(i.fromBufferAttribute(N,O),g[z+B+8]=i.x,g[z+B+9]=i.y,g[z+B+10]=i.z,g[z+B+11]=N.itemSize===4?i.w:1)}}f={count:u,texture:S,size:new Pt(A,T)},n.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let v=0;for(let p=0;p<c.length;p++)v+=c[p];const y=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(s,"morphTargetBaseInfluence",y),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Ap(s,t,e,n,i){let r=new WeakMap;function a(c){const h=i.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const Rp={[Fl]:"LINEAR_TONE_MAPPING",[kl]:"REINHARD_TONE_MAPPING",[Ol]:"CINEON_TONE_MAPPING",[Fa]:"ACES_FILMIC_TONE_MAPPING",[zl]:"AGX_TONE_MAPPING",[Gl]:"NEUTRAL_TONE_MAPPING",[Bl]:"CUSTOM_TONE_MAPPING"};function Cp(s,t,e,n,i,r){const a=new Sn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Be;h.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ie([0,2,0,0,2,0],2));const u=new dd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new C(h,u),d=new uc(-1,1,1,-1,0,1);let v=null,y=null,p=!1,m,_=null,w=[],b=!1;this.setSize=function(A,T){a.setSize(A,T),o!==null&&o.setSize(A,T),l!==null&&l.setSize(A,T);for(let g=0;g<w.length;g++){const S=w[g];S.setSize&&S.setSize(A,T)}},this.setEffects=function(A){w=A,b=w.length>0&&w[0].isRenderPass===!0;const T=a.width,g=a.height;w.length>0&&o===null&&(o=new Sn(T,g,{type:wn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(T,g,{type:wn,depthBuffer:!1,stencilBuffer:!1}));const S=i===!0&&w.some(D=>D.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Fi(T,g),r===!0&&(c.format=Yn,c.type=Ui)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let D=0;D<w.length;D++){const E=w[D];E.setSize&&E.setSize(T,g),S&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(A,T){if(p||A.toneMapping===In&&w.length===0)return!1;if(_=T,T!==null){const g=T.width,S=T.height;(a.width!==g||a.height!==S)&&this.setSize(g,S)}return b===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=In,!0},this.hasRenderPass=function(){return b},this.end=function(A,T){A.toneMapping=m,p=!0;let g=a,S=o;for(let D=0;D<w.length;D++){const E=w[D];E.enabled!==!1&&(E.render(A,S,g,T),E.needsSwap!==!1&&(g=S,S=S===o?l:o))}if(v!==A.outputColorSpace||y!==A.toneMapping){v=A.outputColorSpace,y=A.toneMapping,u.defines={},jt.getTransfer(v)===de&&(u.defines.SRGB_TRANSFER="");const D=Rp[y];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=g.texture,A.setRenderTarget(_),A.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const vc=new Oe,_c=new Fi(1,1),xc=new ac(1),yc=new tc,Mc=new Ah,Sc=new rc,al=[],ol=[],ll=new Float32Array(16),cl=new Float32Array(9),hl=new Float32Array(4);function zi(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=al[i];if(r===void 0&&(r=new Float32Array(i),al[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ce(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Pe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function nr(s,t){let e=ol[t];e===void 0&&(e=new Int32Array(t),ol[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Pp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Lp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2fv(this.addr,t),Pe(e,t)}}function Dp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;s.uniform3fv(this.addr,t),Pe(e,t)}}function Ip(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4fv(this.addr,t),Pe(e,t)}}function Np(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;hl.set(n),s.uniformMatrix2fv(this.addr,!1,hl),Pe(e,n)}}function Up(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;cl.set(n),s.uniformMatrix3fv(this.addr,!1,cl),Pe(e,n)}}function Fp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;ll.set(n),s.uniformMatrix4fv(this.addr,!1,ll),Pe(e,n)}}function kp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Op(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2iv(this.addr,t),Pe(e,t)}}function Bp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3iv(this.addr,t),Pe(e,t)}}function zp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4iv(this.addr,t),Pe(e,t)}}function Gp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Hp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2uiv(this.addr,t),Pe(e,t)}}function Vp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3uiv(this.addr,t),Pe(e,t)}}function Wp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4uiv(this.addr,t),Pe(e,t)}}function ir(s){return s.version===0&&(s.compareFunction=Ql,s.needsUpdate=!0),s}function $p(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=ir(_c):r=vc,e.setTexture2D(t||r,i)}function Xp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Mc,i)}function qp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ir(xc):r=Sc,e.setTextureCube(t||r,i)}function Zp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||yc,i)}function Yp(s){switch(s){case 5126:return Pp;case 35664:return Lp;case 35665:return Dp;case 35666:return Ip;case 35674:return Np;case 35675:return Up;case 35676:return Fp;case 5124:case 35670:return kp;case 35667:case 35671:return Op;case 35668:case 35672:return Bp;case 35669:case 35673:return zp;case 5125:return Gp;case 36294:return Hp;case 36295:return Vp;case 36296:return Wp;case 35678:case 36198:case 36298:case 36306:case 35682:return $p;case 35679:case 36299:case 36307:return Xp;case 35680:case 36300:case 36308:case 36293:return qp;case 36289:case 36303:case 36311:case 36292:return Zp}}function Kp(s,t){s.uniform1fv(this.addr,t)}function Jp(s,t){const e=zi(t,this.size,2);s.uniform2fv(this.addr,e)}function Qp(s,t){const e=zi(t,this.size,3);s.uniform3fv(this.addr,e)}function jp(s,t){const e=zi(t,this.size,4);s.uniform4fv(this.addr,e)}function tm(s,t){const e=zi(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function em(s,t){const e=zi(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function nm(s,t){const e=zi(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function im(s,t){s.uniform1iv(this.addr,t)}function sm(s,t){s.uniform2iv(this.addr,t)}function rm(s,t){s.uniform3iv(this.addr,t)}function am(s,t){s.uniform4iv(this.addr,t)}function om(s,t){s.uniform1uiv(this.addr,t)}function lm(s,t){s.uniform2uiv(this.addr,t)}function cm(s,t){s.uniform3uiv(this.addr,t)}function hm(s,t){s.uniform4uiv(this.addr,t)}function dm(s,t,e){const n=this.cache,i=t.length,r=nr(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=ir(_c):a=vc;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function um(s,t,e){const n=this.cache,i=t.length,r=nr(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Mc,r[a])}function fm(s,t,e){const n=this.cache,i=t.length,r=nr(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=ir(xc):a=Sc;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function pm(s,t,e){const n=this.cache,i=t.length,r=nr(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||yc,r[a])}function mm(s){switch(s){case 5126:return Kp;case 35664:return Jp;case 35665:return Qp;case 35666:return jp;case 35674:return tm;case 35675:return em;case 35676:return nm;case 5124:case 35670:return im;case 35667:case 35671:return sm;case 35668:case 35672:return rm;case 35669:case 35673:return am;case 5125:return om;case 36294:return lm;case 36295:return cm;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return dm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return pm}}class gm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Yp(e.type)}}class vm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mm(e.type)}}class _m{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const zr=/(\w+)(\])?(\[|\.)?/g;function dl(s,t){s.seq.push(t),s.map[t.id]=t}function xm(s,t,e){const n=s.name,i=n.length;for(zr.lastIndex=0;;){const r=zr.exec(n),a=zr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){dl(e,c===void 0?new gm(o,s,t):new vm(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new _m(o),dl(e,u)),e=u}}}class qs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);xm(o,l,this)}const i=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function ul(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const ym=37297;let Mm=0;function Sm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const fl=new Bt;function bm(s){jt._getMatrix(fl,jt.workingColorSpace,s);const t=`mat3( ${fl.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(s)){case Js:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function pl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Sm(s.getShaderSource(t),o)}else return r}function wm(s,t){const e=bm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Em={[Fl]:"Linear",[kl]:"Reinhard",[Ol]:"Cineon",[Fa]:"ACESFilmic",[zl]:"AgX",[Gl]:"Neutral",[Bl]:"Custom"};function Tm(s,t){const e=Em[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Os=new L;function Am(){jt.getLuminanceCoefficients(Os);const s=Os.x.toFixed(4),t=Os.y.toFixed(4),e=Os.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qi).join(`
`)}function Cm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Pm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Qi(s){return s!==""}function ml(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Lm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Na(s){return s.replace(Lm,Dm)}function Dm(s,t){const e=Wt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Na(e)}const Im=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vl(s){return s.replace(Im,Nm)}function Nm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function _l(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const Um={[Gs]:"SHADOWMAP_TYPE_PCF",[Ji]:"SHADOWMAP_TYPE_VSM"};function Fm(s){return Um[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const km={[ss]:"ENVMAP_MODE_REFRACTION"};function Om(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":km[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Bm={[Ul]:"ENVMAP_BLENDING_MULTIPLY",[nh]:"ENVMAP_BLENDING_MIX",[ih]:"ENVMAP_BLENDING_ADD"};function zm(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Bm[s.combine]||"ENVMAP_BLENDING_NONE"}function Gm(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Fm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Om(e),u=zm(e),f=Rm(e),d=Cm(r),v=i.createProgram();let y,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Qi).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Qi).join(`
`),p.length>0&&(p+=`
`)):(y=[_l(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qi).join(`
`),p=[_l(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==In?"#define TONE_MAPPING":"",e.toneMapping!==In?Wt.tonemapping_pars_fragment:"",e.toneMapping!==In?Tm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,wm("linearToOutputTexel",e.outputColorSpace),Am(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qi).join(`
`)),a=Na(a),a=ml(a,e),a=gl(a,e),o=Na(o),o=ml(o,e),o=gl(o,e),a=vl(a),o=vl(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===wo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=m+y+a,w=m+p+o,b=ul(i,i.VERTEX_SHADER,_),A=ul(i,i.FRAGMENT_SHADER,w);i.attachShader(v,b),i.attachShader(v,A),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(E){if(s.debug.checkShaderErrors){const P=i.getProgramInfoLog(v)||"",U=i.getShaderInfoLog(b)||"",H=i.getShaderInfoLog(A)||"",N=P.trim(),z=U.trim(),O=H.trim();let B=!0,q=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,b,A);else{const G=pl(i,b,"vertex"),K=pl(i,A,"fragment");ae("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+G+`
`+K)}else N!==""?Ft("WebGLProgram: Program Info Log:",N):(z===""||O==="")&&(q=!1);q&&(E.diagnostics={runnable:B,programLog:N,vertexShader:{log:z,prefix:y},fragmentShader:{log:O,prefix:p}})}i.deleteShader(b),i.deleteShader(A),g=new qs(i,v),S=Pm(i,v)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(v,ym)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=A,this}let Hm=0;class Vm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Wm(t),e.set(t,n)),n}}class Wm{constructor(t){this.id=Hm++,this.code=t,this.usedTimes=0}}function $m(s){return s===hi||s===Zs||s===Ys}function Xm(s,t,e,n,i,r){const a=new $a,o=new Vm,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,S,D,E,P,U){const H=E.fog,N=P.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,O=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=t.get(g.envMap||z,O),q=f[g.type];let G=n.precision;g.precision!==null&&(G=n.getMaxPrecision(g.precision),G!==g.precision&&Ft("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead."));const K=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,tt=K!==void 0?K.length:0;let Mt=0;N.morphAttributes.position!==void 0&&(Mt=1),N.morphAttributes.normal!==void 0&&(Mt=2),N.morphAttributes.color!==void 0&&(Mt=3);let wt,Z,lt,xt;if(q){const vt=_n[q];wt=vt.vertexShader,Z=vt.fragmentShader}else{wt=g.vertexShader,Z=g.fragmentShader;const vt=o.getVertexShaderStage(g),he=o.getFragmentShaderStage(g);o.update(g,vt,he),lt=vt.id,xt=he.id}const Dt=s.getRenderTarget(),nt=s.state.buffers.depth.getReversed(),St=P.isInstancedMesh===!0,oe=P.isBatchedMesh===!0,Lt=!!g.map,ee=!!g.matcap,se=!!B,Gt=se&&B.isPMREMTexture===!0,Qt=!!g.aoMap,Se=!!g.lightMap,Ue=!!g.bumpMap&&g.wireframe===!1,pe=!!g.normalMap,tn=!!g.displacementMap,be=!!g.emissiveMap,$e=!!g.metalnessMap,Xe=!!g.roughnessMap,qe=g.anisotropy>0,k=g.clearcoat>0,Te=g.diffuseRoughness>0,ve=g.dispersion>0,_e=g.retroreflectivity>0,gt=g.iridescence>0,Ae=g.sheen>0,Ut=g.transmission>0,kt=qe&&!!g.anisotropyMap,R=k&&!!g.clearcoatMap,x=k&&!!g.clearcoatNormalMap,W=k&&!!g.clearcoatRoughnessMap,st=Te&&!!g.diffuseRoughnessMap,et=gt&&!!g.iridescenceMap,ct=gt&&!!g.iridescenceThicknessMap,pt=Ae&&!!g.sheenColorMap,J=Ae&&!!g.sheenRoughnessMap,Q=!!g.specularMap,dt=!!g.specularColorMap,I=!!g.specularIntensityMap,j=Ut&&!!g.transmissionMap,Y=Ut&&!!g.thicknessMap,ut=!!g.gradientMap,ot=!!g.alphaMap,ht=g.alphaTest>0,It=!!g.alphaHash,Vt=!!g.extensions;let rt=In;g.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(rt=s.toneMapping);const Nt=Gt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ht={shaderID:q,shaderType:g.type,shaderName:g.name,vertexShader:wt,fragmentShader:Z,defines:g.defines,customVertexShaderID:lt,customFragmentShaderID:xt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:oe,batchingColor:oe&&P._colorsTexture!==null,instancing:St,instancingColor:St&&P.instanceColor!==null,instancingMorph:St&&P.morphTexture!==null,outputColorSpace:Dt===null?s.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Lt,matcap:ee,envMap:se,envMapMode:se&&B.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Nt.length-1:null,envMapSize:Gt?Nt[0].width:null,aoMap:Qt,lightMap:Se,bumpMap:Ue,normalMap:pe,displacementMap:tn,emissiveMap:be,normalMapObjectSpace:pe&&g.normalMapType===ah,normalMapTangentSpace:pe&&g.normalMapType===Ca,packedNormalMap:pe&&g.normalMapType===Ca&&$m(g.normalMap.format),metalnessMap:$e,roughnessMap:Xe,anisotropy:qe,anisotropyMap:kt,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:x,clearcoatRoughnessMap:W,diffuseRoughness:Te,diffuseRoughnessMap:st,dispersion:ve,retroreflection:_e,iridescence:gt,iridescenceMap:et,iridescenceThicknessMap:ct,sheen:Ae,sheenColorMap:pt,sheenRoughnessMap:J,specularMap:Q,specularColorMap:dt,specularIntensityMap:I,transmission:Ut,transmissionMap:j,thicknessMap:Y,gradientMap:ut,opaque:g.transparent===!1&&g.blending===ts&&g.alphaToCoverage===!1,alphaMap:ot,alphaTest:ht,alphaHash:It,combine:g.combine,mapUv:Lt&&d(g.map.channel),aoMapUv:Qt&&d(g.aoMap.channel),lightMapUv:Se&&d(g.lightMap.channel),bumpMapUv:Ue&&d(g.bumpMap.channel),normalMapUv:pe&&d(g.normalMap.channel),displacementMapUv:tn&&d(g.displacementMap.channel),emissiveMapUv:be&&d(g.emissiveMap.channel),metalnessMapUv:$e&&d(g.metalnessMap.channel),roughnessMapUv:Xe&&d(g.roughnessMap.channel),anisotropyMapUv:kt&&d(g.anisotropyMap.channel),clearcoatMapUv:R&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(g.sheenRoughnessMap.channel),specularMapUv:Q&&d(g.specularMap.channel),specularColorMapUv:dt&&d(g.specularColorMap.channel),specularIntensityMapUv:I&&d(g.specularIntensityMap.channel),transmissionMapUv:j&&d(g.transmissionMap.channel),thicknessMapUv:Y&&d(g.thicknessMap.channel),alphaMapUv:ot&&d(g.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(pe||qe),vertexNormals:!!N.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(Lt||ot),fog:!!H,useFog:g.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||N.attributes.normal===void 0&&pe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:nt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:Mt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:rt,decodeVideoTexture:Lt&&g.map.isVideoTexture===!0&&jt.getTransfer(g.map.colorSpace)===de,decodeVideoTextureEmissive:be&&g.emissiveMap.isVideoTexture===!0&&jt.getTransfer(g.emissiveMap.colorSpace)===de,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===We,flipSided:g.side===Qe,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Vt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&g.extensions.multiDraw===!0||oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function y(g){const S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(const D in g.defines)S.push(D),S.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(p(S,g),m(S,g),S.push(s.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function p(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function m(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function _(g){const S=f[g.type];let D;if(S){const E=_n[S];D=ld.clone(E.uniforms)}else D=g.uniforms;return D}function w(g,S){let D=h.get(S);return D!==void 0?++D.usedTimes:(D=new Gm(s,S,g,i),c.push(D),h.set(S,D)),D}function b(g){if(--g.usedTimes===0){const S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:y,getUniforms:_,acquireProgram:w,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:T}}function qm(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Zm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function xl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function yl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,v,y,p,m){let _=s[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:v,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:p,group:m},s[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=v,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=p,_.group=m),t++,_}function l(f,d,v,y,p,m,_){_.reversedDepth===!0&&(p=-p);const w=o(f,d,v,y,p,m);v.transmission>0?n.push(w):v.transparent===!0?i.push(w):e.push(w)}function c(f,d,v,y,p,m){const _=o(f,d,v,y,p,m);v.transmission>0?n.unshift(_):v.transparent===!0?i.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||Zm),n.length>1&&n.sort(d||xl),i.length>1&&i.sort(d||xl)}function u(){for(let f=t,d=s.length;f<d;f++){const v=s[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function Ym(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new yl,s.set(n,[a])):i>=r.length?(a=new yl,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Km(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new $t};break;case"SpotLight":e={position:new L,direction:new L,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function Jm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Qm=0;function jm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function t0(s){const t=new Km,e=Jm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const i=new L,r=new ge,a=new ge;function o(c){let h=0,u=0,f=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,v=0,y=0,p=0,m=0,_=0,w=0,b=0,A=0,T=0,g=0,S=0,D=0,E=0;c.sort(jm);for(let U=0,H=c.length;U<H;U++){const N=c[U],z=N.color,O=N.intensity,B=N.distance;let q=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===hi?q=N.shadow.map.texture:q=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=z.r*O,u+=z.g*O,f+=z.b*O;else if(N.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(N.sh.coefficients[G],O);E++}else if(N.isSunLight){const G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const K=N.shadow,tt=e.get(N);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[v]=tt,n.sunShadowMap[v]=q;const Mt=K.getViewportCount();for(let wt=0;wt<Mt;wt++)n.sunShadowMatrix[y+wt]=K.getMatrix(wt),n.sunShadowCascade[y+wt]=K._cascadeData[wt];y+=Mt,v++}n.sun[d]=G,d++}else if(N.isDirectionalLight){const G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const K=N.shadow,tt=e.get(N);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,n.directionalShadow[p]=tt,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=N.shadow.matrix,A++}n.directional[p]=G,p++}else if(N.isSpotLight){const G=t.get(N);G.position.setFromMatrixPosition(N.matrixWorld),G.color.copy(z).multiplyScalar(O),G.distance=B,G.coneCos=Math.cos(N.angle),G.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),G.decay=N.decay,n.spot[_]=G;const K=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,K.updateMatrices(N),N.castShadow&&D++),n.spotLightMatrix[_]=K.matrix,N.castShadow){const tt=e.get(N);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,n.spotShadow[_]=tt,n.spotShadowMap[_]=q,g++}_++}else if(N.isRectAreaLight){const G=t.get(N);G.color.copy(z).multiplyScalar(O),G.halfWidth.set(N.width*.5,0,0),G.halfHeight.set(0,N.height*.5,0),n.rectArea[w]=G,w++}else if(N.isPointLight){const G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),G.distance=N.distance,G.decay=N.decay,N.castShadow){const K=N.shadow,tt=e.get(N);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,tt.shadowCameraNear=K.camera.near,tt.shadowCameraFar=K.camera.far,n.pointShadow[m]=tt,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=N.shadow.matrix,T++}n.point[m]=G,m++}else if(N.isHemisphereLight){const G=t.get(N);G.skyColor.copy(N.color).multiplyScalar(O),G.groundColor.copy(N.groundColor).multiplyScalar(O),n.hemi[b]=G,b++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const P=n.hash;(P.sunLength!==d||P.directionalLength!==p||P.pointLength!==m||P.spotLength!==_||P.rectAreaLength!==w||P.hemiLength!==b||P.numSunShadows!==v||P.numDirectionalShadows!==A||P.numPointShadows!==T||P.numSpotShadows!==g||P.numSpotMaps!==S||P.numLightProbes!==E)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=w,n.point.length=m,n.hemi.length=b,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-D,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=E,P.sunLength=d,P.directionalLength=p,P.pointLength=m,P.spotLength=_,P.rectAreaLength=w,P.hemiLength=b,P.numSunShadows=v,P.numDirectionalShadows=A,P.numPointShadows=T,P.numSpotShadows=g,P.numSpotMaps=S,P.numLightProbes=E,n.version=Qm++)}function l(c,h){let u=0,f=0,d=0,v=0,y=0,p=0;const m=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){const b=c[_];if(b.isSunLight){const A=n.sun[u];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),u++}else if(b.isDirectionalLight){const A=n.directional[f];A.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),f++}else if(b.isSpotLight){const A=n.spot[v];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),v++}else if(b.isRectAreaLight){const A=n.rectArea[y];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){const A=n.point[d];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const A=n.hemi[p];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Ml(s){const t=new t0(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function e0(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new Ml(s),t.set(i,[o])):r>=a.length?(o=new Ml(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const n0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i0=`uniform sampler2D shadow_pass;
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
}`,s0=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],r0=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Sl=new ge,qi=new L,Gr=new L;function a0(s,t,e){let n=new ls;const i=new Pt,r=new Pt,a=new Me,o=new ud,l=new fd,c={},h=e.maxTextureSize,u={[Un]:Qe,[Qe]:Un,[We]:We},f=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:n0,fragmentShader:i0}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const v=new Be;v.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new C(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let m=this.type;this.render=function(T,g,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Dl&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gs);const D=s.getRenderTarget(),E=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Pi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const H=m!==this.type;H&&g.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(z=>z.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,z=T.length;N<z;N++){const O=T[N],B=O.shadow;if(B===void 0){Ft("WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const q=B.getFrameExtents();i.multiply(q),r.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/q.x),i.x=r.x*q.x,B.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/q.y),i.y=r.y*q.y,B.mapSize.y=r.y));const G=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||H===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ji){if(O.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Sn(i.x,i.y,{format:hi,type:wn,minFilter:Je,magFilter:Je,generateMipmaps:!1}),B.map.texture.name=O.name+".shadowMap",B.map.depthTexture=new Fi(i.x,i.y,yn),B.map.depthTexture.name=O.name+".shadowMapDepth",B.map.depthTexture.format=Jn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ke,B.map.depthTexture.magFilter=ke}else O.isPointLight?(B.map=new eo(i.x),B.map.depthTexture=new ac(i.x,bn)):(B.map=new Sn(i.x,i.y),B.map.depthTexture=new Fi(i.x,i.y,bn)),B.map.depthTexture.name=O.name+".shadowMap",B.map.depthTexture.format=Jn,this.type===Gs?(B.map.depthTexture.compareFunction=G?Jl:Kl,B.map.depthTexture.minFilter=Je,B.map.depthTexture.magFilter=Je):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ke,B.map.depthTexture.magFilter=ke);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);const K=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();O.isPointLight!==!0&&B.updateMatrices(O,S);const tt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let Mt=0;Mt<K;Mt++){const wt=B.getCamera(Mt);if(O.isPointLight){const Z=B.camera,lt=B.matrix,xt=O.distance||Z.far;xt!==Z.far&&(Z.far=xt,Z.updateProjectionMatrix()),qi.setFromMatrixPosition(O.matrixWorld),Z.position.copy(qi),Gr.copy(Z.position),Gr.add(s0[Mt]),Z.up.copy(r0[Mt]),Z.lookAt(Gr),Z.updateMatrixWorld(),lt.makeTranslation(-qi.x,-qi.y,-qi.z),Sl.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Sl,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,Mt),s.clear();else{Mt===0&&(s.setRenderTarget(B.map),s.clear());const Z=B.getViewport(Mt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(a)}n=B.getFrustum(Mt),b(g,S,wt,O,tt,this.type)}B.isPointLightShadow!==!0&&this.type===Ji&&_(B,S),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(D,E,P)};function _(T,g){const S=t.update(y);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Sn(i.x,i.y,{format:hi,type:wn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(g,null,S,f,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(g,null,S,d,y,null)}function w(T,g,S,D){let E=null;const P=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)E=P;else if(E=S.isPointLight===!0?l:o,s.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const U=E.uuid,H=g.uuid;let N=c[U];N===void 0&&(N={},c[U]=N);let z=N[H];z===void 0&&(z=E.clone(),N[H]=z,g.addEventListener("dispose",A)),E=z}if(E.visible=g.visible,E.wireframe=g.wireframe,D===Ji?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:u[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const U=s.properties.get(E);U.light=S}return E}function b(T,g,S,D,E,P){if(T.visible===!1)return;if(T.layers.test(E)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===Ji)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const N=t.update(T),z=T.material;if(Array.isArray(z)){const O=N.groups;for(let B=0,q=O.length;B<q;B++){const G=O[B],K=z[G.materialIndex];if(K&&K.visible){const tt=w(T,K,D,P);T.onBeforeShadow(s,T,g,S,N,tt,G),s.renderBufferDirect(S,null,N,tt,T,G),T.onAfterShadow(s,T,g,S,N,tt,G)}}}else if(z.visible){const O=w(T,z,D,P);T.onBeforeShadow(s,T,g,S,N,O,null),s.renderBufferDirect(S,null,N,O,T,null),T.onAfterShadow(s,T,g,S,N,O,null)}}const H=T.children;for(let N=0,z=H.length;N<z;N++)b(H[N],g,S,D,E,P)}function A(T){T.target.removeEventListener("dispose",A);for(const S in c){const D=c[S],E=T.target.uuid;E in D&&(D[E].dispose(),delete D[E])}}}function o0(s,t){function e(){let I=!1;const j=new Me;let Y=null;const ut=new Me(0,0,0,0);return{setMask:function(ot){Y!==ot&&!I&&(s.colorMask(ot,ot,ot,ot),Y=ot)},setLocked:function(ot){I=ot},setClear:function(ot,ht,It,Vt,rt){rt===!0&&(ot*=Vt,ht*=Vt,It*=Vt),j.set(ot,ht,It,Vt),ut.equals(j)===!1&&(s.clearColor(ot,ht,It,Vt),ut.copy(j))},reset:function(){I=!1,Y=null,ut.set(-1,0,0,0)}}}function n(){let I=!1,j=!1,Y=null,ut=null,ot=null;return{setReversed:function(ht){if(j!==ht){const It=t.get("EXT_clip_control");ht?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),j=ht;const Vt=ot;ot=null,this.setClear(Vt)}},getReversed:function(){return j},setTest:function(ht){ht?nt(s.DEPTH_TEST):St(s.DEPTH_TEST)},setMask:function(ht){Y!==ht&&!I&&(s.depthMask(ht),Y=ht)},setFunc:function(ht){if(j&&(ht=vh[ht]),ut!==ht){switch(ht){case $r:s.depthFunc(s.NEVER);break;case Xr:s.depthFunc(s.ALWAYS);break;case qr:s.depthFunc(s.LESS);break;case is:s.depthFunc(s.LEQUAL);break;case Zr:s.depthFunc(s.EQUAL);break;case Yr:s.depthFunc(s.GEQUAL);break;case Kr:s.depthFunc(s.GREATER);break;case Jr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ut=ht}},setLocked:function(ht){I=ht},setClear:function(ht){ot!==ht&&(ot=ht,j&&(ht=1-ht),s.clearDepth(ht))},reset:function(){I=!1,Y=null,ut=null,ot=null,j=!1}}}function i(){let I=!1,j=null,Y=null,ut=null,ot=null,ht=null,It=null,Vt=null,rt=null;return{setTest:function(Nt){I||(Nt?nt(s.STENCIL_TEST):St(s.STENCIL_TEST))},setMask:function(Nt){j!==Nt&&!I&&(s.stencilMask(Nt),j=Nt)},setFunc:function(Nt,Ht,vt){(Y!==Nt||ut!==Ht||ot!==vt)&&(s.stencilFunc(Nt,Ht,vt),Y=Nt,ut=Ht,ot=vt)},setOp:function(Nt,Ht,vt){(ht!==Nt||It!==Ht||Vt!==vt)&&(s.stencilOp(Nt,Ht,vt),ht=Nt,It=Ht,Vt=vt)},setLocked:function(Nt){I=Nt},setClear:function(Nt){rt!==Nt&&(s.clearStencil(Nt),rt=Nt)},reset:function(){I=!1,j=null,Y=null,ut=null,ot=null,ht=null,It=null,Vt=null,rt=null}}}const r=new e,a=new n,o=new i;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,v=[],y=null,p=!1,m=null,_=null,w=null,b=null,A=null,T=null,g=null,S=new $t(0,0,0),D=0,E=!1,P=null,U=null,H=null,N=null,z=null;const O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,q=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=q>=2);let K=null,tt={};const Mt=s.getParameter(s.SCISSOR_BOX),wt=s.getParameter(s.VIEWPORT),Z=new Me().fromArray(Mt),lt=new Me().fromArray(wt);function xt(I,j,Y,ut){const ot=new Uint8Array(4),ht=s.createTexture();s.bindTexture(I,ht),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let It=0;It<Y;It++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,ut,0,s.RGBA,s.UNSIGNED_BYTE,ot):s.texImage2D(j+It,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ot);return ht}const Dt={};Dt[s.TEXTURE_2D]=xt(s.TEXTURE_2D,s.TEXTURE_2D,1),Dt[s.TEXTURE_CUBE_MAP]=xt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[s.TEXTURE_2D_ARRAY]=xt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Dt[s.TEXTURE_3D]=xt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(s.DEPTH_TEST),a.setFunc(is),Ue(!1),pe(yo),nt(s.CULL_FACE),Qt(Pi);function nt(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function St(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function oe(I,j){return f[I]!==j?(s.bindFramebuffer(I,j),f[I]=j,I===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=j),I===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=j),!0):!1}function Lt(I,j){let Y=v,ut=!1;if(I){Y=d.get(j),Y===void 0&&(Y=[],d.set(j,Y));const ot=I.textures;if(Y.length!==ot.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,It=ot.length;ht<It;ht++)Y[ht]=s.COLOR_ATTACHMENT0+ht;Y.length=ot.length,ut=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,ut=!0);ut&&s.drawBuffers(Y)}function ee(I){return y!==I?(s.useProgram(I),y=I,!0):!1}const se={[Ai]:s.FUNC_ADD,[Bc]:s.FUNC_SUBTRACT,[zc]:s.FUNC_REVERSE_SUBTRACT};se[Gc]=s.MIN,se[Hc]=s.MAX;const Gt={[Vc]:s.ZERO,[Wc]:s.ONE,[$c]:s.SRC_COLOR,[Il]:s.SRC_ALPHA,[Jc]:s.SRC_ALPHA_SATURATE,[Yc]:s.DST_COLOR,[qc]:s.DST_ALPHA,[Xc]:s.ONE_MINUS_SRC_COLOR,[Nl]:s.ONE_MINUS_SRC_ALPHA,[Kc]:s.ONE_MINUS_DST_COLOR,[Zc]:s.ONE_MINUS_DST_ALPHA,[Qc]:s.CONSTANT_COLOR,[jc]:s.ONE_MINUS_CONSTANT_COLOR,[th]:s.CONSTANT_ALPHA,[eh]:s.ONE_MINUS_CONSTANT_ALPHA};function Qt(I,j,Y,ut,ot,ht,It,Vt,rt,Nt){if(I===Pi){p===!0&&(St(s.BLEND),p=!1);return}if(p===!1&&(nt(s.BLEND),p=!0),I!==Oc){if(I!==m||Nt!==E){if((_!==Ai||A!==Ai)&&(s.blendEquation(s.FUNC_ADD),_=Ai,A=Ai),Nt)switch(I){case ts:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mo:s.blendFunc(s.ONE,s.ONE);break;case So:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bo:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ae("WebGLState: Invalid blending: ",I);break}else switch(I){case ts:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case So:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bo:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",I);break}w=null,b=null,T=null,g=null,S.set(0,0,0),D=0,m=I,E=Nt}return}ot=ot||j,ht=ht||Y,It=It||ut,(j!==_||ot!==A)&&(s.blendEquationSeparate(se[j],se[ot]),_=j,A=ot),(Y!==w||ut!==b||ht!==T||It!==g)&&(s.blendFuncSeparate(Gt[Y],Gt[ut],Gt[ht],Gt[It]),w=Y,b=ut,T=ht,g=It),(Vt.equals(S)===!1||rt!==D)&&(s.blendColor(Vt.r,Vt.g,Vt.b,rt),S.copy(Vt),D=rt),m=I,E=!1}function Se(I,j){I.side===We?St(s.CULL_FACE):nt(s.CULL_FACE);let Y=I.side===Qe;j&&(Y=!Y),Ue(Y),I.blending===ts&&I.transparent===!1?Qt(Pi):Qt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const ut=I.stencilWrite;o.setTest(ut),ut&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),be(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?nt(s.SAMPLE_ALPHA_TO_COVERAGE):St(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(I){P!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),P=I)}function pe(I){I!==Fc?(nt(s.CULL_FACE),I!==U&&(I===yo?s.cullFace(s.BACK):I===kc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):St(s.CULL_FACE),U=I}function tn(I){I!==H&&(B&&s.lineWidth(I),H=I)}function be(I,j,Y){I?(nt(s.POLYGON_OFFSET_FILL),(N!==j||z!==Y)&&(N=j,z=Y,a.getReversed()&&(j=-j,Y=-Y),s.polygonOffset(j,Y))):St(s.POLYGON_OFFSET_FILL)}function $e(I){I?nt(s.SCISSOR_TEST):St(s.SCISSOR_TEST)}function Xe(I){I===void 0&&(I=s.TEXTURE0+O-1),K!==I&&(s.activeTexture(I),K=I)}function qe(I,j,Y){Y===void 0&&(K===null?Y=s.TEXTURE0+O-1:Y=K);let ut=tt[Y];ut===void 0&&(ut={type:void 0,texture:void 0},tt[Y]=ut),(ut.type!==I||ut.texture!==j)&&(K!==Y&&(s.activeTexture(Y),K=Y),s.bindTexture(I,j||Dt[I]),ut.type=I,ut.texture=j)}function k(){const I=tt[K];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Te(){try{s.compressedTexImage2D(...arguments)}catch(I){ae("WebGLState:",I)}}function ve(){try{s.compressedTexImage3D(...arguments)}catch(I){ae("WebGLState:",I)}}function _e(){try{s.texSubImage2D(...arguments)}catch(I){ae("WebGLState:",I)}}function gt(){try{s.texSubImage3D(...arguments)}catch(I){ae("WebGLState:",I)}}function Ae(){try{s.compressedTexSubImage2D(...arguments)}catch(I){ae("WebGLState:",I)}}function Ut(){try{s.compressedTexSubImage3D(...arguments)}catch(I){ae("WebGLState:",I)}}function kt(){try{s.texStorage2D(...arguments)}catch(I){ae("WebGLState:",I)}}function R(){try{s.texStorage3D(...arguments)}catch(I){ae("WebGLState:",I)}}function x(){try{s.texImage2D(...arguments)}catch(I){ae("WebGLState:",I)}}function W(){try{s.texImage3D(...arguments)}catch(I){ae("WebGLState:",I)}}function st(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function et(I,j){u[I]!==j&&(s.pixelStorei(I,j),u[I]=j)}function ct(I){Z.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function pt(I){lt.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),lt.copy(I))}function J(I,j){let Y=c.get(j);Y===void 0&&(Y=new WeakMap,c.set(j,Y));let ut=Y.get(I);ut===void 0&&(ut=s.getUniformBlockIndex(j,I.name),s.uniformBlockBinding(j,ut,ut),Y.set(I,ut))}function Q(I,j,Y){const ot=c.get(j).get(I);l[ot]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,ot,Y),l[ot]=Y)}function dt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,tt={},f={},l={},d=new WeakMap,v=[],y=null,p=!1,m=null,_=null,w=null,b=null,A=null,T=null,g=null,S=new $t(0,0,0),D=0,E=!1,P=null,U=null,H=null,N=null,z=null,Z.set(0,0,s.canvas.width,s.canvas.height),lt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:nt,disable:St,bindFramebuffer:oe,drawBuffers:Lt,useProgram:ee,setBlending:Qt,setMaterial:Se,setFlipSided:Ue,setCullFace:pe,setLineWidth:tn,setPolygonOffset:be,setScissorTest:$e,activeTexture:Xe,bindTexture:qe,unbindTexture:k,compressedTexImage2D:Te,compressedTexImage3D:ve,texImage2D:x,texImage3D:W,pixelStorei:et,getParameter:st,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:kt,texStorage3D:R,texSubImage2D:_e,texSubImage3D:gt,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Ut,scissor:ct,viewport:pt,reset:dt}}function l0(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap,u=new Set;let f;const d=new WeakMap,v=new Set,y=new FinalizationRegistry(R=>v.delete(R));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,x){return p?new OffscreenCanvas(R,x):os("canvas")}function _(R,x,W){let st=1;const et=kt(R);if((et.width>W||et.height>W)&&(st=W/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ct=Math.floor(st*et.width),pt=Math.floor(st*et.height);f===void 0&&(f=m(ct,pt));const J=x?m(ct,pt):f;return J.width=ct,J.height=pt,J.getContext("2d").drawImage(R,0,0,ct,pt),Ft("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ct+"x"+pt+")."),J}else return"data"in R&&Ft("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function w(R){return R.generateMipmaps}function b(R){s.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(R,x,W,st,et,ct=!1){if(R!==null){if(s[R]!==void 0)return s[R];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pt;st&&(pt=t.get("EXT_texture_norm16"),pt||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=x;if(x===s.RED&&(W===s.FLOAT&&(J=s.R32F),W===s.HALF_FLOAT&&(J=s.R16F),W===s.UNSIGNED_BYTE&&(J=s.R8),W===s.UNSIGNED_SHORT&&pt&&(J=pt.R16_EXT),W===s.SHORT&&pt&&(J=pt.R16_SNORM_EXT)),x===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.R8UI),W===s.UNSIGNED_SHORT&&(J=s.R16UI),W===s.UNSIGNED_INT&&(J=s.R32UI),W===s.BYTE&&(J=s.R8I),W===s.SHORT&&(J=s.R16I),W===s.INT&&(J=s.R32I)),x===s.RG&&(W===s.FLOAT&&(J=s.RG32F),W===s.HALF_FLOAT&&(J=s.RG16F),W===s.UNSIGNED_BYTE&&(J=s.RG8),W===s.UNSIGNED_SHORT&&pt&&(J=pt.RG16_EXT),W===s.SHORT&&pt&&(J=pt.RG16_SNORM_EXT)),x===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RG8UI),W===s.UNSIGNED_SHORT&&(J=s.RG16UI),W===s.UNSIGNED_INT&&(J=s.RG32UI),W===s.BYTE&&(J=s.RG8I),W===s.SHORT&&(J=s.RG16I),W===s.INT&&(J=s.RG32I)),x===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RGB8UI),W===s.UNSIGNED_SHORT&&(J=s.RGB16UI),W===s.UNSIGNED_INT&&(J=s.RGB32UI),W===s.BYTE&&(J=s.RGB8I),W===s.SHORT&&(J=s.RGB16I),W===s.INT&&(J=s.RGB32I)),x===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),W===s.UNSIGNED_INT&&(J=s.RGBA32UI),W===s.BYTE&&(J=s.RGBA8I),W===s.SHORT&&(J=s.RGBA16I),W===s.INT&&(J=s.RGBA32I)),x===s.RGB&&(W===s.UNSIGNED_SHORT&&pt&&(J=pt.RGB16_EXT),W===s.SHORT&&pt&&(J=pt.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),x===s.RGBA){const Q=ct?Js:jt.getTransfer(et);W===s.FLOAT&&(J=s.RGBA32F),W===s.HALF_FLOAT&&(J=s.RGBA16F),W===s.UNSIGNED_BYTE&&(J=Q===de?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&pt&&(J=pt.RGBA16_EXT),W===s.SHORT&&pt&&(J=pt.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function g(R,x){let W;return R?x===null||x===bn||x===Ui?W=s.DEPTH24_STENCIL8:x===yn?W=s.DEPTH32F_STENCIL8:x===rs&&(W=s.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===bn||x===Ui?W=s.DEPTH_COMPONENT24:x===yn?W=s.DEPTH_COMPONENT32F:x===rs&&(W=s.DEPTH_COMPONENT16),W}function S(R,x){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==ke&&R.minFilter!==Je?Math.log2(Math.max(x.width,x.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?x.mipmaps.length:1}function D(R){const x=new WeakRef(R);n.get(R).__ref=x,v.add(x),y.register(R,x,x)}function E(R){const x=n.get(R).__ref;x!==void 0&&(v.delete(x),y.unregister(x))}function P(R){H(R.target)}function U(R){N(R.target)}function H(R){R.removeEventListener("dispose",P),E(R),O(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function N(R){R.removeEventListener("dispose",U),E(R),q(R)}function z(){for(const R of v){const x=R.deref();x!==void 0&&(x.isRenderTarget===!0?N(x):H(x))}v.clear(),u.clear()}function O(R){const x=n.get(R);if(x.__webglInit===void 0)return;const W=R.source,st=d.get(W);if(st){const et=st[x.__cacheKey];et.usedTimes--,et.usedTimes===0&&B(R),Object.keys(st).length===0&&d.delete(W)}n.remove(R)}function B(R){const x=n.get(R);s.deleteTexture(x.__webglTexture);const W=R.source,st=d.get(W);delete st[x.__cacheKey],a.memory.textures--}function q(R){const x=n.get(R);x.__depthDisposeCallback&&x.__depthDisposeCallback();const W=R.depthTexture;if(W&&W.renderTarget===R&&H(W),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(x.__webglFramebuffer[et]))for(let ct=0;ct<x.__webglFramebuffer[et].length;ct++)s.deleteFramebuffer(x.__webglFramebuffer[et][ct]);else s.deleteFramebuffer(x.__webglFramebuffer[et]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[et])}else{if(Array.isArray(x.__webglFramebuffer))for(let et=0;et<x.__webglFramebuffer.length;et++)s.deleteFramebuffer(x.__webglFramebuffer[et]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let et=0;et<x.__webglColorRenderbuffer.length;et++)x.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[et]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const st=R.textures;for(let et=0,ct=st.length;et<ct;et++){const pt=n.get(st[et]);pt.__webglTexture&&(s.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(st[et])}n.remove(R)}let G=0;function K(){G=0}function tt(){return G}function Mt(R){G=R}function wt(){const R=G;return R>=i.maxTextures&&Ft("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,R}function Z(R){const x=[];return x.push(R.wrapS),x.push(R.wrapT),x.push(R.wrapR||0),x.push(R.magFilter),x.push(R.minFilter),x.push(R.anisotropy),x.push(R.internalFormat),x.push(R.format),x.push(R.type),x.push(R.generateMipmaps),x.push(R.mipmapsAutoUpdate),x.push(R.premultiplyAlpha),x.push(R.flipY),x.push(R.unpackAlignment),x.push(R.colorSpace),x.join()}function lt(R,x){const W=n.get(R);if(R.isVideoTexture&&Ae(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){const st=R.image;if(st===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(W,R,x);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+x)}function xt(R,x){const W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Se(W,R,x);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+x)}function Dt(R,x){const W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Se(W,R,x);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+x)}function nt(R,x){const W=n.get(R);if(R.version>0&&W.__version!==R.version){Ue(W,R,x);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+x)}const St={[Ni]:s.REPEAT,[Dn]:s.CLAMP_TO_EDGE,[Qr]:s.MIRRORED_REPEAT},oe={[ke]:s.NEAREST,[sh]:s.NEAREST_MIPMAP_NEAREST,[ms]:s.NEAREST_MIPMAP_LINEAR,[Je]:s.LINEAR,[dr]:s.LINEAR_MIPMAP_NEAREST,[Zn]:s.LINEAR_MIPMAP_LINEAR},Lt={[lh]:s.NEVER,[Ql]:s.ALWAYS,[ch]:s.LESS,[Kl]:s.LEQUAL,[hh]:s.EQUAL,[Jl]:s.GEQUAL,[dh]:s.GREATER,[uh]:s.NOTEQUAL};function ee(R,x){if(x.type===yn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Je||x.magFilter===dr||x.magFilter===ms||x.magFilter===Zn||x.minFilter===Je||x.minFilter===dr||x.minFilter===ms||x.minFilter===Zn)&&Ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,St[x.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,St[x.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,St[x.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,oe[x.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,oe[x.minFilter]),x.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Lt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ke||x.minFilter!==ms&&x.minFilter!==Zn||x.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function se(R,x){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,x.addEventListener("dispose",P),D(x));const st=x.source;let et=d.get(st);et===void 0&&(et={},d.set(st,et));const ct=Z(x);if(ct!==R.__cacheKey){et[ct]===void 0&&(et[ct]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),et[ct].usedTimes++;const pt=et[R.__cacheKey];pt!==void 0&&(et[R.__cacheKey].usedTimes--,pt.usedTimes===0&&B(x)),R.__cacheKey=ct,R.__webglTexture=et[ct].texture}return W}function Gt(R,x,W){return Math.floor(Math.floor(R/W)/x)}function Qt(R,x,W,st){const ct=R.updateRanges;if(ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,x.width,x.height,W,st,x.data);else{ct.sort((I,j)=>I.start-j.start);let pt=0;for(let I=1;I<ct.length;I++){const j=ct[pt],Y=ct[I],ut=j.start+j.count,ot=Gt(Y.start,x.width,4),ht=Gt(j.start,x.width,4);Y.start<=ut+1&&ot===ht&&Gt(Y.start+Y.count-1,x.width,4)===ot?j.count=Math.max(j.count,Y.start+Y.count-j.start):(++pt,ct[pt]=Y)}ct.length=pt+1;const J=e.getParameter(s.UNPACK_ROW_LENGTH),Q=e.getParameter(s.UNPACK_SKIP_PIXELS),dt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,x.width);for(let I=0,j=ct.length;I<j;I++){const Y=ct[I],ut=Math.floor(Y.start/4),ot=Math.ceil(Y.count/4),ht=ut%x.width,It=Math.floor(ut/x.width),Vt=ot,rt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(s.UNPACK_SKIP_ROWS,It),e.texSubImage2D(s.TEXTURE_2D,0,ht,It,Vt,rt,W,st,x.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,J),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,dt)}}function Se(R,x,W){let st=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(st=s.TEXTURE_3D);const et=se(R,x),ct=x.source;e.bindTexture(st,R.__webglTexture,s.TEXTURE0+W);const pt=n.get(ct);if(ct.version!==pt.__version||et===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const rt=jt.getPrimaries(jt.workingColorSpace),Nt=x.colorSpace===qn?null:jt.getPrimaries(x.colorSpace),Ht=x.colorSpace===qn||rt===Nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment);let Q=_(x.image,!1,i.maxTextureSize);Q=Ut(x,Q);const dt=r.convert(x.format,x.colorSpace),I=r.convert(x.type);let j=T(x.internalFormat,dt,I,x.normalized,x.colorSpace,x.isVideoTexture);ee(st,x);let Y;const ut=x.mipmaps,ot=x.isVideoTexture!==!0,ht=pt.__version===void 0||et===!0,It=ct.dataReady,Vt=S(x,Q);if(x.isDepthTexture)j=g(x.format===Yn,x.type),ht&&(ot?e.texStorage2D(s.TEXTURE_2D,1,j,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,j,Q.width,Q.height,0,dt,I,null));else if(x.isDataTexture)if(ut.length>0){ot&&ht&&e.texStorage2D(s.TEXTURE_2D,Vt,j,ut[0].width,ut[0].height);for(let rt=0,Nt=ut.length;rt<Nt;rt++)Y=ut[rt],ot?It&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,Y.width,Y.height,dt,I,Y.data):e.texImage2D(s.TEXTURE_2D,rt,j,Y.width,Y.height,0,dt,I,Y.data);x.generateMipmaps=!1}else ot?(ht&&e.texStorage2D(s.TEXTURE_2D,Vt,j,Q.width,Q.height),It&&Qt(x,Q,dt,I)):e.texImage2D(s.TEXTURE_2D,0,j,Q.width,Q.height,0,dt,I,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ot&&ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,j,ut[0].width,ut[0].height,Q.depth);for(let rt=0,Nt=ut.length;rt<Nt;rt++)if(Y=ut[rt],x.format!==Mn)if(dt!==null)if(ot){if(It)if(x.layerUpdates.size>0){const Ht=el(Y.width,Y.height,x.format,x.type);for(const vt of x.layerUpdates){const he=Y.data.subarray(vt*Ht/Y.data.BYTES_PER_ELEMENT,(vt+1)*Ht/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,vt,Y.width,Y.height,1,dt,he)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,Q.depth,dt,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,rt,j,Y.width,Y.height,Q.depth,0,Y.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?It&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,Q.depth,dt,I,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,rt,j,Y.width,Y.height,Q.depth,0,dt,I,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ot&&ht&&e.texStorage2D(s.TEXTURE_2D,Vt,j,ut[0].width,ut[0].height);for(let rt=0,Nt=ut.length;rt<Nt;rt++)Y=ut[rt],x.format!==Mn?dt!==null?ot?It&&e.compressedTexSubImage2D(s.TEXTURE_2D,rt,0,0,Y.width,Y.height,dt,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,rt,j,Y.width,Y.height,0,Y.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?It&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,Y.width,Y.height,dt,I,Y.data):e.texImage2D(s.TEXTURE_2D,rt,j,Y.width,Y.height,0,dt,I,Y.data)}else if(x.isDataArrayTexture)if(ot){if(ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,j,Q.width,Q.height,Q.depth),It)if(x.layerUpdates.size>0){const rt=el(Q.width,Q.height,x.format,x.type);for(const Nt of x.layerUpdates){const Ht=Q.data.subarray(Nt*rt/Q.data.BYTES_PER_ELEMENT,(Nt+1)*rt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Nt,Q.width,Q.height,1,dt,I,Ht)}x.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,dt,I,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,j,Q.width,Q.height,Q.depth,0,dt,I,Q.data);else if(x.isData3DTexture)ot?(ht&&e.texStorage3D(s.TEXTURE_3D,Vt,j,Q.width,Q.height,Q.depth),It&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,dt,I,Q.data)):e.texImage3D(s.TEXTURE_3D,0,j,Q.width,Q.height,Q.depth,0,dt,I,Q.data);else if(x.isFramebufferTexture){if(ht)if(ot)e.texStorage2D(s.TEXTURE_2D,Vt,j,Q.width,Q.height);else{let rt=Q.width,Nt=Q.height;for(let Ht=0;Ht<Vt;Ht++)e.texImage2D(s.TEXTURE_2D,Ht,j,rt,Nt,0,dt,I,null),rt>>=1,Nt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in s){const rt=s.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),Q.parentNode!==rt){rt.appendChild(Q),u.add(x),rt.onpaint=Nt=>{const Ht=Nt.changedElements;for(const vt of u)Ht.includes(vt.image)&&(vt.needsUpdate=!0)},rt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Q);else{const Ht=s.RGBA,vt=s.RGBA,he=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ht,vt,he,Q)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ut.length>0){if(ot&&ht){const rt=kt(ut[0]);e.texStorage2D(s.TEXTURE_2D,Vt,j,rt.width,rt.height)}for(let rt=0,Nt=ut.length;rt<Nt;rt++)Y=ut[rt],ot?It&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,dt,I,Y):e.texImage2D(s.TEXTURE_2D,rt,j,dt,I,Y);x.generateMipmaps=!1}else if(ot){if(ht){const rt=kt(Q);e.texStorage2D(s.TEXTURE_2D,Vt,j,rt.width,rt.height)}It&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,I,Q)}else e.texImage2D(s.TEXTURE_2D,0,j,dt,I,Q);w(x)&&x.mipmapsAutoUpdate===!0&&b(st),pt.__version=ct.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function Ue(R,x,W){if(x.image.length!==6)return;const st=se(R,x),et=x.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+W);const ct=n.get(et);if(et.version!==ct.__version||st===!0){e.activeTexture(s.TEXTURE0+W);const pt=jt.getPrimaries(jt.workingColorSpace),J=x.colorSpace===qn?null:jt.getPrimaries(x.colorSpace),Q=x.colorSpace===qn||pt===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const dt=x.isCompressedTexture||x.image[0].isCompressedTexture,I=x.image[0]&&x.image[0].isDataTexture,j=[];for(let vt=0;vt<6;vt++)!dt&&!I?j[vt]=_(x.image[vt],!0,i.maxCubemapSize):j[vt]=I?x.image[vt].image:x.image[vt],j[vt]=Ut(x,j[vt]);const Y=j[0],ut=r.convert(x.format,x.colorSpace),ot=r.convert(x.type);let ht=T(x.internalFormat,ut,ot,x.normalized,x.colorSpace);const It=x.isVideoTexture!==!0,Vt=ct.__version===void 0||st===!0,rt=et.dataReady;let Nt=S(x,Y);ee(s.TEXTURE_CUBE_MAP,x);let Ht;if(x.isDepthTexture){if(ht=g(x.format===Yn,x.type),Vt)if(It)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ht,Y.width,Y.height);else for(let vt=0;vt<6;vt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ht,Y.width,Y.height,0,ut,ot,null)}else if(dt){It&&Vt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Nt,ht,Y.width,Y.height);for(let vt=0;vt<6;vt++){Ht=j[vt].mipmaps;for(let he=0;he<Ht.length;he++){const Le=Ht[he];x.format!==Mn?ut!==null?It?rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he,0,0,Le.width,Le.height,ut,Le.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he,ht,Le.width,Le.height,0,Le.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he,0,0,Le.width,Le.height,ut,ot,Le.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he,ht,Le.width,Le.height,0,ut,ot,Le.data)}}}else{if(Ht=x.mipmaps,It&&Vt){Ht.length>0&&Nt++;const vt=kt(j[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Nt,ht,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(I){It?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,j[vt].width,j[vt].height,ut,ot,j[vt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ht,j[vt].width,j[vt].height,0,ut,ot,j[vt].data);for(let he=0;he<Ht.length;he++){const kn=Ht[he].image[vt].image;It?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he+1,0,0,kn.width,kn.height,ut,ot,kn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he+1,ht,kn.width,kn.height,0,ut,ot,kn.data)}}else{It?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ut,ot,j[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ht,ut,ot,j[vt]);for(let he=0;he<Ht.length;he++){const Le=Ht[he];It?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he+1,0,0,ut,ot,Le.image[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,he+1,ht,ut,ot,Le.image[vt])}}}w(x)&&x.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),ct.__version=et.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function pe(R,x,W,st,et,ct){const pt=r.convert(W.format,W.colorSpace),J=r.convert(W.type),Q=T(W.internalFormat,pt,J,W.normalized,W.colorSpace),dt=n.get(x),I=n.get(W);if(I.__renderTarget=x,!dt.__hasExternalTextures){const j=Math.max(1,x.width>>ct),Y=Math.max(1,x.height>>ct);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,ct,Q,j,Y,x.depth,0,pt,J,null):e.texImage2D(et,ct,Q,j,Y,0,pt,J,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),gt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,et,I.__webglTexture,0,_e(x)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,et,I.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function tn(R,x,W){if(s.bindRenderbuffer(s.RENDERBUFFER,R),x.depthBuffer){const st=x.depthTexture,et=st&&st.isDepthTexture?st.type:null,ct=g(x.stencilBuffer,et),pt=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;gt(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e(x),ct,x.width,x.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e(x),ct,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,ct,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,pt,s.RENDERBUFFER,R)}else{const st=x.textures;for(let et=0;et<st.length;et++){const ct=st[et],pt=r.convert(ct.format,ct.colorSpace),J=r.convert(ct.type),Q=T(ct.internalFormat,pt,J,ct.normalized,ct.colorSpace);gt(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e(x),Q,x.width,x.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e(x),Q,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,Q,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function be(R,x,W){const st=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const et=n.get(x.depthTexture);et.__renderTarget=x;const ct=st?x.depthTexture.image[0]:x.depthTexture.image;(!et.__webglTexture||ct.width!==x.width||ct.height!==x.height)&&(ct.width=x.width,ct.height=x.height,x.depthTexture.needsUpdate=!0),st?nt(x.depthTexture,0):lt(x.depthTexture,0);const pt=et.__webglTexture,J=_e(x),Q=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,dt=x.depthTexture.format===Yn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(x.depthTexture.format===Jn)gt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,Q,pt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,dt,Q,pt,0);else if(x.depthTexture.format===Yn)gt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,Q,pt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,dt,Q,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(R){const x=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==R.depthTexture){const st=R.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),st){const et=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),x.__depthDisposeCallback=et}x.__boundDepthTexture=st}if(R.depthTexture&&!x.__autoAllocateDepthBuffer)if(W)for(let st=0;st<6;st++)be(x.__webglFramebuffer[st],R,st);else R.texture.mipmaps.length>0?be(x.__webglFramebuffer[0],R,0):be(x.__webglFramebuffer,R,0);else if(W){x.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[st]),x.__webglDepthbuffer[st]===void 0)x.__webglDepthbuffer[st]=s.createRenderbuffer(),tn(x.__webglDepthbuffer[st],R,!1);else{const et=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=x.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ct)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),tn(x.__webglDepthbuffer,R,!1);else{const et=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Xe(R,x,W){const st=n.get(R);x!==void 0&&pe(st.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&$e(R)}function qe(R){const x=R.texture,W=n.get(R),st=n.get(x);R.addEventListener("dispose",U),D(R);const et=R.textures,ct=R.isWebGLCubeRenderTarget===!0,pt=et.length>1;if(pt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=x.version,a.memory.textures++),ct){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(x.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let Q=0;Q<x.mipmaps.length;Q++)W.__webglFramebuffer[J][Q]=s.createFramebuffer()}else W.__webglFramebuffer[J]=s.createFramebuffer()}else{if(x.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<x.mipmaps.length;J++)W.__webglFramebuffer[J]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(pt)for(let J=0,Q=et.length;J<Q;J++){const dt=n.get(et[J]);dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&gt(R)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<et.length;J++){const Q=et[J];W.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[J]);const dt=r.convert(Q.format,Q.colorSpace),I=r.convert(Q.type),j=T(Q.internalFormat,dt,I,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),Y=_e(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,j,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,W.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),tn(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),ee(s.TEXTURE_CUBE_MAP,x);for(let J=0;J<6;J++)if(x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)pe(W.__webglFramebuffer[J][Q],R,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else pe(W.__webglFramebuffer[J],R,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(x)?b(s.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let J=0,Q=et.length;J<Q;J++){const dt=et[J],I=n.get(dt);let j=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,I.__webglTexture),ee(j,dt),pe(W.__webglFramebuffer,R,dt,s.COLOR_ATTACHMENT0+J,j,0),w(dt)&&b(j)}e.unbindTexture()}else{let J=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,st.__webglTexture),ee(J,x),x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)pe(W.__webglFramebuffer[Q],R,x,s.COLOR_ATTACHMENT0,J,Q);else pe(W.__webglFramebuffer,R,x,s.COLOR_ATTACHMENT0,J,0);w(x)?b(J):x.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&$e(R)}function k(R){const x=R.textures;for(let W=0,st=x.length;W<st;W++){const et=x[W];if(w(et)&&et.mipmapsAutoUpdate===!0){const ct=A(R),pt=n.get(et).__webglTexture;e.bindTexture(ct,pt),b(ct),e.unbindTexture()}}}const Te=[];function ve(R){if(R.samples>0){if(gt(R)===!1){const x=R.textures,W=R.width,st=R.height;let et=s.COLOR_BUFFER_BIT;const ct=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=n.get(R),J=x.length>1;if(J)for(let dt=0;dt<x.length;dt++)e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let dt=0;dt<x.length;dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);const I=n.get(x[dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,I,0)}s.blitFramebuffer(0,0,W,st,0,0,W,st,et,s.NEAREST),l===!0&&(Te.length=0,Te.push(s.COLOR_ATTACHMENT0+dt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Te.push(ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Te))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let dt=0;dt<x.length;dt++){e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);const I=n.get(x[dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,I,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const x=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function _e(R){return Math.min(i.maxSamples,R.samples)}function gt(R){const x=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ae(R){const x=a.render.frame;h.get(R)!==x&&(h.set(R,x),R.update())}function Ut(R,x){const W=R.colorSpace,st=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Ks&&W!==qn&&(jt.getTransfer(W)===de?(st!==Mn||et!==sn)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",W)),x}function kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=wt,this.resetTextureUnits=K,this.getTextureUnits=tt,this.setTextureUnits=Mt,this.setTexture2D=lt,this.setTexture2DArray=xt,this.setTexture3D=Dt,this.setTextureCube=nt,this.rebindTextures=Xe,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=gt,this.dispose=z}function c0(s,t){function e(n,i=qn){let r;const a=jt.getTransfer(i);if(n===sn)return s.UNSIGNED_BYTE;if(n===Oa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ba)return s.UNSIGNED_SHORT_5_5_5_1;if(n===$l)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Xl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vl)return s.BYTE;if(n===Wl)return s.SHORT;if(n===rs)return s.UNSIGNED_SHORT;if(n===ka)return s.INT;if(n===bn)return s.UNSIGNED_INT;if(n===yn)return s.FLOAT;if(n===wn)return s.HALF_FLOAT;if(n===ql)return s.ALPHA;if(n===Zl)return s.RGB;if(n===Mn)return s.RGBA;if(n===Jn)return s.DEPTH_COMPONENT;if(n===Yn)return s.DEPTH_STENCIL;if(n===Yl)return s.RED;if(n===za)return s.RED_INTEGER;if(n===hi)return s.RG;if(n===Ga)return s.RG_INTEGER;if(n===Ha)return s.RGBA_INTEGER;if(n===Hs||n===Vs||n===Ws||n===$s)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jr||n===ta||n===ea||n===na)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===na)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ia||n===sa||n===ra||n===aa||n===oa||n===Zs||n===la)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ia||n===sa)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ra)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===aa)return r.COMPRESSED_R11_EAC;if(n===oa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zs)return r.COMPRESSED_RG11_EAC;if(n===la)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ca||n===ha||n===da||n===ua||n===fa||n===pa||n===ma||n===ga||n===va||n===_a||n===xa||n===ya||n===Ma||n===Sa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ca)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ha)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===da)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ua)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fa)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pa)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ma)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ga)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===va)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_a)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xa)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ya)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ma)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sa)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ba||n===wa||n===Ea)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ba)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ea)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ta||n===Aa||n===Ys||n===Ra)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ta)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ys)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ui?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const h0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d0=`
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

}`;class u0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new oc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new di({vertexShader:h0,fragmentShader:d0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new C(new xe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f0 extends ui{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,v=null;const y=typeof XRWebGLBinding<"u",p=new u0,m={},_=e.getContextAttributes();let w=null,b=null;const A=[],T=[],g=new Pt;let S=null,D=null;const E=new on;E.viewport=new Me;const P=new on;P.viewport=new Me;const U=[E,P],H=new bd;let N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let lt=A[Z];return lt===void 0&&(lt=new yr,A[Z]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Z){let lt=A[Z];return lt===void 0&&(lt=new yr,A[Z]=lt),lt.getGripSpace()},this.getHand=function(Z){let lt=A[Z];return lt===void 0&&(lt=new yr,A[Z]=lt),lt.getHandSpace()};function O(Z){const lt=T.indexOf(Z.inputSource);if(lt===-1)return;const xt=A[lt];xt!==void 0&&(xt.update(Z.inputSource,Z.frame,c||a),xt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",q);for(let Z=0;Z<A.length;Z++){const lt=T[Z];lt!==null&&(T[Z]=null,A[Z].disconnect(lt))}N=null,z=null,p.reset();for(const Z in m)delete m[Z];if(t.setRenderTarget(w),d=null,f=null,u=null,i=null,b=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),D!==null){const Z=D.camera;Z.fov=D.fov,Z.zoom=D.zoom,Z.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",B),i.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Dt=null,nt=null;_.depth&&(nt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=_.stencil?Yn:Jn,Dt=_.stencil?Ui:bn);const St={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(St),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Sn(f.textureWidth,f.textureHeight,{format:Mn,type:sn,depthTexture:new Fi(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const xt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Sn(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),wt.setContext(i),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(Z){for(let lt=0;lt<Z.removed.length;lt++){const xt=Z.removed[lt],Dt=T.indexOf(xt);Dt>=0&&(T[Dt]=null,A[Dt].disconnect(xt))}for(let lt=0;lt<Z.added.length;lt++){const xt=Z.added[lt];let Dt=T.indexOf(xt);if(Dt===-1){for(let St=0;St<A.length;St++)if(St>=T.length){T.push(xt),Dt=St;break}else if(T[St]===null){T[St]=xt,Dt=St;break}if(Dt===-1)break}const nt=A[Dt];nt&&nt.connect(xt)}}function G(Z,lt){lt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(lt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let lt=Z.near,xt=Z.far;p.texture!==null&&(p.depthNear>0&&(lt=p.depthNear),p.depthFar>0&&(xt=p.depthFar)),H.near=P.near=E.near=lt,H.far=P.far=E.far=xt,(N!==H.near||z!==H.far)&&(i.updateRenderState({depthNear:H.near,depthFar:H.far}),N=H.near,z=H.far),H.layers.mask=Z.layers.mask|6,E.layers.mask=H.layers.mask&-5,P.layers.mask=H.layers.mask&-3;const Dt=Z.parent,nt=H.cameras;G(H,Dt);for(let St=0;St<nt.length;St++)G(nt[St],Dt);H.projectionMatrix.copy(E.projectionMatrix),H.projectionMatrixInverse.copy(E.projectionMatrixInverse),D===null&&Z.isPerspectiveCamera&&(D={camera:Z,fov:Z.fov,zoom:Z.zoom}),K(Z,H,Dt)};function K(Z,lt,xt){xt===null?Z.matrix.copy(lt.matrixWorld):(Z.matrix.copy(xt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(lt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(lt.projectionMatrix),Z.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Pa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function(Z){return m[Z]};let tt=null;function Mt(Z,lt){if(h=lt.getViewerPose(c||a),v=lt,h!==null){const xt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Dt=!1;xt.length!==H.cameras.length&&(H.cameras.length=0,Dt=!0);for(let Lt=0;Lt<xt.length;Lt++){const ee=xt[Lt];let se=null;if(d!==null)se=d.getViewport(ee);else{const Qt=u.getViewSubImage(f,ee);se=Qt.viewport,Lt===0&&(t.setRenderTargetTextures(b,Qt.colorTexture,Qt.depthStencilTexture),t.setRenderTarget(b))}let Gt=U[Lt];Gt===void 0&&(Gt=new on,Gt.layers.enable(Lt),Gt.viewport=new Me,U[Lt]=Gt),Gt.matrix.fromArray(ee.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(ee.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(se.x,se.y,se.width,se.height),Lt===0&&(H.matrix.copy(Gt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Dt===!0&&H.cameras.push(Gt)}const nt=i.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){u=n.getBinding();const Lt=u.getDepthInformation(xt[0]);Lt&&Lt.isValid&&Lt.texture&&p.init(Lt,i.renderState)}if(nt&&nt.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let Lt=0;Lt<xt.length;Lt++){const ee=xt[Lt].camera;if(ee){let se=m[ee];se||(se=new oc,m[ee]=se);const Gt=u.getCameraImage(ee);se.sourceTexture=Gt}}}}for(let xt=0;xt<A.length;xt++){const Dt=T[xt],nt=A[xt];Dt!==null&&nt!==void 0&&nt.update(Dt,lt,c||a)}tt&&tt(Z,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),v=null}const wt=new fc;wt.setAnimationLoop(Mt),this.setAnimationLoop=function(Z){tt=Z},this.dispose=function(){}}}const p0=new ge,bc=new Bt;bc.set(-1,0,0,0,1,0,0,0,1);function m0(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,cc(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,_,w,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),v(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,w):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Qe&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Qe&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const _=t.get(m),w=_.envMap,b=_.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(p0.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(bc),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=w*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qe&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){const _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function g0(s,t,e,n){let i={},r={};function a(_,w){const b=w.program;n.uniformBlockBinding(_,b,i[_.id])}function o(_,w){let b=i[_.id];b===void 0&&(v(_),b=l(_),i[_.id]=b,_.addEventListener("dispose",p));const A=w.program;n.updateUBOMapping(_,A);const T=t.render.frame;r[_.id]!==T&&(c(_),r[_.id]=T)}function l(_){const w=s.createBuffer(),b=_.__size,A=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,b,A),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(_){const w=i[_.id],b=_.uniforms,A=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let T=0,g=b.length;T<g;T++){const S=b[T];if(Array.isArray(S))for(let D=0,E=S.length;D<E;D++)h(S[D],T,D,A);else h(S,T,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,w,b,A){if(f(_,w,b,A)===!0){const T=_.__offset,g=_.value;if(Array.isArray(g)){let S=0;for(let D=0;D<g.length;D++){const E=g[D],P=y(E,!0);u(E,_.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,_.__data)}}function u(_,w,b){typeof _=="number"||typeof _=="boolean"?w[b]=_:_.isMatrix3?(w[b]=_.elements[0],w[b+1]=_.elements[1],w[b+2]=_.elements[2],w[b+3]=0,w[b+4]=_.elements[3],w[b+5]=_.elements[4],w[b+6]=_.elements[5],w[b+7]=0,w[b+8]=_.elements[6],w[b+9]=_.elements[7],w[b+10]=_.elements[8],w[b+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-b),b):_.toArray(w,b)}function f(_,w,b,A){const T=_.value,g=w+"_"+b;if(Array.isArray(T)){A[g]===void 0&&(A[g]=[]);const S=A[g];let D=!1;for(let E=0;E<T.length;E++)d(T[E],S,E)===!0&&(D=!0);return D}return d(T,A,g)}function d(_,w,b){if(w[b]===void 0)return typeof _=="number"||typeof _=="boolean"?w[b]=_:ArrayBuffer.isView(_)?w[b]=_.slice():w[b]=_.clone(),!0;{const A=w[b];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return w[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function v(_){const w=_.uniforms;let b=0;const A=16;for(let g=0,S=w.length;g<S;g++){const D=Array.isArray(w[g])?w[g]:[w[g]];for(let E=0,P=D.length;E<P;E++){const U=D[E],H=Array.isArray(U.value)?U.value:[U.value],N=Array.isArray(w[g])||Array.isArray(U.value);let z=b;for(let B=0,q=H.length;B<q;B++){const G=H[B],K=y(G,N),tt=b%A,Mt=tt%K.boundary,wt=tt+Mt;b+=Mt,wt!==0&&A-wt<K.storage&&(b+=A-wt),B===0&&(z=b),b+=K.storage}const O=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new O((b-z)/Float32Array.BYTES_PER_ELEMENT),U.__offset=z}}const T=b%A;return T>0&&(b+=A-T),_.__size=b,_.__cache={},this}function y(_,w){const b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(_){const w=_.target;w.removeEventListener("dispose",p),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function m(){for(const _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:m}}const v0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let gn=null;function _0(){return gn===null&&(gn=new Vh(v0,16,16,hi,wn),gn.name="DFG_LUT",gn.minFilter=Je,gn.magFilter=Je,gn.wrapS=Dn,gn.wrapT=Dn,gn.generateMipmaps=!1,gn.needsUpdate=!0),gn}class x0{constructor(t={}){const{canvas:e=mh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=sn}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;const y=d,p=new Set([Ha,Ga,za]),m=new Set([sn,bn,rs,Ui,Oa,Ba]),_=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]};let A=null,T=null;const g=[],S=[];let D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let P=!1,U=null,H=null,N=null,z=null;this._outputColorSpace=fe;let O=0,B=0,q=null,G=-1,K=null;const tt=new Me,Mt=new Me;let wt=null;const Z=new $t(0);let lt=0,xt=e.width,Dt=e.height,nt=1,St=null,oe=null;const Lt=new Me(0,0,xt,Dt),ee=new Me(0,0,xt,Dt);let se=!1;const Gt=new ls,Qt=new Za;let Se=!1,Ue=!1;const pe=new ge,tn=new L,be=new Me,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function qe(){return q===null?nt:1}let k=n;function Te(M,F){return e.getContext(M,F)}let ve,_e,gt,Ae,Ut,kt,R,x,W,st,et,ct,pt,J,Q,dt,I,j,Y,ut,ot,ht,It;try{const M={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ua}`),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",vt,!1),k===null){const F="webgl2";if(k=Te(F,M),k===null)throw Te(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(M){throw e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),ae("WebGLRenderer: "+M.message),M}function Vt(){ve=new Sp(k),ve.init(),ot=new c0(k,ve),_e=new dp(k,ve,t,ot),gt=new o0(k,ve),_e.reversedDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),H=k.createFramebuffer(),N=k.createFramebuffer(),z=k.createFramebuffer(),Ae=new Ep(k),Ut=new qm,kt=new l0(k,ve,gt,Ut,_e,ot,Ae),R=new Mp(E),x=new Td(k),ht=new cp(k,x),W=new bp(k,x,Ae,ht),st=new Ap(k,W,x,ht,Ae),j=new Tp(k,_e,kt),Q=new up(Ut),et=new Xm(E,R,ve,_e,ht,Q),ct=new m0(E,Ut),pt=new Ym,J=new e0(ve),I=new lp(E,R,gt,st,v,l),dt=new a0(E,st,_e),It=new g0(k,Ae,_e,gt),Y=new hp(k,ve,Ae),ut=new wp(k,ve,Ae),Ae.programs=et.programs,E.capabilities=_e,E.extensions=ve,E.properties=Ut,E.renderLists=pt,E.shadowMap=dt,E.state=gt,E.info=Ae}y!==sn&&(D=new Cp(y,e.width,e.height,o,i,r));const rt=new f0(E,k);this.xr=rt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const M=ve.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=ve.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(M){M!==void 0&&(nt=M,this.setSize(xt,Dt,!1))},this.getSize=function(M){return M.set(xt,Dt)},this.setSize=function(M,F,X=!0){if(rt.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=M,Dt=F,e.width=Math.floor(M*nt),e.height=Math.floor(F*nt),X===!0&&(e.style.width=M+"px",e.style.height=F+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(xt*nt,Dt*nt).floor()},this.setDrawingBufferSize=function(M,F,X){xt=M,Dt=F,nt=X,e.width=Math.floor(M*X),e.height=Math.floor(F*X),this.setViewport(0,0,M,F)},this.setEffects=function(M){if(y===sn){ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let F=0;F<M.length;F++)if(M[F].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(tt)},this.getViewport=function(M){return M.copy(Lt)},this.setViewport=function(M,F,X,V){M.isVector4?Lt.set(M.x,M.y,M.z,M.w):Lt.set(M,F,X,V),gt.viewport(tt.copy(Lt).multiplyScalar(qe()).round())},this.getScissor=function(M){return M.copy(ee)},this.setScissor=function(M,F,X,V){M.isVector4?ee.set(M.x,M.y,M.z,M.w):ee.set(M,F,X,V),gt.scissor(Mt.copy(ee).multiplyScalar(qe()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(M){gt.setScissorTest(se=M)},this.setOpaqueSort=function(M){St=M},this.setTransparentSort=function(M){oe=M},this.getClearColor=function(M){return M.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,X=!0){let V=0;if(M){let $=!1;if(q!==null){const mt=q.texture.format;$=p.has(mt)}if($){const mt=q.texture.type,Et=m.has(mt),ft=I.getClearColor(),yt=I.getClearAlpha(),Ct=ft.r,zt=ft.g,Yt=ft.b;Et?(_[0]=Ct,_[1]=zt,_[2]=Yt,_[3]=yt,k.clearBufferuiv(k.COLOR,0,_)):(w[0]=Ct,w[1]=zt,w[2]=Yt,w[3]=yt,k.clearBufferiv(k.COLOR,0,w))}else V|=k.COLOR_BUFFER_BIT}F&&(V|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),U=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),I.dispose(),pt.dispose(),J.dispose(),kt.dispose(),Ut.dispose(),R.dispose(),st.dispose(),W.dispose(),ht.dispose(),It.dispose(),et.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",lo),rt.removeEventListener("sessionend",co),jn.stop()};function Nt(M){M.preventDefault(),To("WebGLRenderer: Context Lost."),P=!0}function Ht(){To("WebGLRenderer: Context Restored."),P=!1;const M=Ae.autoReset,F=dt.enabled,X=dt.autoUpdate,V=dt.needsUpdate,$=dt.type;Vt(),Ae.autoReset=M,dt.enabled=F,dt.autoUpdate=X,dt.needsUpdate=V,dt.type=$}function vt(M){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function he(M){const F=M.target;F.removeEventListener("dispose",he),Le(F)}function Le(M){kn(M),Ut.remove(M)}function kn(M){const F=Ut.get(M).programs;F!==void 0&&(F.forEach(function(X){et.releaseProgram(X)}),M.isShaderMaterial&&et.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,X,V,$,mt){F===null&&(F=$e);const Et=$.isMesh&&$.matrixWorld.determinantAffine()<0,ft=Ac(M,F,X,V,$);gt.setMaterial(V,Et);let yt=X.index,Ct=1;if(V.wireframe===!0){if(yt=W.getWireframeAttribute(X),yt===void 0)return;Ct=2}const zt=X.drawRange,Yt=X.attributes.position;let Tt=zt.start*Ct,Kt=(zt.start+zt.count)*Ct;mt!==null&&(Tt=Math.max(Tt,mt.start*Ct),Kt=Math.min(Kt,(mt.start+mt.count)*Ct)),yt!==null?(Tt=Math.max(Tt,0),Kt=Math.min(Kt,yt.count)):Yt!=null&&(Tt=Math.max(Tt,0),Kt=Math.min(Kt,Yt.count));const we=Kt-Tt;if(we<0||we===1/0)return;ht.setup($,V,ft,X,yt);let me,ue=Y;if(yt!==null&&(me=x.get(yt),ue=ut,ue.setIndex(me)),$.isMesh)V.wireframe===!0?(gt.setLineWidth(V.wireframeLinewidth*qe()),ue.setMode(k.LINES)):ue.setMode(k.TRIANGLES);else if($.isLine){let ze=V.linewidth;ze===void 0&&(ze=1),gt.setLineWidth(ze*qe()),$.isLineSegments?ue.setMode(k.LINES):$.isLineLoop?ue.setMode(k.LINE_LOOP):ue.setMode(k.LINE_STRIP)}else $.isPoints?ue.setMode(k.POINTS):$.isSprite&&ue.setMode(k.TRIANGLES);if($.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))ue.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const ze=$._multiDrawStarts,At=$._multiDrawCounts,Ze=$._multiDrawCount,le=yt?x.get(yt).bytesPerElement:1,ti=Ut.get(V).currentProgram.getUniforms();for(let Ge=0;Ge<Ze;Ge++)ti.setValue(k,"_gl_DrawID",Ge),ue.render(ze[Ge]/le,At[Ge])}else if($.isInstancedMesh)ue.renderInstances(Tt,we,$.count);else if(X.isInstancedBufferGeometry){const ze=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,At=Math.min(X.instanceCount,ze);ue.renderInstances(Tt,we,At)}else ue.render(Tt,we)};function oo(M,F,X,V){U!==null&&M.isNodeMaterial&&U.setObject(V,M),Se===!0&&Q.setState(M,X,!1),M.transparent===!0&&M.side===We&&M.forceSinglePass===!1?(M.side=Qe,M.needsUpdate=!0,Gi(M,F,V),M.side=Un,M.needsUpdate=!0,Gi(M,F,V),M.side=We):Gi(M,F,V)}this.compile=function(M,F,X=null){X===null&&(X=M),U!==null&&U.renderStart(M,F,X),T=J.get(X),T.init(F),S.push(T),X.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(T.pushLight($),$.castShadow&&T.pushShadow($))}),M!==X&&M.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(T.pushLight($),$.castShadow&&T.pushShadow($))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),Ue=this.localClippingEnabled,Se=Q.init(this.clippingPlanes,Ue),Se===!0&&Q.setGlobalState(this.clippingPlanes,F),U!==null&&dt.render(T.state.shadowsArray,X,F);const V=new Set;return M.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const mt=$.material;if(mt)if(Array.isArray(mt))for(let Et=0;Et<mt.length;Et++){const ft=mt[Et];oo(ft,X,F,$),V.add(ft)}else oo(mt,X,F,$),V.add(mt)}),T=S.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(M,F,X=null){const V=this.compile(M,F,X);return new Promise($=>{function mt(){if(V.forEach(function(Et){const yt=Ut.get(Et).currentProgram;(yt===void 0||yt.isReady())&&V.delete(Et)}),V.size===0){$(M);return}setTimeout(mt,10)}ve.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let sr=null;function Ec(M){sr&&sr(M)}function lo(){jn.stop()}function co(){jn.start()}const jn=new fc;jn.setAnimationLoop(Ec),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(M){sr=M,rt.setAnimationLoop(M),M===null?jn.stop():jn.start()},rt.addEventListener("sessionstart",lo),rt.addEventListener("sessionend",co),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(M,F);const X=rt.enabled===!0&&rt.isPresenting===!0,V=D!==null&&(q===null||X)&&D.begin(E,q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(F),F=rt.getCamera()),M.isScene===!0&&M.onBeforeRender(E,M,F,q),T=J.get(M,S.length),T.init(F),T.state.textureUnits=kt.getTextureUnits(),S.push(T),pe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Qt.setFromArrayCamera(F):Gt.setFromProjectionMatrix(pe,pn,F.reversedDepth),Ue=this.localClippingEnabled,Se=Q.init(this.clippingPlanes,Ue),A=pt.get(M,g.length),A.init(),g.push(A),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){const Et=E.xr.getDepthSensingMesh();Et!==null&&rr(Et,F,-1/0,E.sortObjects)}rr(M,F,0,E.sortObjects),A.finish(),U!==null&&U.updateLights(T.state.lightsArray),E.sortObjects===!0&&A.sort(St,oe),Xe=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Xe&&I.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),Se===!0&&Q.beginShadows();const $=T.state.shadowsArray;if(dt.render($,M,F),Se===!0&&Q.endShadows(),(V&&D.hasRenderPass())===!1){const Et=A.opaque,ft=A.transmissive;if(T.setupLights(),F.isArrayCamera){const yt=F.cameras;if(ft.length>0)for(let Ct=0,zt=yt.length;Ct<zt;Ct++){const Yt=yt[Ct];uo(Et,ft,M,Yt)}Xe&&I.render(M);for(let Ct=0,zt=yt.length;Ct<zt;Ct++){const Yt=yt[Ct];ho(A,M,Yt,Yt.viewport)}}else ft.length>0&&uo(Et,ft,M,F),Xe&&I.render(M),ho(A,M,F)}q!==null&&B===0&&(kt.updateMultisampleRenderTarget(q),kt.updateRenderTargetMipmap(q)),V&&D.end(E),M.isScene===!0&&M.onAfterRender(E,M,F),ht.resetDefaultState(),G=-1,K=null,S.pop(),S.length>0?(T=S[S.length-1],kt.setTextureUnits(T.state.textureUnits),Se===!0&&Q.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,U!==null&&U.renderEnd()};function rr(M,F,X,V){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){const Et=F.isArrayCamera?Qt:Gt;if(!M.frustumCulled||M.intersectsFrustum(Et)){V&&be.setFromMatrixPosition(M.matrixWorld).applyMatrix4(pe);const ft=st.update(M),yt=M.material;yt.visible&&A.push(M,ft,yt,X,be.z,null,F)}}else if(M.isMesh||M.isLine||M.isPoints){const Et=F.isArrayCamera?Qt:Gt;if(!M.frustumCulled||M.intersectsFrustum(Et)){const ft=st.update(M),yt=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),be.copy(M.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),be.copy(ft.boundingSphere.center)),be.applyMatrix4(M.matrixWorld).applyMatrix4(pe)),Array.isArray(yt)){const Ct=ft.groups;for(let zt=0,Yt=Ct.length;zt<Yt;zt++){const Tt=Ct[zt],Kt=yt[Tt.materialIndex];Kt&&Kt.visible&&A.push(M,ft,Kt,X,be.z,Tt,F)}}else yt.visible&&A.push(M,ft,yt,X,be.z,null,F)}}}const mt=M.children;for(let Et=0,ft=mt.length;Et<ft;Et++)rr(mt[Et],F,X,V)}function ho(M,F,X,V){const{opaque:$,transmissive:mt,transparent:Et}=M;T.setupLightsView(X),Se===!0&&Q.setGlobalState(E.clippingPlanes,X),V&&gt.viewport(tt.copy(V)),$.length>0&&fs($,F,X),mt.length>0&&fs(mt,F,X),Et.length>0&&fs(Et,F,X),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function uo(M,F,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){const Tt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new Sn(1,1,{generateMipmaps:!0,type:Tt?wn:sn,minFilter:Zn,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}const mt=T.state.transmissionRenderTarget[V.id],Et=V.viewport||tt;mt.setSize(Et.z*E.transmissionResolutionScale,Et.w*E.transmissionResolutionScale);const ft=E.getRenderTarget(),yt=E.getActiveCubeFace(),Ct=E.getActiveMipmapLevel();E.setRenderTarget(mt),E.getClearColor(Z),lt=E.getClearAlpha(),lt<1&&E.setClearColor(16777215,.5),E.clear(),Xe&&I.render(X);const zt=E.toneMapping;E.toneMapping=In;const Yt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),Se===!0&&Q.setGlobalState(E.clippingPlanes,V),fs(M,X,V),kt.updateMultisampleRenderTarget(mt),kt.updateRenderTargetMipmap(mt),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Kt=0,we=F.length;Kt<we;Kt++){const me=F[Kt],{object:ue,geometry:ze,material:At,group:Ze}=me;if(At.side===We&&ue.layers.test(V.layers)){const le=At.side;At.side=Qe,At.needsUpdate=!0,fo(ue,X,V,ze,At,Ze),At.side=le,At.needsUpdate=!0,Tt=!0}}Tt===!0&&(kt.updateMultisampleRenderTarget(mt),kt.updateRenderTargetMipmap(mt))}E.setRenderTarget(ft,yt,Ct),E.setClearColor(Z,lt),Yt!==void 0&&(V.viewport=Yt),E.toneMapping=zt}function fs(M,F,X){const V=F.isScene===!0?F.overrideMaterial:null;for(let $=0,mt=M.length;$<mt;$++){const Et=M[$],{object:ft,geometry:yt,group:Ct}=Et;let zt=Et.material;zt.allowOverride===!0&&V!==null&&(zt=V),ft.layers.test(X.layers)&&fo(ft,F,X,yt,zt,Ct)}}function fo(M,F,X,V,$,mt){U!==null&&$.isNodeMaterial&&U.setObject(M,$),M.onBeforeRender(E,F,X,V,$,mt),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),$.onBeforeRender(E,F,X,V,M,mt),$.transparent===!0&&$.side===We&&$.forceSinglePass===!1?($.side=Qe,$.needsUpdate=!0,E.renderBufferDirect(X,F,V,$,M,mt),$.side=Un,$.needsUpdate=!0,E.renderBufferDirect(X,F,V,$,M,mt),$.side=We):E.renderBufferDirect(X,F,V,$,M,mt),M.onAfterRender(E,F,X,V,$,mt)}function po(M){let F=0;for(const X of M)X.texture!==null&&F++;return F}function Gi(M,F,X){F.isScene!==!0&&(F=$e);const V=Ut.get(M),$=T.state.lights,mt=T.state.shadowsArray,Et=$.state.version,ft=et.getParameters(M,$.state,mt,F,X,T.state.lightProbeGridArray),yt=et.getProgramCacheKey(ft);let Ct=V.programs;V.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;const zt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;V.envMap=R.get(M.envMap||V.environment,zt),V.envMapRotation=V.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,Ct===void 0&&(M.addEventListener("dispose",he),Ct=new Map,V.programs=Ct,V.programVariants=new Map);let Yt=Ct.get(yt);if(Yt!==void 0){if(V.currentProgram===Yt&&V.lightsStateVersion===Et)return go(M,ft),Yt}else ft.uniforms=et.getUniforms(M),U!==null&&M.isNodeMaterial&&U.build(M,X,ft),M.onBeforeCompile(ft,E),Yt=et.acquireProgram(ft,yt),Ct.set(yt,Yt),V.uniforms=ft.uniforms;const Tt=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Tt.clippingPlanes=Q.uniform),go(M,ft),V.needsLights=Cc(M),V.lightsStateVersion=Et,V.needsLights&&(Tt.ambientLightColor.value=$.state.ambient,Tt.lightProbe.value=$.state.probe,Tt.sunLights.value=$.state.sun,Tt.sunLightShadows.value=$.state.sunShadow,Tt.directionalLights.value=$.state.directional,Tt.directionalLightShadows.value=$.state.directionalShadow,Tt.spotLights.value=$.state.spot,Tt.spotLightShadows.value=$.state.spotShadow,Tt.rectAreaLights.value=$.state.rectArea,Tt.ltc_1.value=$.state.rectAreaLTC1,Tt.ltc_2.value=$.state.rectAreaLTC2,Tt.pointLights.value=$.state.point,Tt.pointLightShadows.value=$.state.pointShadow,Tt.hemisphereLights.value=$.state.hemi,Tt.sunShadowMatrix.value=$.state.sunShadowMatrix,Tt.sunShadowCascade.value=$.state.sunShadowCascade,Tt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Tt.spotLightMatrix.value=$.state.spotLightMatrix,Tt.spotLightMap.value=$.state.spotLightMap,Tt.pointShadowMatrix.value=$.state.pointShadowMatrix),V.numLightProbeGrids=po(T.state.lightProbeGridArray),V.currentProgram=Yt,V.uniformsList=null,Yt}function Tc(M,F,X,V,$){const mt=Ut.get(M),Et=mt.currentProgram.id+","+V+","+$;let ft=mt.programVariants.get(Et);return ft===void 0?(ft=Gi(M,F,X),mt.programVariants.set(Et,ft)):(mt.currentProgram=ft,mt.uniformsList=null,mt.outputColorSpace=V,mt.toneMapping=$),ft}function mo(M){if(M.uniformsList===null){const F=M.currentProgram.getUniforms();M.uniformsList=qs.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function go(M,F){const X=Ut.get(M);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Ac(M,F,X,V,$){F.isScene!==!0&&(F=$e),kt.resetTextureUnits();const mt=F.fog,Et=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,ft=q===null?E.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:jt.workingColorSpace,yt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ct=R.get(V.envMap||Et,yt),zt=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Yt=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Tt=!!X.morphAttributes.position,Kt=!!X.morphAttributes.normal,we=!!X.morphAttributes.color;let me=In;V.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(me=E.toneMapping);const ue=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ze=ue!==void 0?ue.length:0,At=Ut.get(V),Ze=T.state.lights;if(Se===!0&&(Ue===!0||M!==K)){const ye=M===K&&V.id===G;Q.setState(V,M,ye)}let le=!1,ti=!1;V.version===At.__version?At.needsLights&&At.lightsStateVersion!==Ze.state.version||$.isBatchedMesh&&At.batching===!1||!$.isBatchedMesh&&At.batching===!0||$.isBatchedMesh&&At.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&At.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&At.instancing===!1||!$.isInstancedMesh&&At.instancing===!0||$.isSkinnedMesh&&At.skinning===!1||!$.isSkinnedMesh&&At.skinning===!0||$.isInstancedMesh&&At.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&At.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&At.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&At.instancingMorph===!1&&$.morphTexture!==null||At.envMap!==Ct||V.fog===!0&&At.fog!==mt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==Q.numPlanes||At.numIntersection!==Q.numIntersection)||At.vertexAlphas!==zt||At.vertexTangents!==Yt||At.morphTargets!==Tt||At.morphNormals!==Kt||At.morphColors!==we||At.morphTargetsCount!==ze||At.numLightProbeGrids!==po(T.state.lightProbeGridArray)?le=!0:(At.outputColorSpace!==ft||At.toneMapping!==me)&&(ti=!0):(le=!0,At.__version=V.version);let Ge=At.currentProgram;(le===!0||ti===!0)&&(Ge=ti===!0?Tc(V,F,$,ft,me):Gi(V,F,$),U&&V.isNodeMaterial&&U.onUpdateProgram(V,Ge,At));let ps=!1,On=!1,ei=!1;const ne=Ge.getUniforms(),Fe=At.uniforms;if(gt.useProgram(Ge.program)&&(ps=!0,On=!0,ei=!0),V.id!==G&&(G=V.id,On=!0),ps||K!==M){gt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ne.setValue(k,"projectionMatrix",M.projectionMatrix),ne.setValue(k,"viewMatrix",M.matrixWorldInverse);const De=ne.map.cameraPosition;De!==void 0&&De.setValue(k,tn.setFromMatrixPosition(M.matrixWorld)),_e.logarithmicDepthBuffer&&ne.setValue(k,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ne.setValue(k,"isOrthographic",M.isOrthographicCamera===!0),K!==M&&(K=M,On=!0,ei=!0)}if(At.needsLights&&(Ze.state.sunShadowMap.length>0&&ne.setValue(k,"sunShadowMap",Ze.state.sunShadowMap,kt),Ze.state.directionalShadowMap.length>0&&ne.setValue(k,"directionalShadowMap",Ze.state.directionalShadowMap,kt),Ze.state.spotShadowMap.length>0&&ne.setValue(k,"spotShadowMap",Ze.state.spotShadowMap,kt),Ze.state.pointShadowMap.length>0&&ne.setValue(k,"pointShadowMap",Ze.state.pointShadowMap,kt)),$.isSkinnedMesh){ne.setOptional(k,$,"bindMatrix"),ne.setOptional(k,$,"bindMatrixInverse");const ye=$.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),ne.setValue(k,"boneTexture",ye.boneTexture,kt))}$.isBatchedMesh&&(ne.setOptional(k,$,"batchingTexture"),ne.setValue(k,"batchingTexture",$._matricesTexture,kt),ne.setOptional(k,$,"batchingIdTexture"),ne.setValue(k,"batchingIdTexture",$._indirectTexture,kt),ne.setOptional(k,$,"batchingColorTexture"),$._colorsTexture!==null&&ne.setValue(k,"batchingColorTexture",$._colorsTexture,kt));const ln=X.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&j.update($,X,Ge),(On||At.receiveShadow!==$.receiveShadow)&&(At.receiveShadow=$.receiveShadow,ne.setValue(k,"receiveShadow",$.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(Fe.envMapIntensity.value=F.environmentIntensity),Fe.dfgLUT!==void 0&&(Fe.dfgLUT.value=_0()),On){if(ne.setValue(k,"toneMappingExposure",E.toneMappingExposure),At.needsLights&&Rc(Fe,ei),mt&&V.fog===!0&&ct.refreshFogUniforms(Fe,mt),ct.refreshMaterialUniforms(Fe,V,nt,Dt,T.state.transmissionRenderTarget[M.id]),At.needsLights&&At.numLightProbeGrids>0){const ye=b;let De=0;for(const En of T.state.lightProbeGridArray)En.texture!==null&&(ye.textures[De]=En.texture,ye.min[De]=En.boundingBox.min,ye.max[De]=En.boundingBox.max,ye.resolution[De]=En.resolution,De++);for(const En in ye)ye[En].length=De;Fe.probesSH.value=ye.textures,Fe.probesMin.value=ye.min,Fe.probesMax.value=ye.max,Fe.probesResolution.value=ye.resolution}qs.upload(k,mo(At),Fe,kt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(qs.upload(k,mo(At),Fe,kt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ne.setValue(k,"center",$.center),ne.setValue(k,"modelViewMatrix",$.modelViewMatrix),ne.setValue(k,"normalMatrix",$.normalMatrix),ne.setValue(k,"modelMatrix",$.matrixWorld),V.uniformsGroups!==void 0){const ye=V.uniformsGroups;for(let De=0,En=ye.length;De<En;De++){const _o=ye[De];It.update(_o,Ge),It.bind(_o,Ge)}}return Ge}function Rc(M,F){M.ambientLightColor.needsUpdate=F,M.lightProbe.needsUpdate=F,M.sunLights.needsUpdate=F,M.sunLightShadows.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function Cc(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(M,F,X){const V=Ut.get(M);V.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ut.get(M.texture).__webglTexture=F,Ut.get(M.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){const X=Ut.get(M);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(M,F=0,X=0){q=M,O=F,B=X;let V=null,$=!1,mt=!1;if(M){const ft=Ut.get(M);if(ft.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(k.FRAMEBUFFER,ft.__webglFramebuffer),tt.copy(M.viewport),Mt.copy(M.scissor),wt=M.scissorTest,gt.viewport(tt),gt.scissor(Mt),gt.setScissorTest(wt),G=-1;return}else if(ft.__webglFramebuffer===void 0)kt.setupRenderTarget(M);else if(ft.__hasExternalTextures)kt.rebindTextures(M,Ut.get(M.texture).__webglTexture,Ut.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const zt=M.depthTexture;if(ft.__boundDepthTexture!==zt){if(zt!==null&&Ut.has(zt)&&(M.width!==zt.image.width||M.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(M)}}const yt=M.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(mt=!0);const Ct=Ut.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ct[F])?V=Ct[F][X]:V=Ct[F],$=!0):M.samples>0&&kt.useMultisampledRTT(M)===!1?V=Ut.get(M).__webglMultisampledFramebuffer:Array.isArray(Ct)?V=Ct[X]:V=Ct,tt.copy(M.viewport),Mt.copy(M.scissor),wt=M.scissorTest}else tt.copy(Lt).multiplyScalar(nt).floor(),Mt.copy(ee).multiplyScalar(nt).floor(),wt=se;if(X!==0&&(V=H),gt.bindFramebuffer(k.FRAMEBUFFER,V)&&gt.drawBuffers(M,V),gt.viewport(tt),gt.scissor(Mt),gt.setScissorTest(wt),$){const ft=Ut.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,ft.__webglTexture,X)}else if(mt){const ft=F;for(let yt=0;yt<M.textures.length;yt++){const Ct=Ut.get(M.textures[yt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+yt,Ct.__webglTexture,X,ft)}}else if(M!==null&&X!==0){const ft=Ut.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ft.__webglTexture,X)}G=-1};function vo(M){const F=Ut.get(M);return(F.__readFormat!==M.format||F.__readType!==M.type)&&(F.__readFormat=M.format,F.__readType=M.type,F.__formatReadable=_e.textureFormatReadable(M.format),F.__typeReadable=_e.textureTypeReadable(M.type)),F}this.readRenderTargetPixels=function(M,F,X,V,$,mt,Et,ft=0){if(!(M&&M.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Ut.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Et!==void 0&&(yt=yt[Et],Array.isArray(yt)&&(yt=yt[0])),yt){gt.bindFramebuffer(k.FRAMEBUFFER,yt);try{const Ct=M.textures[ft],zt=Ct.format,Yt=Ct.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ft);const Tt=vo(Ct);if(Tt.__formatReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-V&&X>=0&&X<=M.height-$&&k.readPixels(F,X,V,$,ot.convert(zt),ot.convert(Yt),mt)}finally{const Ct=q!==null?Ut.get(q).__webglFramebuffer:null;gt.bindFramebuffer(k.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(M,F,X,V,$,mt,Et,ft=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Ut.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Et!==void 0&&(yt=yt[Et],Array.isArray(yt)&&(yt=yt[0])),yt)if(F>=0&&F<=M.width-V&&X>=0&&X<=M.height-$){gt.bindFramebuffer(k.FRAMEBUFFER,yt);const Ct=M.textures[ft],zt=Ct.format,Yt=Ct.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ft);const Tt=vo(Ct);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Kt),k.bufferData(k.PIXEL_PACK_BUFFER,mt.byteLength,k.STREAM_READ),k.readPixels(F,X,V,$,ot.convert(zt),ot.convert(Yt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const we=q!==null?Ut.get(q).__webglFramebuffer:null;gt.bindFramebuffer(k.FRAMEBUFFER,we);const me=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await gh(k,me,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Kt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,mt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Kt),k.deleteSync(me),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,X=0){const V=Math.pow(2,-X),$=Math.floor(M.image.width*V),mt=Math.floor(M.image.height*V),Et=F!==null?F.x:0,ft=F!==null?F.y:0;kt.setTexture2D(M,0),k.copyTexSubImage2D(k.TEXTURE_2D,X,0,0,Et,ft,$,mt),gt.unbindTexture()},this.copyTextureToTexture=function(M,F,X=null,V=null,$=0,mt=0){let Et,ft,yt,Ct,zt,Yt,Tt,Kt,we;const me=M.isCompressedTexture?M.mipmaps[mt]:M.image;if(X!==null)Et=X.max.x-X.min.x,ft=X.max.y-X.min.y,yt=X.isBox3?X.max.z-X.min.z:1,Ct=X.min.x,zt=X.min.y,Yt=X.isBox3?X.min.z:0;else{const ne=Math.pow(2,-$);Et=Math.floor(me.width*ne),ft=Math.floor(me.height*ne),M.isDataArrayTexture?yt=me.depth:M.isData3DTexture?yt=Math.floor(me.depth*ne):yt=1,Ct=0,zt=0,Yt=0}V!==null?(Tt=V.x,Kt=V.y,we=V.z):(Tt=0,Kt=0,we=0);const ue=ot.convert(F.format),ze=ot.convert(F.type);let At;F.isData3DTexture?(kt.setTexture3D(F,0),At=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(kt.setTexture2DArray(F,0),At=k.TEXTURE_2D_ARRAY):(kt.setTexture2D(F,0),At=k.TEXTURE_2D),gt.activeTexture(k.TEXTURE0),gt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),gt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),gt.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);const Ze=gt.getParameter(k.UNPACK_ROW_LENGTH),le=gt.getParameter(k.UNPACK_IMAGE_HEIGHT),ti=gt.getParameter(k.UNPACK_SKIP_PIXELS),Ge=gt.getParameter(k.UNPACK_SKIP_ROWS),ps=gt.getParameter(k.UNPACK_SKIP_IMAGES);gt.pixelStorei(k.UNPACK_ROW_LENGTH,me.width),gt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,me.height),gt.pixelStorei(k.UNPACK_SKIP_PIXELS,Ct),gt.pixelStorei(k.UNPACK_SKIP_ROWS,zt),gt.pixelStorei(k.UNPACK_SKIP_IMAGES,Yt);const On=M.isDataArrayTexture||M.isData3DTexture,ei=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){const ne=Ut.get(M),Fe=Ut.get(F),ln=Ut.get(ne.__renderTarget),ye=Ut.get(Fe.__renderTarget);gt.bindFramebuffer(k.READ_FRAMEBUFFER,ln.__webglFramebuffer),gt.bindFramebuffer(k.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let De=0;De<yt;De++)On&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ut.get(M).__webglTexture,$,Yt+De),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ut.get(F).__webglTexture,mt,we+De)),k.blitFramebuffer(Ct,zt,Ct+Et,zt+ft,Tt,Kt,Tt+Et,Kt+ft,k.DEPTH_BUFFER_BIT,k.NEAREST);gt.bindFramebuffer(k.READ_FRAMEBUFFER,null),gt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if($!==0||M.isRenderTargetTexture||Ut.has(M)){const ne=Ut.get(M),Fe=Ut.get(F);gt.bindFramebuffer(k.READ_FRAMEBUFFER,N),gt.bindFramebuffer(k.DRAW_FRAMEBUFFER,z);for(let ln=0;ln<yt;ln++)On?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ne.__webglTexture,$,Yt+ln):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ne.__webglTexture,$),ei?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Fe.__webglTexture,mt,we+ln):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Fe.__webglTexture,mt),$!==0?k.blitFramebuffer(Ct,zt,Ct+Et,zt+ft,Tt,Kt,Tt+Et,Kt+ft,k.COLOR_BUFFER_BIT,k.NEAREST):ei?k.copyTexSubImage3D(At,mt,Tt,Kt,we+ln,Ct,zt,Et,ft):k.copyTexSubImage2D(At,mt,Tt,Kt,Ct,zt,Et,ft);gt.bindFramebuffer(k.READ_FRAMEBUFFER,null),gt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ei?M.isDataTexture||M.isData3DTexture?k.texSubImage3D(At,mt,Tt,Kt,we,Et,ft,yt,ue,ze,me.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(At,mt,Tt,Kt,we,Et,ft,yt,ue,me.data):k.texSubImage3D(At,mt,Tt,Kt,we,Et,ft,yt,ue,ze,me):M.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,mt,Tt,Kt,Et,ft,ue,ze,me.data):M.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,mt,Tt,Kt,me.width,me.height,ue,me.data):k.texSubImage2D(k.TEXTURE_2D,mt,Tt,Kt,Et,ft,ue,ze,me);gt.pixelStorei(k.UNPACK_ROW_LENGTH,Ze),gt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,le),gt.pixelStorei(k.UNPACK_SKIP_PIXELS,ti),gt.pixelStorei(k.UNPACK_SKIP_ROWS,Ge),gt.pixelStorei(k.UNPACK_SKIP_IMAGES,ps),mt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&k.generateMipmap(At),gt.unbindTexture()},this.initRenderTarget=function(M){Ut.get(M).__webglFramebuffer===void 0&&kt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?kt.setTextureCube(M,0):M.isData3DTexture?kt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?kt.setTexture2DArray(M,0):kt.setTexture2D(M,0),gt.unbindTexture()},this.resetState=function(){O=0,B=0,q=null,gt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}const Zi=new L;function an(s,t,e,n,i,r){const a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;Zi.copy(t),Zi[n]=0,Zi.normalize();const c=.5*a/(a+o),h=1-Zi.angleTo(s)/l;return Math.sign(Zi[e])===1?h*c:o/(a+o)+c+c*(1-h)}class at extends te{constructor(t=1,e=1,n=1,i=2,r=.1){const a=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,v=u.length/6,y=new L,p=.5/a;for(let m=0,_=0;m<u.length;m+=3,_+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/v)){case 0:y.set(1,0,0),d[_+0]=an(y,c,"z","y",r,n),d[_+1]=1-an(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),d[_+0]=1-an(y,c,"z","y",r,n),d[_+1]=1-an(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),d[_+0]=1-an(y,c,"x","z",r,t),d[_+1]=an(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),d[_+0]=1-an(y,c,"x","z",r,t),d[_+1]=1-an(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),d[_+0]=1-an(y,c,"x","y",r,t),d[_+1]=1-an(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),d[_+0]=an(y,c,"x","y",r,t),d[_+1]=1-an(y,c,"y","x",r,e);break}}static fromJSON(t){return new at(t.width,t.height,t.depth,t.segments,t.radius)}}function Yi(s){const t=document.createElement("canvas");t.width=512,t.height=248;const e=t.getContext("2d"),n={50:{bg1:"#d5f2ef",bg2:"#5eb3ad",ink:"#0d4a4d",accent:"#177e82",motif:"OIL PALM · HIBISCUS"},20:{bg1:"#fff0cc",bg2:"#f0ad46",ink:"#6e3b09",accent:"#c77416",motif:"HAWKSBILL TURTLE"},10:{bg1:"#ffe0df",bg2:"#e3625f",ink:"#6e1518",accent:"#b8292f",motif:"RAFFLESIA FLOWER"},5:{bg1:"#dcf7e3",bg2:"#5ec279",ink:"#124d26",accent:"#278a47",motif:"RHINOCEROS HORNBILL"},1:{bg1:"#dcebff",bg2:"#5a95e6",ink:"#123469",accent:"#2563b8",motif:"WAU BULAN KITE"}},i=n[s]??n[50],r=e.createLinearGradient(0,0,512,248);r.addColorStop(0,i.bg1),r.addColorStop(.55,i.bg2),r.addColorStop(1,i.bg1),e.fillStyle=r,e.fillRect(0,0,512,248),e.strokeStyle=i.ink,e.lineWidth=6,e.strokeRect(10,10,492,228),e.strokeStyle=i.accent,e.lineWidth=2.5,e.strokeRect(19,19,474,210);const a=e.createLinearGradient(148,0,168,248);a.addColorStop(0,"#cfd8e3"),a.addColorStop(.5,"#ffffff"),a.addColorStop(1,"#9aa8b8"),e.fillStyle=a,e.fillRect(152,12,14,224),e.beginPath(),e.arc(285,124,62,0,Math.PI*2),e.fillStyle="rgba(255,255,255,0.45)",e.fill(),e.lineWidth=3.5,e.strokeStyle=i.accent,e.stroke(),e.fillStyle=i.ink,e.font="900 16px ui-rounded, sans-serif",e.textAlign="center",e.fillText("BANK NEGARA MALAYSIA",285,42),e.font="800 12px ui-rounded, sans-serif",e.fillText("RINGGIT MALAYSIA · "+i.motif,285,214),e.font="900 54px ui-rounded, sans-serif",e.fillText(`RM ${s}`,285,142),e.font="900 28px ui-rounded, sans-serif",e.textAlign="left",e.fillText(`RM${s}`,28,52),e.fillText(`${s}`,28,214),e.textAlign="right",e.fillText(`RM${s}`,482,52),e.fillText(`RM${s}`,482,214);const o=new je(t);return o.anisotropy=4,o.colorSpace=fe,o}function y0(s,t,e="#fffaf0",n="#3d2618"){const i=document.createElement("canvas");i.width=256,i.height=160;const r=i.getContext("2d");r.fillStyle=t,r.fillRect(0,0,256,160),r.fillStyle=e,r.fillRect(0,40,256,80),r.fillStyle="#432d22",r.fillRect(0,36,256,5),r.fillRect(0,119,256,5),r.fillStyle=n,r.font="900 38px ui-rounded, PingFang SC, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(s,128,82);const a=new je(i);return a.colorSpace=fe,a}function Bs(s,t){const e=document.createElement("canvas");e.width=384,e.height=184;const n=e.getContext("2d");n.fillStyle="#fffdf7",n.fillRect(0,0,384,184),n.fillStyle=t,n.fillRect(0,0,384,44),n.strokeStyle="#3d2618",n.lineWidth=10,n.strokeRect(5,5,374,174),n.fillStyle="#2d1a10",n.font=`900 ${s.length>=3?74:84}px ui-rounded, "PingFang SC", "Hiragino Sans GB", sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(s,192,116);const i=new je(e);return i.anisotropy=4,i.colorSpace=fe,i}function M0(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");t.fillStyle="#f7efe1",t.fillRect(0,0,512,512),t.fillStyle="#dce8e2",t.fillRect(0,0,256,256),t.fillRect(256,256,256,256),t.strokeStyle="rgba(120, 110, 95, 0.12)",t.lineWidth=5,t.strokeRect(0,0,256,256),t.strokeRect(256,256,256,256);const e=new je(s);return e.wrapS=e.wrapT=Ni,e.repeat.set(11,7),e.colorSpace=fe,e}function S0(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");t.fillStyle="#d9e6d5",t.fillRect(0,0,256,256),t.fillStyle="rgba(95, 125, 102, 0.16)";for(let n=0;n<256;n+=24)t.fillRect(n,0,3,256);const e=new je(s);return e.wrapS=e.wrapT=Ni,e.repeat.set(12,1),e.colorSpace=fe,e}function b0(){const s=document.createElement("canvas");s.width=256,s.height=512;const t=s.getContext("2d");t.clearRect(0,0,256,512);const e=t.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255, 246, 214, 0)"),e.addColorStop(.3,"rgba(255, 246, 214, 0.42)"),e.addColorStop(.5,"rgba(255, 248, 224, 0.65)"),e.addColorStop(.7,"rgba(255, 246, 214, 0.42)"),e.addColorStop(1,"rgba(255, 246, 214, 0)"),t.fillStyle=e,t.fillRect(0,0,256,512),t.globalCompositeOperation="destination-in";const n=t.createLinearGradient(0,0,0,512);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.22,"rgba(255,255,255,1)"),n.addColorStop(.82,"rgba(255,255,255,0.8)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,256,512);const i=new je(s);return i.colorSpace=fe,i}function w0(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");t.fillStyle="#fffaf2",t.fillRect(0,0,256,256),t.fillStyle="rgba(214, 62, 72, 0.22)";for(let n=0;n<256;n+=32)for(let i=0;i<256;i+=32)(i+n)/32%2===0&&t.fillRect(i,n,16,16);const e=new je(s);return e.colorSpace=fe,e}function bl(s,t="#d9534f"){const e=document.createElement("canvas");e.width=320,e.height=112;const n=e.getContext("2d");n.fillStyle="#fffaf0",n.fillRect(0,0,320,112),n.strokeStyle=t,n.lineWidth=12,n.strokeRect(6,6,308,100),n.fillStyle="#432d22",n.font="900 46px ui-rounded, PingFang SC, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(s,160,58);const i=new je(e);return i.colorSpace=fe,i}function Wn(s,t,e="#fffdf8",n){const i=document.createElement("canvas");i.width=256,i.height=128;const r=i.getContext("2d");r.fillStyle=t,r.fillRect(0,0,256,128),r.strokeStyle="rgba(255,255,255,0.45)",r.lineWidth=8,r.strokeRect(8,8,240,112),r.fillStyle=e,r.textAlign="center",r.textBaseline="middle",r.font="900 40px ui-rounded, PingFang SC, sans-serif",r.fillText(s,128,n?50:66),n&&(r.font="800 22px ui-rounded, sans-serif",r.fillText(n,128,92));const a=new je(i);return a.colorSpace=fe,a}function E0(s,t,e){const n=document.createElement("canvas");n.width=160,n.height=160;const i=n.getContext("2d");i.fillStyle=t,i.beginPath(),i.arc(80,80,76,0,Math.PI*2),i.fill(),i.strokeStyle=e,i.lineWidth=10,i.stroke(),i.fillStyle="#3f2c1b",i.font="900 48px ui-rounded, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(s,80,84);const r=new je(n);return r.colorSpace=fe,r}function Hr(s){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle=s==="raw"?"#e37f88":s==="seared"?"#7a3b1e":"#281b17",e.fillRect(0,0,256,256);for(let i=0;i<95;i++)e.fillStyle=s==="raw"?i%3===0?"#ffdce0":"#cf6672":s==="seared"?i%2===0?"#9c512c":"#572611":"#1a110e",e.beginPath(),e.arc(i*73%256,i*137%256,4+i%7,0,Math.PI*2),e.fill();if(s==="seared"){e.strokeStyle="rgba(42, 16, 6, 0.62)",e.lineWidth=12;for(let i=-60;i<300;i+=38)e.beginPath(),e.moveTo(i,0),e.lineTo(i+90,256),e.stroke()}const n=new je(t);return n.colorSpace=fe,n}function T0(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d"),e=t.createRadialGradient(128,105,16,128,128,145);e.addColorStop(0,"#f8be68"),e.addColorStop(.68,"#e09238"),e.addColorStop(1,"#b86b21"),t.fillStyle=e,t.fillRect(0,0,256,256),t.fillStyle="#fff5dc";for(let i=0;i<36;i++){const r=i*.85,a=18+i%6*15,o=128+Math.cos(r)*a,l=128+Math.sin(r)*a;t.save(),t.translate(o,l),t.rotate(r),t.beginPath(),t.ellipse(0,0,5.5,2.7,0,0,Math.PI*2),t.fill(),t.restore()}const n=new je(s);return n.colorSpace=fe,n}function A0(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");t.fillStyle="#ffd23f",t.fillRect(0,0,256,256),t.strokeStyle="#e09819",t.lineWidth=4;for(let n=0;n<24;n++){const i=n/24*Math.PI*2;t.beginPath(),t.moveTo(128+Math.cos(i)*38,128+Math.sin(i)*38),t.lineTo(128+Math.cos(i)*124,128+Math.sin(i)*124),t.stroke()}t.strokeStyle="rgba(130, 58, 12, 0.45)",t.lineWidth=9;for(let n=44;n<220;n+=44)t.beginPath(),t.moveTo(20,n),t.lineTo(236,n+14),t.stroke();const e=new je(s);return e.colorSpace=fe,e}function Ki(s=.34){const t=new bt,e=new Ot({color:"#68c74f",roughness:.56}),n=new Ot({color:"#8ae068",roughness:.52});for(let i=0;i<11;i++){const r=i/11*Math.PI*2,a=new C(new Zt(s*.38,10,8),i%2===0?e:n);a.scale.set(1.28,.24,1.05),a.position.set(Math.cos(r)*s*.68,i%2*.012,Math.sin(r)*s*.68),a.rotation.y=-r,a.rotation.z=.14,t.add(a)}return t}function R0(s,t=.22){const e=[];for(let o=0;o<=36;o++){const l=o/36,c=l*Math.PI*2*2.4,h=.03+l*t;e.push(new L(Math.cos(c)*h,Math.sin(l*Math.PI)*.01,Math.sin(c)*h))}const r=new Ja(e),a=s==="houseMayo"?"#fff4cf":"#e3392b";return new C(new ds(r,36,.022,8,!1),new Ot({color:a,roughness:.22,metalness:.05}))}function zs(s,t=1){const e=new bt,n=new Ot({color:"#27272e",roughness:.48}),i=new C(new at(.46,.03,.32,2,.01),n);i.position.y=.015,e.add(i);const r=new at(.52,.12,.026,2,.008);for(const l of[-1,1]){const c=new C(r,n);c.position.set(0,.065,l*.17),c.rotation.x=l*.24,e.add(c)}const a=new at(.026,.12,.36,2,.008);for(const l of[-1,1]){const c=new C(a,n);c.position.set(l*.24,.065,0),c.rotation.z=-l*.24,e.add(c)}const o=["#f6be3b","#eab02e","#ffd059","#df9f24"];for(let l=0;l<30;l++){const c=Math.floor(l/8),h=l%8,u=.21+l%4*.032,f=new C(new at(.038,.036,u,2,.008),new Ot({color:o[l%4],roughness:.44}));f.position.set(-.165+h*.047+(c%2*.014-.007),.065+c*.028,(l*13%7-3)*.014),f.rotation.y=(l*29%11-5)*.085,f.rotation.x=.12+c*.08+(l%3-1)*.06,f.castShadow=!0,e.add(f)}if(s){const l=[];for(let f=0;f<=20;f++){const d=f/20,v=-.17+d*.34,y=Math.sin(d*Math.PI*4.5)*.095,p=.162+Math.cos(d*Math.PI*2)*.01;l.push(new L(v,p,y))}const c=new Ja(l),h=new C(new ds(c,32,.018,8,!1),new Ot({color:"#ff7e47",roughness:.22}));e.add(h);const u=new Ot({color:"#1d3822",roughness:.75});for(let f=0;f<12;f++){const d=new C(new te(.022,.006,.012),u);d.position.set(-.14+f*.025,.182,Math.sin(f*1.9)*.065),d.rotation.y=f*.7,e.add(d)}}return e.scale.setScalar(t),e}function Vr(s,t=1,e=1){const n=Ri[s],i=new bt,r=new C(new Rt(.14,.105,.36,18),new Xs({color:"#ffffff",transparent:!0,opacity:.34,roughness:.12}));if(r.position.y=.18,i.add(r),t>.04){const o=.29*Math.min(1,t),l=new C(new Rt(.102+.03*t,.098,o,16),new Ot({color:n.liquidColor,roughness:.28}));l.position.y=.02+o/2,i.add(l)}const a=new Ot({color:"#eef9ff",roughness:.18});for(let o=0;o<3;o++){const l=new C(new at(.065,.055,.065,2,.01),a);l.position.set((o-1)*.04,.07+Math.min(.2,t*.22),o%2*.03-.015),l.rotation.set(o*.4,o*.6,.2),i.add(l)}if(t>=.96){const o=new C(new Rt(.132,.13,.045,16),new Ot({color:n.foamColor,roughness:.5}));o.position.y=.33,i.add(o);const l=new C(new Rt(.014,.014,.22,8),new Ot({color:"#2eb561",roughness:.4}));l.position.set(.03,.41,0),l.rotation.z=-.18,i.add(l)}return i.scale.setScalar(e),i}const Wr={exterior:{pos:new L(0,2.24,-10.2),look:new L(0,2.15,-4.5)},overview:{pos:new L(0,2.12,4.65),look:new L(0,1.48,-4.6)},kitchen:{pos:new L(4.45,2.88,1.38),look:new L(4.45,1.12,-.72)},cashier:{pos:new L(-5.68,1.88,-1.1),look:new L(-2.15,1.42,-1.1)},drawer:{pos:new L(-7.42,2.76,-.03),look:new L(-5.05,1.02,-.03)}};class C0{constructor(t,e){this.container=t,this.onWorldClick=e,this.renderer=new x0({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(t.clientWidth||1280,t.clientHeight||720),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Dl,this.renderer.toneMapping=Fa,this.renderer.toneMappingExposure=1.08,t.appendChild(this.renderer.domElement),this.scene=new Uh,this.scene.background=new $t("#cce9fa"),this.scene.fog=new Xa("#f2ede2",28,58),this.camera=new on(50,(t.clientWidth||1280)/(t.clientHeight||720),.1,90),this.camera.position.copy(this.currentCamPos),this.camera.lookAt(this.currentLook),this.loadCurrencyTextures(),this.setupLighting(),this.buildWideFreshTodayArchitecture(),this.buildDetailedStreetAndNeighbors(),this.buildLeftCashierStation(),this.buildCommercialChefPrepIsland(),this.buildRightDiningWing(),this.buildLiveWalkingPiggy(),this.buildWarmSunbeamsAndFairyLights(),window.addEventListener("resize",this.handleResize);const n=this.renderer.domElement;n.addEventListener("pointerdown",this.handlePointerDown),n.addEventListener("pointermove",this.handlePointerMove),n.addEventListener("pointerup",this.handlePointerUp)}container;onWorldClick;renderer;scene;camera;currentCamPos=Wr.exterior.pos.clone();currentLook=Wr.exterior.look.clone();targetStation="exterior";panX=0;isDragging=!1;dragStartX=0;dragMoved=!1;raycaster=new wd;pointer=new Pt;interactive=[];trayGlowRings=new Map;anchorWorld=new Map;texLoader=new vd;rmTextures={};texPattyRaw=Hr("raw");texPattySeared=Hr("seared");texPattyBurnt=Hr("burnt");texBun=T0();texPineapple=A0();texWaxPaper=w0();walkingPiggy;pigLegs=[];pigX=-.9;pigZ=-1.9;pigTargetX=1.2;pigTargetZ=-2.3;pigWait=1.4;piggyHop=0;counterPigWobble=0;counterPigDisplay;doorSignMesh;texDoorClosed=Wn("休息中","#f28c7d","#3a4a5e");texDoorOpen=Wn("营业中","#63c777","#ffffff");cashDrawer;cashDrawerOpen=!1;drawerHintRings=new Map;changeMatRing;regLcdCanvas;regLcdTex;lastLcdKey="";cardInsertedMesh;customerBillsGroup=new bt;changeStackGroup=new bt;supplyCrateStack=new bt;tablePlates=[];tableMessGroups=[];floorTrashGroup=new bt;grillPattyMeshes=new Map;grillGroup=new bt;grillEggGroup=new bt;spiceShakerMesh;fryerBasketGroup=new bt;fryerDrainBoat=new bt;drinkCupPreview=new bt;teaStreamGreen;teaStreamLemon;sauceBottleMayo;sauceBottleChilli;sauceBottleMentaiko;assemblyGroup=new bt;packPreviewGroup=new bt;steamPuffs=[];steamTimer=0;counterBagGroup=new bt;xmasBulbs=[];dustMotes;customerRigs=new Map;streetCars=[];streetWalkers=[];deliveryVan;vanProgress=-1;riderMoto;motoActive=!1;motoX=-15;clock=0;loadTex(t,e=1,n=1){const i=this.texLoader.load(t);return i.colorSpace=fe,(e>1||n>1)&&(i.wrapS=i.wrapT=Ni,i.repeat.set(e,n)),i}loadCurrencyTextures(){this.rmTextures[1]=Yi(1),this.rmTextures[5]=Yi(5),this.rmTextures[10]=Yi(10),this.rmTextures[20]=Yi(20),this.rmTextures[50]=Yi(50)}createCrispSheet(t,e=.52,n=.25){const i=this.mat("#f2eadc",.78),r=new Ot({map:this.rmTextures[t]??this.rmTextures[50],roughness:.48});return new C(new te(e,.004,n),[i,i,r,i,i,i])}handleResize=()=>{const t=this.container.clientWidth||window.innerWidth,e=this.container.clientHeight||window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e)};handlePointerDown=t=>{t.target===this.renderer.domElement&&(this.isDragging=this.targetStation==="overview",this.dragStartX=t.clientX,this.dragMoved=!1)};handlePointerMove=t=>{if(!this.isDragging||this.targetStation!=="overview")return;const e=t.clientX-this.dragStartX;Math.abs(e)>5&&(this.dragMoved=!0),this.panX=Math.max(-4.5,Math.min(4.8,this.panX-e*.012)),this.dragStartX=t.clientX};handlePointerUp=t=>{const e=this.dragMoved;if(this.isDragging=!1,this.dragMoved=!1,e||t.target!==this.renderer.domElement)return;const n=this.renderer.domElement.getBoundingClientRect();if(t.clientX<n.left||t.clientX>n.right||t.clientY<n.top||t.clientY>n.bottom)return;this.pointer.x=(t.clientX-n.left)/n.width*2-1,this.pointer.y=-((t.clientY-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);const i=this.interactive.filter(o=>this.targetStation==="kitchen"?o.action.type==="patty"||o.action.type==="kitchenTap":this.targetStation==="drawer"?o.action.type==="drawerDenom"||o.action.type==="undoDenom":this.targetStation==="cashier"?o.action.type==="takeCash"||o.action.type==="piggyCounter"||o.action.type==="piggyFloor"||o.action.type==="phone":o.action.type==="station"||o.action.type==="piggyFloor"||o.action.type==="piggyCounter"||o.action.type==="cleanTable"||o.action.type==="sweepFloor"||o.action.type==="phone"||o.action.type==="unpackCrate"),r=this.raycaster.intersectObjects(i.map(o=>o.obj),!0);if(r.length===0)return;let a=r[0].object;for(;a;){const o=i.find(l=>l.obj===a);if(o){this.onWorldClick(o.action);return}a=a.parent}};projectAnchor(t){const e=this.anchorWorld.get(t);if(!e)return{x:50,y:50,visible:!1};const n=e.clone().project(this.camera);return n.z>1?{x:50,y:50,visible:!1}:{x:(n.x*.5+.5)*100,y:(-n.y*.5+.5)*100,visible:!0}}setupLighting(){this.scene.add(new _d("#fff8ed","#d8c3a8",1.25));const t=new Sd("#ffefd4",1.22);t.position.set(-6,14,-9),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=1,t.shadow.camera.far=42;const e=16;t.shadow.camera.left=-e,t.shadow.camera.right=e,t.shadow.camera.top=e,t.shadow.camera.bottom=-e,t.shadow.bias=-.001,this.scene.add(t);for(const[n,i,r]of[[-3.8,3.8,-.8],[0,3.9,-1.2],[3.6,3.6,.2]]){const a=new yd("#ffe4b2",.82,15);a.position.set(n,i,r),this.scene.add(a)}}mat(t,e=.7,n=.03){return new Ot({color:t,roughness:e,metalness:n})}buildWideFreshTodayArchitecture(){const t=this.loadTex("./brand.jpg"),e=new Ot({map:t,roughness:.4}),n=new C(new xe(24,15),new Ot({map:M0(),roughness:.72}));n.rotation.x=-Math.PI/2,n.position.set(0,0,1.4),n.receiveShadow=!0,this.scene.add(n);const i=new C(new xe(24,15),new Ot({color:"#fce8d2",roughness:.9,side:Un}));i.rotation.x=Math.PI/2,i.position.set(0,4.45,1.4),this.scene.add(i);const r=this.mat("#f7e4cd",.85),a=new Ot({map:S0(),roughness:.8}),o=this.mat("#e86c5a",.6),l=this.mat("#488a7c",.62),c=this.mat("#f5b82e",.56);for(const E of[-11.2,11.2]){const P=new C(new te(.35,5.2,15),r);P.position.set(E,2.6,0),this.scene.add(P);const U=new C(new te(.4,1.32,14.8),a);U.position.set(E+(E<0?.04:-.04),.66,0),this.scene.add(U);const H=new C(new te(.44,.08,14.8),o);H.position.set(E+(E<0?.05:-.05),1.34,0),this.scene.add(H)}const h=new C(new xe(24,5.2),new Ot({color:"#f9e8d2",roughness:.85,side:Un}));h.position.set(0,2.6,6.8),h.rotation.y=Math.PI,this.scene.add(h);for(const E of[-1,1]){const P=E*6.9,U=new C(new te(9.2,1.32,.28),a);U.position.set(P,.66,-4.6),this.scene.add(U);const H=new C(new te(9.25,.09,.32),o);H.position.set(P,1.34,-4.6),this.scene.add(H);const N=new C(new te(9.25,.1,.32),o);N.position.set(P,.05,-4.6),this.scene.add(N);const z=new C(new te(9.2,1.44,.28),r);z.position.set(P,2.08,-4.6),this.scene.add(z);for(const K of[P-4,P+4]){const tt=new C(new te(1.2,.96,.28),r);tt.position.set(K,3.28,-4.6),this.scene.add(tt)}const O=new C(new at(6.85,.11,.32,2,.02),l);O.position.set(P,3.71,-4.6),this.scene.add(O);const B=new C(new at(6.85,.11,.32,2,.02),l);B.position.set(P,2.85,-4.6),this.scene.add(B);for(const K of[P-3.36,P,P+3.36]){const tt=new C(new te(.11,.88,.32),l);tt.position.set(K,3.28,-4.6),this.scene.add(tt)}const q=new C(new xe(6.65,.78),new Xt({color:"#e6f6ff",transparent:!0,opacity:.14,side:We}));q.position.set(P,3.28,-4.6),this.scene.add(q);const G=new C(new at(6.95,.07,.4,2,.02),this.mat("#f7ebd6"));G.position.set(P,2.79,-4.54),this.scene.add(G)}for(const E of[-2.3,-1.08,1.08,2.3]){const P=new C(new at(.18,3.75,.32,2,.03),l);P.position.set(E,1.875,-4.6),P.castShadow=!0,this.scene.add(P)}const u=new C(new at(4.8,.32,.36,2,.04),l);u.position.set(0,3.64,-4.6),this.scene.add(u);for(const E of[-1.69,1.69]){const P=new C(new at(1.12,.85,.28,2,.03),l);P.position.set(E,.425,-4.6),this.scene.add(P);const U=new C(new at(1.18,.08,.44,2,.02),this.mat("#fff4df"));U.position.set(E,.86,-4.52),this.scene.add(U)}const f=new bt,d=new C(new te(2.08,.1,.18),o);d.position.set(0,3.18,-4.6),f.add(d);for(const E of[-.98,0,.98]){const P=new C(new te(.08,3.18,.16),o);P.position.set(E,1.59,-4.6),f.add(P)}const v=new Xt({color:"#ffffff",transparent:!0,opacity:.68});for(let E=-4;E<=4;E++){if(E===0)continue;const P=new C(new vn(.036,10),v);P.position.set(E*.2,1.62,-4.58),f.add(P)}this.scene.add(f),this.doorSignMesh=new C(new at(.82,.42,.05,2,.02),new Ot({map:this.texDoorClosed,roughness:.45})),this.doorSignMesh.position.set(1.69,1.85,-4.52),this.scene.add(this.doorSignMesh);const y=new C(new at(1.9,.03,.98,2,.01),o);y.position.set(0,.015,-3.82),this.scene.add(y);const p=new bt,m=new C(new Rt(.2,.15,.42,14),this.mat("#aeb6bf"));m.position.y=.21,p.add(m);for(let E=0;E<4;E++){const P=new C(new Rt(.014,.014,.36,6),this.mat("#589c56"));P.position.set((E-1.5)*.05,.5,E%2*.04),P.rotation.z=(E-1.5)*.1,p.add(P);const U=new C(new Zt(.048,8,8),this.mat(E%2===0?"#f26b7a":"#ffd24c"));U.scale.y=1.3,U.position.set((E-1.5)*.07,.68,E%2*.04),p.add(U)}p.position.set(-1.32,0,-3.95),this.scene.add(p);const _=new bt;for(let E=0;E<4;E++){const P=new C(new at(1.18,.04,.22,2,.01),this.mat("#d89c5c"));P.position.set(0,.12,-.36+E*.24),P.castShadow=!0,_.add(P)}for(const E of[-.45,0,.45]){const P=new C(new te(.14,.1,.96),this.mat("#b87c42"));P.position.set(E,.05,0),_.add(P)}_.position.set(1.68,0,-3.88),this.scene.add(_),this.supplyCrateStack.position.set(1.68,.14,-3.88),this.scene.add(this.supplyCrateStack),this.interactive.push({obj:_,action:{type:"unpackCrate"}}),this.interactive.push({obj:this.supplyCrateStack,action:{type:"unpackCrate"}}),this.anchorWorld.set("pallet_crates",new L(1.68,.78,-3.88));for(const E of[-3.6,3.8]){const P=new bt,U=new C(new Rt(.055,.09,3.3,10),this.mat("#28303b",.5));U.position.y=1.65,P.add(U);const H=new C(new Rt(.22,.14,.42,6),new Ot({color:"#fff8d9",emissive:"#ffe48f",emissiveIntensity:.75}));H.position.y=3.42,P.add(H);const N=new C(new oi(.27,.18,6),this.mat("#28303b"));N.position.y=3.72,P.add(N),P.position.set(E,0,-6.85),this.scene.add(P)}const w=new bt,b=new C(new at(.56,.82,.08,2,.02),new Ot({map:Wn("今日现煎","#2b3036","#ffe380","招牌菠萝猪堡")}));b.position.y=.44,b.rotation.y=Math.PI-.15,w.add(b),w.position.set(-2.55,0,-5.45),this.scene.add(w);const A=new C(new xe(2.7,1.05),e);A.position.set(6.4,2.15,-4.42),this.scene.add(A);const T=new C(new te(24,2.2,.45),this.mat("#fae5cb",.85));T.position.set(0,4.85,-4.7),this.scene.add(T);const g=new bt;for(let E=0;E<16;E++){const P=new C(new at(1.04,.13,1.35,2,.03),this.mat(E%2===0?"#b8292f":"#f7b500",.6));P.position.set(-7.5+E*1,0,0),g.add(P)}g.position.set(0,3.68,-5.32),g.rotation.x=-.28,this.scene.add(g);const S=new C(new at(5.2,1.85,.16,2,.04),c);S.position.set(0,4.72,-5.02),this.scene.add(S);const D=new C(new xe(4.95,1.65),e);D.position.set(0,4.72,-5.11),D.rotation.y=Math.PI,this.scene.add(D);for(const[E,P]of[[-.85,-2.6],[2.65,-2.6],[-3.8,-1],[3.8,.2]]){const U=new C(new Rt(.016,.016,1.4,6),this.mat("#432d22"));U.position.set(E,3.85,P),this.scene.add(U);const H=new C(new oi(.32,.28,18),c);H.position.set(E,3.12,P),this.scene.add(H)}}buildWarmSunbeamsAndFairyLights(){const t=b0(),e=new Xt({map:t,transparent:!0,opacity:.22,depthWrite:!1,side:We});for(const l of[-3.2,.2,3.4]){const c=new C(new xe(2.6,5.2),e);c.position.set(l,1.95,-2.2),c.rotation.z=-.34,c.rotation.x=-.22,this.scene.add(c)}const n=48,i=new Float32Array(n*3);for(let l=0;l<n;l++)i[l*3]=(Math.random()-.5)*14,i[l*3+1]=.5+Math.random()*3,i[l*3+2]=-4.2+Math.random()*6.5;const r=new Be;r.setAttribute("position",new Kn(i,3)),this.dustMotes=new $h(r,new sc({color:"#fffdf0",size:.055,transparent:!0,opacity:.55})),this.scene.add(this.dustMotes);const a=this.mat("#3d5e45",.85),o=[[new L(-2.3,3.45,-4.45),new L(0,3.24,-4.45)],[new L(0,3.24,-4.45),new L(2.3,3.45,-4.45)],[new L(-6.8,3.62,-4.45),new L(-3.6,3.42,-4.45)],[new L(3.6,3.42,-4.45),new L(6.8,3.62,-4.45)]];for(const[l,c]of o){const h=l.clone().lerp(c,.5);h.y-=.14;const u=new Qa(l,h,c);this.scene.add(new C(new ds(u,16,.02,6,!1),a));for(let f=1;f<=5;f++){const d=u.getPoint(f/6),v=f%2===0?"#ffe373":"#ff6e78",y=new C(new Zt(.052,8,8),new Ot({color:v,emissive:v,emissiveIntensity:1}));y.position.copy(d),this.scene.add(y),this.xmasBulbs.push(y)}}}buildLeftCashierStation(){const t=new bt;t.position.set(-4.55,0,-1.1);const e=new C(new at(1.48,1.04,3.65,3,.05),this.mat("#b4d4c6",.72));e.position.y=.52,e.castShadow=!0,e.receiveShadow=!0,t.add(e);const n=new C(new at(1.66,.11,3.85,3,.04),this.mat("#e5ba82",.6));n.position.y=1.08,n.castShadow=!0,n.receiveShadow=!0,t.add(n);const i=new C(new Rt(.025,.025,.55,8),this.mat("#432d22"));i.position.set(-.1,1.42,-1.45),t.add(i);const r=new C(new at(.95,.34,.06,2,.02),new Ot({map:bl("收银台","#d9534f"),roughness:.45}));r.position.set(-.1,1.72,-1.45),r.rotation.y=.45,t.add(r),this.counterPigDisplay=new bt;const a=new C(new Rt(.2,.22,.05,16),this.mat("#d99b26",.4,.3));a.position.y=.025,this.counterPigDisplay.add(a);const o=new C(new Zt(.18,16,14),this.mat("#ffd4dc",.3,.1));o.scale.set(1.1,.92,.95),o.position.y=.18,this.counterPigDisplay.add(o);const l=new C(new te(.09,.015,.02),this.mat("#432d22"));l.position.set(0,.34,0),this.counterPigDisplay.add(l);const c=new C(new Rt(.06,.065,.04,12),this.mat("#f598a8",.35));c.rotation.z=-Math.PI/2,c.position.set(.19,.17,0),this.counterPigDisplay.add(c),this.counterPigDisplay.position.set(.18,1.14,-1.38),t.add(this.counterPigDisplay),this.interactive.push({obj:this.counterPigDisplay,action:{type:"piggyCounter"}}),this.customerBillsGroup.position.set(.32,1.142,.25),t.add(this.customerBillsGroup);const h=new C(new te(.75,.12,.85),new Xt({visible:!1}));this.customerBillsGroup.add(h),this.interactive.push({obj:this.customerBillsGroup,action:{type:"takeCash"}}),this.anchorWorld.set("take_cash",new L(-4.23,1.26,-.85));const u=new bt;u.add($n(.22,.16,.34,"#a6dec6"));const f=new C(new Rt(.008,.008,.28,6),this.mat("#525c68"));f.position.set(0,.18,-.1),f.rotation.x=.25,u.add(f),u.position.set(-.42,1.2,-1.68),u.rotation.y=.35,t.add(u);const d=new bt,v=new C(new at(.32,.11,.42,2,.02),this.mat("#434954",.5));v.position.y=.055,d.add(v);const y=new C(new xe(.2,.22),new Xt({color:"#e6f7ef"}));y.rotation.x=-Math.PI/2,y.rotation.z=-Math.PI/2,y.position.set(-.02,.115,-.05),d.add(y);const p=new C(new at(.16,.07,.34,2,.01),this.mat("#343942"));p.position.set(.06,.04,.32),d.add(p),this.cardInsertedMesh=new C(new at(.015,.13,.2,2,.005),this.mat("#4aa3b5",.35)),this.cardInsertedMesh.position.set(.06,.11,.26),this.cardInsertedMesh.visible=!1,d.add(this.cardInsertedMesh),d.position.set(-.34,1.13,-.95),t.add(d);const m=new bt,_=new C(new Rt(.27,.28,.026,26),this.mat("#4c9699",.58));_.position.y=.013,m.add(_),this.changeMatRing=new C(new ci(.28,.33,26),new Xt({color:"#ef4444",side:We})),this.changeMatRing.rotation.x=-Math.PI/2,this.changeMatRing.position.y=.02,this.changeMatRing.visible=!1,m.add(this.changeMatRing),m.position.set(-.32,1.14,-.18),t.add(m),this.interactive.push({obj:m,action:{type:"undoDenom"}}),this.anchorWorld.set("change_mat",new L(-4.87,1.16,-1.28)),this.regLcdCanvas=document.createElement("canvas"),this.regLcdCanvas.width=384,this.regLcdCanvas.height=240,this.regLcdTex=new je(this.regLcdCanvas),this.regLcdTex.colorSpace=fe,this.drawRegisterLcd(0,0,0,!1);const w=new bt,b=new C(new at(.52,.13,.58,3,.03),this.mat("#f2e6d5",.55));b.position.y=.065,w.add(b),["#eb655b","#77c9a4","#f5cb5c"].forEach((O,B)=>{const q=new C(new Rt(.04,.04,.03,12),this.mat(O,.4));q.position.set(-.18,.14,-.14+B*.14),w.add(q)});const A=new C(new at(.1,.44,.68,2,.03),this.mat("#fff8eb",.5));A.position.set(-.06,.36,0),A.rotation.z=.24,w.add(A);const T=new C(new xe(.6,.37),new Xt({map:this.regLcdTex}));T.position.set(-.118,.365,0),T.rotation.y=-Math.PI/2,T.rotation.x=0;const g=new bt;g.position.set(-.06,.36,0),g.rotation.z=.24,T.position.set(-.055,0,0),g.add(T),w.add(g),w.scale.setScalar(.8),w.position.set(-.18,1.14,.62),t.add(w);const S=new bt,D=new C(new Rt(.14,.14,.26,16),new Xs({color:"#ffffff",transparent:!0,opacity:.38,roughness:.12}));D.position.y=.13,S.add(D);for(let O=0;O<7;O++){const B=new C(new li(.048,0),this.mat(["#ff6b7a","#ffd24c","#5bc0eb","#70d68a"][O%4],.4));B.position.set((O%3-1)*.045,.06+Math.floor(O/3)*.055,(O*7%3-1)*.04),S.add(B)}const E=new C(new Rt(.155,.155,.065,16),this.mat("#e85d4e",.42));E.position.y=.28,S.add(E),S.position.set(-.34,1.14,1.26),t.add(S),this.cashDrawer=new bt,this.cashDrawer.add($n(1.32,.16,2.08,"#8c5835"));const P=new C(new at(.08,.19,2.12,2,.02),this.mat("#f2ebe1",.6));P.position.set(-.66,.02,0),this.cashDrawer.add(P);const U=new C(new at(.09,.05,.56,2,.015),this.mat("#eb655b",.45));U.position.set(-.71,.02,0),this.cashDrawer.add(U);const H=[{val:50},{val:20},{val:10},{val:5},{val:1}],N=this.mat("#cfd8e2",.24,.78);H.forEach((O,B)=>{const q=-.76+B*.38,G=new C(new at(.6,.06,.34,2,.012),this.mat("#54331d",.8));G.position.set(.24,.05,q),this.cashDrawer.add(G);const K=new bt;K.position.set(.24,.082,q);for(let xt=0;xt<5;xt++){const Dt=this.createCrispSheet(O.val,.5,.245);Dt.position.set(xt%2*.006,xt*.0055,(xt*3%3-1)*.004),Dt.rotation.y=(xt-2)*.016,K.add(Dt)}const tt=new C(new te(.56,.1,.32),new Xt({visible:!1}));tt.position.y=.03,K.add(tt),this.cashDrawer.add(K);const Mt=new C(new at(.022,.014,.22,2,.004),N);Mt.position.set(.18,.116,q),this.cashDrawer.add(Mt);const wt=new C(new at(.3,.014,.022,2,.004),N);wt.position.set(.33,.116,q),this.cashDrawer.add(wt);const Z=new C(new xe(.26,.095),new Xt({map:Wn(`RM${O.val}`,"#fff8e8","#3d291a")}));Z.rotation.x=-Math.PI/2,Z.rotation.z=-Math.PI/2,Z.position.set(-.05,.115,q),this.cashDrawer.add(Z);const lt=new C(new ci(.16,.21,22),new Xt({color:"#38ef7d",side:We}));lt.rotation.x=-Math.PI/2,lt.position.set(.24,.13,q),lt.visible=!1,this.cashDrawer.add(lt),this.drawerHintRings.set(O.val,lt),this.interactive.push({obj:K,action:{type:"drawerDenom",value:O.val}}),this.interactive.push({obj:G,action:{type:"drawerDenom",value:O.val}})});const z=[{val:.5,label:"50¢",bg:"#f7cf54",ring:"#d4a020",z:-.64},{val:.2,label:"20¢",bg:"#f2be3d",ring:"#c48c16",z:0},{val:.1,label:"10¢",bg:"#dde3ea",ring:"#a8b3bf",z:.64}];for(const O of z){const B=new C(new at(.46,.09,.58,2,.03),this.mat("#54331d",.8));B.position.set(-.36,.06,O.z),this.cashDrawer.add(B);const q=new bt;q.position.set(-.34,.11,O.z);const G=E0(O.label,O.bg,O.ring);G.center.set(.5,.5),G.rotation=-Math.PI/2;const K=[this.mat(O.ring,.3,.55),new Ot({map:G,roughness:.3,metalness:.35}),this.mat(O.ring,.3,.55)];for(let wt=0;wt<5;wt++){const Z=new C(new Rt(.11,.11,.032,18),K);Z.position.set((wt%2-.5)*.08,wt*.012,(wt*3%3-1)*.09),q.add(Z)}this.cashDrawer.add(q);const tt=new C(new xe(.26,.1),new Xt({map:Wn(O.label,"#fff8e8","#3d291a")}));tt.rotation.x=-Math.PI/2,tt.rotation.z=-Math.PI/2,tt.position.set(-.58,.135,O.z),this.cashDrawer.add(tt);const Mt=new C(new ci(.16,.21,22),new Xt({color:"#38ef7d",side:We}));Mt.rotation.x=-Math.PI/2,Mt.position.set(-.34,.18,O.z),Mt.visible=!1,this.cashDrawer.add(Mt),this.drawerHintRings.set(O.val,Mt),this.interactive.push({obj:q,action:{type:"drawerDenom",value:O.val}}),this.interactive.push({obj:B,action:{type:"drawerDenom",value:O.val}})}this.cashDrawer.position.set(-.15,.92,.95),t.add(this.cashDrawer),this.changeStackGroup.position.set(-.32,1.168,-.18),t.add(this.changeStackGroup),this.counterBagGroup.position.set(.24,1.15,-.2),t.add(this.counterBagGroup),this.scene.add(t),this.interactive.push({obj:t,action:{type:"station",station:"cashier"}})}addTrayGlow(t,e,n=.34,i=.04){const r=new C(new ci(n*.86,n*1.06,28),new Xt({color:"#3ee05c",side:We,transparent:!0,opacity:.95}));r.rotation.x=-Math.PI/2,r.position.y=i,r.visible=!1,t.add(r),this.trayGlowRings.set(e,r)}buildCommercialChefPrepIsland(){const t=new bt;t.position.set(4.45,0,-.95);const e=new C(new at(4.86,1,1.88,3,.06),this.mat("#b4d4c6",.72));e.position.y=.5,e.castShadow=!0,e.receiveShadow=!0,t.add(e);const n=new C(new at(5.04,.1,2,3,.04),this.mat("#e8edf2",.34,.28));n.position.y=1.03,n.receiveShadow=!0,t.add(n);const i=new C(new Rt(.022,.022,.48,8),this.mat("#432d22"));i.position.set(-2.22,1.34,-.82),t.add(i);const r=new C(new at(.82,.3,.05,2,.02),new Ot({map:bl("厨房","#e6942e"),roughness:.45}));r.position.set(-2.22,1.6,-.82),r.rotation.y=-.3,t.add(r);const a=new C(new at(4.08,.18,.68,2,.03),this.mat("#cfd7df",.32,.42));a.position.set(-.34,1.15,-.56),t.add(a);const o=(nt,St,oe="#2a313b")=>{const Lt=new bt;Lt.position.set(nt,1.24,-.56);const ee=new C(new at(.62,.04,.54,2,.015),this.mat("#dce3eb",.28,.5));Lt.add(ee);const se=new C(new at(.54,.03,.46,2,.01),this.mat(oe,.6));se.position.y=.012,Lt.add(se);const Gt=new C(new xe(.46,.145),new Xt({map:Bs(St,"#e8a838")}));Gt.position.set(0,.042,.255),Gt.rotation.x=-.68,Lt.add(Gt);const Qt=new C(new te(.58,.18,.52),new Xt({visible:!1}));return Qt.position.y=.05,Lt.add(Qt),t.add(Lt),Lt},l=o(-2.02,"面包","#7d4f2b");for(const[nt,St]of[[-.12,-.07],[.13,-.07],[0,.09]]){const oe=new C(new Zt(.145,16,10,0,Math.PI*2,0,Math.PI*.55),new Ot({map:this.texBun,roughness:.44}));oe.position.set(nt,.03,St),l.add(oe)}this.addTrayGlow(l,"tray_bun",.34,.04),this.interactive.push({obj:l,action:{type:"kitchenTap",target:"bun"}});const c=o(-1.35,"生菜","#d9f2f7"),h=Ki(.24);h.position.y=.05,c.add(h),this.addTrayGlow(c,"tray_lettuce",.34,.04),this.interactive.push({obj:c,action:{type:"kitchenTap",target:"lettuce"}});const u=o(-.68,"猪肉饼","#dceff5"),f=new Ot({map:this.texPattyRaw,roughness:.56});for(let nt=0;nt<4;nt++){const St=new C(new Rt(.125,.125,.055,18),f);St.position.set(nt%2===0?-.11:.11,.05+Math.floor(nt/2)*.045,nt<2?-.08:.08),u.add(St)}this.addTrayGlow(u,"tray_patty",.34,.04),this.interactive.push({obj:u,action:{type:"kitchenTap",target:"patty"}});const d=o(-.01,"芝士","#2f3540");for(let nt=0;nt<3;nt++){const St=new C(new at(.3,.028,.3,2,.01),this.mat("#ffc229",.4));St.position.y=.04+nt*.03,St.rotation.y=nt*.14,d.add(St)}this.addTrayGlow(d,"tray_cheese",.34,.04),this.interactive.push({obj:d,action:{type:"kitchenTap",target:"cheese"}});const v=o(.66,"烤菠萝","#2f3540"),y=new Ot({map:this.texPineapple,roughness:.36});for(let nt=0;nt<2;nt++){const St=new C(new Ln(.12,.044,10,20),y);St.rotation.x=Math.PI/2,St.position.y=.055+nt*.058,v.add(St)}this.addTrayGlow(v,"tray_pineapple",.34,.04),this.interactive.push({obj:v,action:{type:"kitchenTap",target:"pineapple"}});const p=o(1.33,"鲜鸡蛋","#d9c6ab"),m=this.mat("#d89a6c",.48);for(let nt=0;nt<2;nt++)for(let St=0;St<3;St++){const oe=new C(new Zt(.068,12,10),m);oe.scale.set(.88,1.22,.88),oe.position.set(-.14+St*.14,.075,-.07+nt*.13),p.add(oe)}this.addTrayGlow(p,"tray_egg_carton",.34,.04),this.interactive.push({obj:p,action:{type:"kitchenTap",target:"egg_carton"}});const _=new bt;_.position.set(-1.96,1.08,.34);const w=new C(new at(.74,.18,.9,2,.03),this.mat("#b8c2cc",.3,.5));w.position.y=.09,_.add(w);const b=new C(new at(.6,.04,.44,2,.01),new Ot({color:"#f5a623",emissive:"#d47508",emissiveIntensity:.42,roughness:.18}));b.position.set(0,.165,-.15),_.add(b),this.fryerBasketGroup.position.set(0,.22,-.15);const A=new C(new at(.48,.08,.36,2,.01),this.mat("#d8e0e8",.25,.7));this.fryerBasketGroup.add(A);const T=new C(new at(.06,.03,.28,2,.01),this.mat("#282d36"));T.position.set(0,.06,.28),T.rotation.x=-.25,this.fryerBasketGroup.add(T),_.add(this.fryerBasketGroup),this.fryerDrainBoat.position.set(0,.18,.22),_.add(this.fryerDrainBoat);const g=new C(new xe(.48,.145),new Xt({map:Bs("炸脆薯","#f59e0b")}));g.position.set(0,.19,.44),g.rotation.x=-.68,_.add(g);const S=new C(new te(.8,.36,.94),new Xt({visible:!1}));S.position.y=.18,_.add(S),this.addTrayGlow(_,"tray_fryer",.42,.03),t.add(_),this.interactive.push({obj:_,action:{type:"kitchenTap",target:"fryer"}}),this.anchorWorld.set("fryer_vat",new L(4.45-1.96,1.38,-.95+.26));const D=new C(new at(1.18,.14,.96,3,.03),this.mat("#87919c",.32,.45));D.position.set(-.92,1.13,.34),t.add(D);for(const nt of[-1.24,-.92,-.6]){const St=new C(new Rt(.038,.038,.05,12),this.mat("#2c313b"));St.rotation.x=Math.PI/2,St.position.set(nt,1.13,.84),t.add(St)}const E=new C(new at(1.08,.04,.84,2,.02),new Ot({color:"#323238",roughness:.45,emissive:"#6b2814",emissiveIntensity:.35}));E.position.set(-.92,1.21,.34),t.add(E);const P=new bt;P.position.set(-.62,1.24,.52);const U=new C(new Ln(.17,.018,10,24),this.mat("#d8e1eb",.22,.8));U.rotation.x=Math.PI/2,U.position.y=.015,P.add(U),P.add(this.grillEggGroup);const H=new C(new Rt(.24,.24,.22,16),new Xt({visible:!1}));H.position.y=.08,P.add(H),this.addTrayGlow(P,"tray_grill_egg",.22,.02),t.add(P),this.interactive.push({obj:P,action:{type:"kitchenTap",target:"grill_egg"}}),this.anchorWorld.set("grill_egg",new L(4.45-.62,1.44,-.95+.52));const N=new bt,z=new C(new at(.82,.07,.74,3,.03),this.mat("#e3b476",.62));z.receiveShadow=!0,N.add(z);const O=new C(new xe(.66,.56),new Ot({map:this.texWaxPaper,roughness:.65}));O.rotation.x=-Math.PI/2,O.position.y=.038,N.add(O),N.position.set(.12,1.11,.44),t.add(N);const B=new bt;B.position.set(1.08,1.08,.42);const q=new C(new at(1.06,.065,.34,2,.02),this.mat("#7d4e2d",.65));q.position.y=.032,q.castShadow=!0,B.add(q),this.spiceShakerMesh=this.buildLabeledBottle("黑椒","#5c3d28","#6b4423","#d8dee8",!0),this.spiceShakerMesh.position.set(-.39,.06,-.02),this.addTrayGlow(this.spiceShakerMesh,"tray_spice",.145,.01),B.add(this.spiceShakerMesh),this.interactive.push({obj:this.spiceShakerMesh,action:{type:"kitchenTap",target:"spice"}}),this.sauceBottleMayo=this.buildLabeledBottle("白酱","#fff4cf","#e09f24","#e09f24",!1),this.sauceBottleMayo.position.set(-.13,.06,-.02),this.addTrayGlow(this.sauceBottleMayo,"tray_sauce_mayo",.145,.01),B.add(this.sauceBottleMayo),this.interactive.push({obj:this.sauceBottleMayo,action:{type:"kitchenTap",target:"sauce_mayo"}}),this.sauceBottleChilli=this.buildLabeledBottle("甜辣酱","#d62828","#dc2626","#f97316",!1),this.sauceBottleChilli.position.set(.13,.06,-.02),this.addTrayGlow(this.sauceBottleChilli,"tray_sauce_chilli",.145,.01),B.add(this.sauceBottleChilli),this.interactive.push({obj:this.sauceBottleChilli,action:{type:"kitchenTap",target:"sauce_chilli"}}),this.sauceBottleMentaiko=this.buildLabeledBottle("明太子","#ff784f","#f97316","#fff5eb",!1),this.sauceBottleMentaiko.position.set(.39,.06,-.02),this.addTrayGlow(this.sauceBottleMentaiko,"tray_mentaiko",.145,.01),B.add(this.sauceBottleMentaiko),this.interactive.push({obj:this.sauceBottleMentaiko,action:{type:"kitchenTap",target:"mentaiko"}}),t.add(B);const G=new bt;G.position.set(1.96,1.08,-.36);const K=new C(new at(.76,.22,.46,2,.025),this.mat("#8b95a1",.3,.62));K.position.set(0,.11,-.06),G.add(K);const tt=new C(new at(.74,.04,.28,2,.015),this.mat("#525b66",.35,.55));tt.position.set(0,.02,.24),G.add(tt);const Mt=(nt,St,oe,Lt,ee,se,Gt)=>{const Qt=new bt;Qt.position.set(nt,.22,-.06);const Se=new C(new Rt(.155,.155,.42,22),new Xs({color:"#ffffff",transparent:!0,opacity:.28,roughness:.08}));Se.position.y=.21,Qt.add(Se);const Ue=new C(new Rt(.142,.142,.34,20),new Ot({color:oe,roughness:.22}));Ue.position.y=.18,Qt.add(Ue);for(let k=0;k<4;k++){const Te=new C(new at(.048,.042,.048,2,.008),this.mat("#eefaff",.15));Te.position.set(Math.cos(k*1.6)*.065,.32,Math.sin(k*1.6)*.065),Qt.add(Te)}if(ee)for(let k=0;k<2;k++){const Te=new C(new Rt(.055,.055,.015,14),this.mat("#ffd93b",.35));Te.rotation.x=.9,Te.position.set(k===0?-.06:.06,.27+k*.05,.07),Qt.add(Te)}const pe=new C(new Rt(.162,.165,.045,22),this.mat("#cfd8e3",.24,.78));pe.position.y=.43,Qt.add(pe);const tn=new C(new Zt(.032,10,10),this.mat("#2e3540"));tn.position.y=.47,Qt.add(tn);const be=new C(new Rt(.022,.022,.12,10),this.mat("#dce4ed",.2,.85));be.rotation.x=Math.PI/2,be.position.set(0,.03,.18),Qt.add(be);const $e=new C(new Rt(.016,.014,.06,10),this.mat("#dce4ed",.2,.85));$e.position.set(0,0,.23),Qt.add($e);const Xe=new C(new xe(.26,.11),new Xt({map:Wn(St,Lt,"#ffffff")}));Xe.position.set(0,.16,.162),Qt.add(Xe);const qe=new C(new te(.35,.56,.46),new Xt({visible:!1}));qe.position.set(0,.2,.06),Qt.add(qe),this.addTrayGlow(Qt,Gt,.2,-.18),G.add(Qt),this.interactive.push({obj:Qt,action:{type:"kitchenTap",target:se}})};Mt(-.19,"绿茶","#5cb866","#2c8a43",!1,"drink_green","tray_drink_green"),Mt(.19,"柠茶","#c96d28","#b85614",!0,"drink_lemon","tray_drink_lemon"),this.teaStreamGreen=new C(new Rt(.012,.012,.2,8),new Xt({color:"#63c46e"})),this.teaStreamGreen.position.set(-.19,.12,.17),this.teaStreamGreen.visible=!1,G.add(this.teaStreamGreen),this.teaStreamLemon=new C(new Rt(.012,.012,.2,8),new Xt({color:"#d47528"})),this.teaStreamLemon.position.set(.19,.12,.17),this.teaStreamLemon.visible=!1,G.add(this.teaStreamLemon),this.drinkCupPreview.position.set(0,.04,.22),G.add(this.drinkCupPreview),t.add(G),this.anchorWorld.set("drink_tap",new L(4.45+1.96,1.48,-.95-.14));const wt=new bt;wt.position.set(1.98,1.08,.44);const Z=new C(new at(.72,.04,.68,2,.015),this.mat("#d8a165",.65));Z.position.y=.02,wt.add(Z);for(let nt=0;nt<3;nt++){const St=new C(new at(.3,.028,.28,2,.008),this.mat(nt%2===0?"#f5b82e":"#c9333d",.55));St.position.set(-.16,.055+nt*.03,-.1),wt.add(St)}const lt=new C(new Rt(.085,.085,.075,16),this.mat("#f58ea0",.45));lt.rotation.z=Math.PI/2,lt.position.set(.2,.11,-.1),wt.add(lt);const xt=new C(new xe(.48,.145),new Xt({map:Bs("打包·出餐","#46a85b")}));xt.position.set(0,.055,.33),xt.rotation.x=-.68,wt.add(xt),this.packPreviewGroup.position.set(.02,.05,.08),wt.add(this.packPreviewGroup);const Dt=new C(new te(.8,.48,.72),new Xt({visible:!1}));Dt.position.y=.22,wt.add(Dt),this.addTrayGlow(wt,"tray_pack",.42,.03),t.add(wt),this.interactive.push({obj:wt,action:{type:"kitchenTap",target:"pack"}}),this.interactive.push({obj:N,action:{type:"kitchenTap",target:"pack"}}),this.grillGroup.position.set(4.45-.92,1.24,-.95+.34),this.scene.add(this.grillGroup),this.assemblyGroup.position.set(4.45+.12,1.15,-.95+.44),this.scene.add(this.assemblyGroup),this.scene.add(t),this.interactive.push({obj:t,action:{type:"station",station:"kitchen"}})}buildLabeledBottle(t,e,n,i,r){const a=new bt,o=y0(t,e),l=new C(new Rt(.08,.086,.21,20),[new Ot({map:o,roughness:.32}),this.mat(e,.36),this.mat(e,.36)]);l.rotation.y=-Math.PI/2,l.position.y=.105,l.castShadow=!0,a.add(l);const c=new C(new Rt(.072,.082,.046,16),this.mat(i,r?.24:.35,r?.78:.05));if(c.position.y=.232,a.add(c),r){const f=new C(new Zt(.025,10,10),this.mat("#e2e8f0",.2,.85));f.position.y=.276,a.add(f)}else{const f=new C(new oi(.026,.078,12),this.mat(i,.32));f.position.y=.292,a.add(f)}const h=new C(new xe(.244,.116),new Xt({map:Bs(t,n)}));h.position.set(0,.038,.155),h.rotation.x=-.74,a.add(h);const u=new C(new Rt(.096,.102,.29,14),new Xt({visible:!1}));return u.position.set(0,.145,0),a.add(u),a}buildRightDiningWing(){this.tablePlates=[],this.tableMessGroups=[];for(let e=0;e<Ci.length;e++){const n=Ci[e],i=new bt,r=new C(new at(1.18,.08,.88,3,.035),this.mat("#e4b77d",.62));r.position.y=.76,r.castShadow=!0,r.receiveShadow=!0,i.add(r);for(const _ of[-.44,.44])for(const w of[-.32,.32]){const b=new C(new Rt(.038,.045,.74,10),this.mat("#8f5d38"));b.position.set(_,.37,w),i.add(b)}const a=new C(new at(.18,.14,.05,2,.01),new Ot({map:Wn(`${e+1}`,"#c93838","#fff8e6")}));a.position.set(-.42,.86,-.26),i.add(a);const o=new bt;o.add($n(.54,.03,.38,"#d49b5a"));const l=this.buildBurgerPigModel(.36,!1);l.position.set(-.11,.02,0),o.add(l);const c=zs(!0,.42);c.position.set(.13,.02,0),o.add(c),o.position.set(0,.81,.1),o.visible=!1,i.add(o),this.tablePlates.push(o);const h=new bt;h.position.set(0,.81,.06);const u=$n(.5,.025,.35,"#cfa068");h.add(u);for(let _=0;_<3;_++){const w=new C(new li(.065,0),this.mat(_%2===0?"#fff5e6":"#f28e85",.85));w.position.set(-.12+_*.11,.055,_%2*.06-.03),w.rotation.set(_,_*.7,.4),h.add(w)}const f=new C(new Rt(.065,.05,.16,12),new Xs({color:"#ffffff",transparent:!0,opacity:.45}));f.position.set(.16,.09,-.06),f.rotation.z=.25,h.add(f);const d=this.createCrispSheet(1,.22,.11);d.position.set(-.34,.01,.18),d.rotation.y=.32,h.add(d);const v=new C(new te(1.18,.45,.88),new Xt({visible:!1}));v.position.y=.15,h.add(v),h.visible=!1,i.add(h),this.tableMessGroups.push(h),this.interactive.push({obj:h,action:{type:"cleanTable",index:e}}),this.anchorWorld.set(`dirty_table_${e}`,new L(n.tableX,1.18,n.tableZ)),i.position.set(n.tableX,0,n.tableZ),this.scene.add(i);const y=new bt,p=new C(new at(.54,.08,.5,2,.03),this.mat("#d8844c"));p.position.y=.44,y.add(p);const m=new C(new at(.52,.46,.075,2,.03),this.mat("#c7703a"));m.position.set(0,.67,.22),y.add(m);for(const _ of[-.2,.2])for(const w of[-.18,.18]){const b=new C(new Rt(.028,.028,.44,8),this.mat("#7a4f30"));b.position.set(_,.22,w),y.add(b)}y.position.set(n.seatX,0,n.seatZ),this.scene.add(y)}this.floorTrashGroup.position.set(.15,.02,-1.55);for(let e=0;e<3;e++){const n=new C(new li(.06,0),this.mat(e===0?"#f5d799":"#fffaf0",.85));n.position.set((e-1)*.24,.04,e%2*.18),this.floorTrashGroup.add(n)}const t=new C(new te(.95,.25,.75),new Xt({visible:!1}));t.position.y=.1,this.floorTrashGroup.add(t),this.floorTrashGroup.visible=!1,this.scene.add(this.floorTrashGroup),this.interactive.push({obj:this.floorTrashGroup,action:{type:"sweepFloor"}}),this.anchorWorld.set("floor_trash",new L(.15,.35,-1.55))}buildLiveWalkingPiggy(){this.walkingPiggy=new bt;const t=this.mat("#fbd2d7",.56),e=this.mat("#f497a6",.52),n=new C(new vn(.32,14),new Xt({color:"#3d2c20",transparent:!0,opacity:.15}));n.rotation.x=-Math.PI/2,n.position.y=.015,this.walkingPiggy.add(n),this.pigLegs=[];for(const[p,m]of[[-.13,.14],[.13,.14],[-.13,-.14],[.13,-.14]]){const _=new C(new Qs(.052,.1,4,8),e);_.position.set(p,.12,m),this.walkingPiggy.add(_),this.pigLegs.push(_)}const i=new C(new Zt(.25,18,16),t);i.scale.set(.98,.9,1.15),i.position.set(0,.31,-.04),i.castShadow=!0,this.walkingPiggy.add(i);const r=new C(new Ln(.055,.018,8,14,Math.PI*1.5),e);r.position.set(0,.36,-.31),this.walkingPiggy.add(r);const a=new C(new Zt(.22,20,16),t);a.scale.set(1.06,.96,.98),a.position.set(0,.45,.15),a.castShadow=!0,this.walkingPiggy.add(a);const o=new C(new Ln(.16,.028,8,16),this.mat("#d63644",.75));o.rotation.x=Math.PI/2+.2,o.position.set(0,.31,.13),this.walkingPiggy.add(o);const l=new C(new Rt(.078,.086,.055,14),e);l.rotation.x=Math.PI/2,l.position.set(0,.42,.35),this.walkingPiggy.add(l);const c=this.mat("#281a14",.15),h=new Xt({color:"#ffffff"}),u=new Xt({color:"#ff7a8e",transparent:!0,opacity:.45});for(const p of[-1,1]){const m=new C(new Zt(.016,6,6),c);m.position.set(p*.028,.42,.38),this.walkingPiggy.add(m);const _=new C(new Zt(.028,10,8),c);_.position.set(p*.095,.49,.32),this.walkingPiggy.add(_);const w=new C(new Zt(.01,6,6),h);w.position.set(p*.095-.008,.5,.342),this.walkingPiggy.add(w);const b=new C(new vn(.036,10),u);b.position.set(p*.145,.43,.31),b.rotation.y=p*.35,this.walkingPiggy.add(b);const A=new C(new oi(.068,.13,10),e);A.position.set(p*.16,.62,.14),A.rotation.z=p<0?.48:-.48,this.walkingPiggy.add(A)}const f=Ki(.16);f.position.set(0,.64,.14),this.walkingPiggy.add(f);const d=new C(new Zt(.15,16,10,0,Math.PI*2,0,Math.PI*.52),new Ot({map:this.texBun,roughness:.45}));d.position.set(0,.65,.14),this.walkingPiggy.add(d);const v=new C(new Rt(.011,.011,.16,6),this.mat("#d9b27c"));v.position.set(0,.82,.14),this.walkingPiggy.add(v);const y=new C(new at(.12,.08,.02,2,.005),this.mat("#d93844"));y.position.set(.055,.86,.14),this.walkingPiggy.add(y),this.walkingPiggy.position.set(this.pigX,0,this.pigZ),this.scene.add(this.walkingPiggy),this.interactive.push({obj:this.walkingPiggy,action:{type:"piggyFloor"}})}buildBurgerPigModel(t=1,e=!0){const n=new bt,i=new C(new Rt(.32,.29,.11,20),this.mat("#e6a650"));i.position.y=.055,n.add(i);let r=.11;if(e){const h=new C(new Zt(.28,18,16),this.mat("#fbd0d5",.6));h.scale.set(1.06,.85,.98),h.position.y=.3,n.add(h);const u=new C(new Rt(.09,.1,.07,14),this.mat("#f79aa6"));u.rotation.x=Math.PI/2,u.position.set(0,.27,.27),n.add(u);for(const f of[-.11,.11]){const d=new C(new Zt(.028,8,8),this.mat("#281a14",.15));d.position.set(f,.35,.25),n.add(d)}r=.52}else{const h=Ki(.31);h.position.y=r+.02,n.add(h),r+=.04;const u=new C(new Rt(.29,.29,.1,20),new Ot({map:this.texPattySeared,roughness:.55}));u.position.y=r+.05,n.add(u),r+=.1}if(e){const h=Ki(.31);h.position.y=r+.02,n.add(h),r+=.04}const a=new C(new at(.45,.035,.45,2,.01),this.mat("#ffc42e"));a.position.y=r+.02,a.rotation.y=.3,n.add(a),r+=.035;const o=new C(new Zt(.3,20,12,0,Math.PI*2,0,Math.PI*.52),new Ot({map:this.texBun,roughness:.45}));o.position.y=r,n.add(o);const l=new C(new Rt(.014,.014,.24,6),this.mat("#d9b27c"));l.position.y=r+.33,n.add(l);const c=new C(new at(.17,.11,.025,2,.005),this.mat("#d93844"));return c.position.set(.08,r+.39,0),n.add(c),n.scale.setScalar(t),n}buildDetailedStreetAndNeighbors(){const t=new C(new te(52,.22,3.2),this.mat("#dfd5c3",.88));t.position.set(0,-.11,-6.1),t.receiveShadow=!0,this.scene.add(t);const e=new C(new xe(56,5.2),this.mat("#666d78",.9));e.rotation.x=-Math.PI/2,e.position.set(0,-.05,-10.2),e.receiveShadow=!0,this.scene.add(e);for(let r=0;r<6;r++){const a=new C(new xe(2.2,.38),this.mat("#f5f2ea",.85));a.rotation.x=-Math.PI/2,a.position.set(0,-.03,-8.2-r*.7),this.scene.add(a)}const n=new C(new te(52,.22,2.8),this.mat("#dfd5c3",.88));n.position.set(0,-.11,-14.1),this.scene.add(n);const i=[{x:-7.5,w:6.4,col:"#e6b898",roof:"#9c6244",name:"茶室 · KOPITIAM"},{x:-.6,w:6.8,col:"#e4ede2",roof:"#4c8758",name:"花店 · FLORIST"},{x:6.4,w:6.6,col:"#ebe0f2",roof:"#7b5ca8",name:"烘焙 · BAKERY"}];for(const r of i){const a=new C(new at(r.w,5.2,3,2,.08),this.mat(r.col,.85));a.position.set(r.x,2.6,-16.4),this.scene.add(a);const o=new C(new at(r.w-.4,.26,1.15,2,.04),this.mat(r.roof,.68));o.position.set(r.x,2.85,-14.5),o.rotation.x=.26,this.scene.add(o);const l=new C(new at(3.2,.62,.12,2,.03),new Ot({map:Wn(r.name,r.roof,"#fffaf0")}));l.position.set(r.x,3.55,-14.8),this.scene.add(l);const c=new C(new te(2.6,1.8,.12),this.mat("#cde6f2",.25));c.position.set(r.x-1.1,1.45,-14.85),this.scene.add(c);const h=new C(new at(1.1,2.2,.12,2,.02),this.mat(r.roof));h.position.set(r.x+1.4,1.1,-14.85),this.scene.add(h)}for(let r=0;r<6;r++){const a=new bt,o=new C(new Rt(.18,.13,.26,10),this.mat("#c76b48"));o.position.y=.13,a.add(o);const l=new C(new li(.22,1),this.mat(["#f26b7a","#ffd24c","#a784eb","#6ec97a"][r%4]));l.position.y=.36,a.add(l),a.position.set(-2.3+r*.55,0,-14.3),this.scene.add(a)}for(const r of[-4.2,3.2]){const a=new C(new Rt(.16,.22,1.8,10),this.mat("#8a5a3c"));a.position.set(r,.9,-14.2),this.scene.add(a);const o=new C(new li(.95,1),this.mat("#5ea365"));o.position.set(r,2.3,-14.2),this.scene.add(o)}for(const r of[{col:"#5bbab0",z:-8.9,dir:1,x:-12,spd:3},{col:"#f7c74a",z:-11.4,dir:-1,x:10,spd:3.5}]){const a=this.buildDetailedCar(r.col,!1);a.position.set(r.x,0,r.z),a.rotation.y=r.dir>0?0:Math.PI,this.scene.add(a),this.streetCars.push({group:a,speed:r.spd,dir:r.dir})}this.deliveryVan=this.buildDetailedCar("#f2a44e",!0),this.deliveryVan.position.set(-22,0,-8.2),this.scene.add(this.deliveryVan),this.riderMoto=this.buildDetailedMotorbike(),this.riderMoto.position.set(-18,0,-6.9),this.scene.add(this.riderMoto),["smk_girl","smk_boy","uncle","office_lady"].forEach((r,a)=>{const o=this.createCharacterRig(r),l=a%2===0?1:-1;o.group.position.set(-10+a*6.5,0,-6.1-a%2*.45),o.group.rotation.y=l>0?Math.PI/2:-Math.PI/2,this.scene.add(o.group),this.streetWalkers.push({group:o.group,leftLeg:o.leftLeg,rightLeg:o.rightLeg,leftArm:o.leftArm,rightArm:o.rightArm,speed:1.15+a*.14,dir:l,phase:a*1.3})})}buildDetailedCar(t,e=!1){const n=new bt,i=e?3.5:2.6,r=e?1.38:.65,a=new C(new at(i,r,1.38,3,.14),this.mat(t,.45));if(a.position.y=r/2+.28,a.castShadow=!0,n.add(a),e){const c=new C(new at(1.05,1.08,1.34,3,.1),this.mat("#fff8ee",.55));c.position.set(1.32,.82,0),n.add(c)}else{const c=new C(new at(1.45,.56,1.22,3,.12),this.mat(t,.45));c.position.set(-.1,1.12,0),n.add(c);const h=new C(new at(1.5,.42,1.25,2,.06),this.mat("#1f2d3a",.2));h.position.set(-.1,1.12,0),n.add(h)}const o=new Rt(.29,.29,.22,16),l=this.mat("#22262e",.8);for(const c of[-i*.32,i*.32])for(const h of[-.66,.66]){const u=new C(o,l);u.rotation.x=Math.PI/2,u.position.set(c,.29,h),n.add(u)}return n}buildDetailedMotorbike(){const t=new bt,e=new C(new at(1.25,.44,.44,3,.08),this.mat("#2eb561",.5));e.position.y=.52,t.add(e);const n=new C(new at(.5,.5,.5,2,.05),this.mat("#2eb561"));n.position.set(-.42,.96,0),t.add(n);for(const i of[-.46,.48]){const r=new C(new Rt(.26,.26,.14,14),this.mat("#22262e"));r.rotation.x=Math.PI/2,r.position.set(i,.26,0),t.add(r)}return t}createCharacterRig(t){const e=new bt,i={smk_girl:{skin:"#f7c9a8",top:"#ffffff",bottom:"#36a6c7",shoe:"#2a3548",iris:"#3c2820",hair:"#261d1a",hairStyle:"ponytail",backpack:"#f28e9c",pinafore:!0},smk_boy:{skin:"#f4c29f",top:"#ffffff",bottom:"#476944",shoe:"#f5f2eb",iris:"#2e241f",hair:"#241c19",hairStyle:"short",backpack:"#3d5e8c"},uncle:{skin:"#ebb38d",top:"#f0b643",vest:"#d99226",bottom:"#3d4d63",shoe:"#6e472b",iris:"#38281e",hair:"#6e6a68",hairStyle:"uncle",glasses:!0},office_lady:{skin:"#f8ccb0",top:"#e87368",vest:"#fff4e6",bottom:"#4a5568",shoe:"#693e28",iris:"#4a3222",hair:"#472e24",hairStyle:"bob",glasses:!0},college_guy:{skin:"#f4c29f",top:"#e87828",vest:"#263a5c",bottom:"#4b8c56",shoe:"#734626",iris:"#2b4673",hair:"#221d1b",hairStyle:"short",backpack:"#d9924c"},xmas_girl:{skin:"#f7cab0",top:"#d43d49",vest:"#fff6eb",bottom:"#3d495c",shoe:"#693e28",iris:"#3d291e",hair:"#4f3429",hairStyle:"bob",beanie:!0},rider_green:{skin:"#eeb894",top:"#2eb561",vest:"#1f2630",bottom:"#2e3540",shoe:"#282d36",iris:"#2c201a",hair:"#241c19",hairStyle:"helmet",helmet:"#2eb561",backpack:"#25964f"},rider_pink:{skin:"#f5c5a6",top:"#e8548c",vest:"#262d38",bottom:"#2e3540",shoe:"#282d36",iris:"#2c201a",hair:"#241c19",hairStyle:"helmet",helmet:"#e8548c",backpack:"#c73c71"}}[t],r=this.mat(i.skin,.68),a=this.mat(i.hair,.76),o=new C(new vn(.35,16),new Xt({color:"#3d2c20",transparent:!0,opacity:.16}));o.rotation.x=-Math.PI/2,o.position.y=.015,e.add(o);const l=z=>{const O=new bt;O.position.set(z,.48,0);const B=new C(new Rt(.095,.09,.16,12),this.mat(i.bottom));B.position.y=-.09,O.add(B);const q=new C(new Rt(.072,.068,.16,10),i.pinafore?r:this.mat(i.bottom));q.position.y=-.23,O.add(q);const G=new C(new at(.16,.13,.25,3,.045),this.mat(i.shoe,.62));return G.position.set(0,-.39,.035),O.add(G),O},c=l(-.125),h=l(.125);e.add(c,h);const u=new C(new at(.46,.5,.32,4,.12),this.mat(i.vest??i.top));if(u.position.y=.73,u.castShadow=!0,e.add(u),i.pinafore){const z=new C(new Rt(.23,.34,.42,16),this.mat("#36a6c7"));z.position.y=.57,e.add(z);const O=new C(new at(.28,.24,.34,2,.04),this.mat("#36a6c7"));O.position.y=.83,e.add(O)}if(i.backpack){const z=!!i.helmet,O=new C(new at(z?.46:.32,z?.48:.34,z?.34:.18,3,.05),this.mat(i.backpack));O.position.set(0,.76,-.24),O.castShadow=!0,e.add(O)}const f=z=>{const O=new bt;O.position.set(z,.92,0),O.rotation.z=z<0?.16:-.16;const B=new C(new Qs(.072,.22,6,10),this.mat(i.top));B.position.y=-.13,O.add(B);const q=new C(new Zt(.068,10,10),r);return q.position.y=-.28,O.add(q),O},d=f(-.27),v=f(.27);e.add(d,v);const y=new C(new Rt(.085,.095,.12,12),r);y.position.y=1.03,e.add(y);const p=new bt;p.position.y=1.36;const m=new C(new Zt(.32,24,20),r);m.scale.set(1.06,.95,.95),m.castShadow=!0,p.add(m);for(const z of[-.33,.33]){const O=new C(new Zt(.068,10,10),r);O.position.set(z,-.02,-.01),p.add(O)}const _=new Xt({color:"#ffffff"}),w=this.mat(i.iris,.25),b=this.mat("#151110",.1),A=new Xt({color:"#f27d72",transparent:!0,opacity:.42});for(const z of[-.115,.115]){const O=new C(new Zt(.062,12,10),_);O.scale.set(.95,1.12,.42),O.position.set(z,-.01,.282),p.add(O);const B=new C(new Zt(.045,12,10),w);B.scale.set(.95,1.12,.45),B.position.set(z,-.012,.296),p.add(B);const q=new C(new Zt(.026,10,8),b);q.scale.set(1,1.1,.5),q.position.set(z,-.012,.31),p.add(q);const G=new C(new Zt(.014,8,8),_);G.position.set(z-.018,.016,.32),p.add(G);const K=new C(new at(.095,.025,.025,2,.01),a);K.position.set(z,.095,.285),K.rotation.z=z<0?.1:-.1,p.add(K);const tt=new C(new vn(.052,12),A);tt.position.set(z*1.58,-.085,.265),tt.rotation.y=z<0?-.32:.32,p.add(tt)}const T=new C(new Zt(.036,10,8),this.mat("#eb9f80",.6));T.scale.set(1.15,.82,.9),T.position.set(0,-.055,.315),p.add(T);const g=new C(new Ln(.042,.011,8,14,Math.PI),this.mat("#6b362b"));if(g.rotation.z=Math.PI,g.position.set(0,-.115,.292),p.add(g),i.glasses){const z=this.mat("#332620",.3,.5);for(const B of[-.115,.115]){const q=new C(new Ln(.072,.012,8,18),z);q.position.set(B,-.01,.312),p.add(q)}const O=new C(new te(.06,.014,.015),z);O.position.set(0,-.005,.315),p.add(O)}if(i.hairStyle==="helmet"&&i.helmet){const z=new C(new Zt(.36,20,14,0,Math.PI*2,0,Math.PI*.64),this.mat(i.helmet,.35));z.position.y=.02,p.add(z);const O=new C(new at(.46,.12,.14,2,.03),this.mat("#202a38",.2));O.position.set(0,.13,.29),p.add(O)}else{const z=new C(new Zt(.345,22,16,0,Math.PI*2,0,Math.PI*.58),a);z.scale.set(1.06,.98,1.02),z.position.set(0,.03,-.02),p.add(z);const O=new C(new at(.38,.11,.14,3,.045),a);O.position.set(-.04,.17,.255),O.rotation.z=-.08,p.add(O);const B=new C(new at(.22,.1,.13,3,.04),a);B.position.set(.14,.16,.25),B.rotation.z=.16,p.add(B);for(const q of[-.31,.31]){const G=new C(P0(.06,.16),a);G.position.set(q,.04,.14),p.add(G)}if(i.hairStyle==="bob")for(const q of[-.29,.29]){const G=new C(new at(.13,.34,.28,3,.05),a);G.position.set(q,-.06,-.02),p.add(G)}else if(i.hairStyle==="ponytail"){const q=new C(new Zt(.15,12,12),a);q.scale.set(.9,1.35,.9),q.position.set(0,.02,-.38),p.add(q)}if(i.beanie){const q=new C(new oi(.25,.38,14),this.mat("#d63644"));q.position.set(.02,.44,-.03),q.rotation.z=-.16,p.add(q);const G=new C(new Zt(.075,10,10),this.mat("#fffaf0"));G.position.set(.08,.62,-.03),p.add(G)}}e.add(p);const S=new bt;S.add($n(.52,.04,.36,"#e0a969"));const D=this.buildBurgerPigModel(.34,!1);D.position.set(-.1,.02,0),S.add(D),S.position.set(0,.78,.42),S.visible=!1,e.add(S);const E=new bt;E.add($n(.32,.4,.22,"#dfb47e"));const P=new C(new vn(.05,10),this.mat("#d93844"));P.position.set(0,.16,.115),E.add(P),E.position.set(.3,.65,.28),E.visible=!1,e.add(E);const U=new bt,H=new C(new at(.14,.24,.025,2,.01),this.mat("#1f2833",.3));U.add(H);const N=new C(new xe(.115,.2),new Xt({color:"#e8fff2"}));return N.position.z=.015,U.add(N),U.position.set(-.26,1.02,.34),U.rotation.y=.25,U.visible=!1,e.add(U),{group:e,leftLeg:c,rightLeg:h,leftArm:d,rightArm:v,trayMesh:S,bagMesh:E,phoneMesh:U,walkPhase:0}}setCameraStation(t){this.targetStation!==t&&(this.targetStation=t,t!=="overview"&&(this.panX=0))}setShopState(t){const e=this.doorSignMesh.material;e.map=t==="open"?this.texDoorOpen:this.texDoorClosed,e.needsUpdate=!0}triggerPiggyHop(){this.piggyHop=1}triggerCounterPigWobble(){this.counterPigWobble=1}triggerCleanSparkle(t,e){for(let n=0;n<10;n++){const i=new C(new Zt(.055,8,8),new Xt({color:n%2===0?"#ffe566":"#78f5d4",transparent:!0,opacity:.9}));i.position.set(t+(Math.random()-.5)*.7,.95,e+(Math.random()-.5)*.5),this.scene.add(i),this.steamPuffs.push({mesh:i,vy:.9+Math.random()*.5,life:0,maxLife:.75})}}syncCleanliness(t,e){this.tableMessGroups.forEach((n,i)=>{n.visible=!!t[i]?.dirty}),this.floorTrashGroup.visible=e>0}triggerDeliveryVan(t=2){for(this.vanProgress=0;this.supplyCrateStack.children.length>4;)this.supplyCrateStack.remove(this.supplyCrateStack.children[0]);for(let e=0;e<Math.min(2,t);e++){const n=this.supplyCrateStack.children.length,i=new C(new at(.46,.34,.42,2,.02),this.mat("#d69f63",.78));i.position.set(n%2===0?-.25:.25,.17+Math.floor(n/2)*.35,0),i.castShadow=!0,this.supplyCrateStack.add(i)}}syncHighlight(t){for(const[e,n]of this.trayGlowRings.entries())n.visible=e===t}drawRegisterLcd(t,e,n,i){const r=`${i}_${t.toFixed(2)}_${e.toFixed(2)}_${n.toFixed(2)}`;if(r===this.lastLcdKey)return;this.lastLcdKey=r;const a=this.regLcdCanvas.getContext("2d"),o=384,l=240,c=Math.round((e-t)*10)/10,h=Math.round((n-c)*10)/10;if(a.fillStyle=i&&h>.01?"#fde8e8":"#dff5ea",a.fillRect(0,0,o,l),a.strokeStyle="#432d22",a.lineWidth=8,a.strokeRect(4,4,o-8,l-8),!i){a.fillStyle="#2d4a3e",a.font="900 44px ui-rounded, PingFang SC, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText("欢迎光临",o/2,l/2-14),a.font="800 22px ui-rounded, sans-serif",a.fillText("STUPIAK'S PORK BURGER",o/2,l/2+34),this.regLcdTex.needsUpdate=!0;return}const u=(f,d,v,y="#2b3832",p=!1)=>{a.fillStyle=y,a.font=`${p?"900 32px":"800 26px"} ui-rounded, PingFang SC, sans-serif`,a.textAlign="left",a.fillText(d,24,f),a.textAlign="right",a.fillText(v,o-24,f)};u(50,"合计",`RM ${t.toFixed(2)}`),u(96,"现金",`RM ${e.toFixed(2)}`),u(142,"找零",`RM ${c.toFixed(2)}`),Math.abs(h)<.01?u(196,"正好 ✓",`RM ${n.toFixed(2)}`,"#15803d",!0):h<0?u(196,"还差",`RM ${Math.abs(h).toFixed(2)}`,"#dc2626",!0):u(196,"多给了",`RM ${h.toFixed(2)}`,"#dc2626",!0),this.regLcdTex.needsUpdate=!0}syncPalletCrates(t){for(;this.supplyCrateStack.children.length>t;)this.supplyCrateStack.remove(this.supplyCrateStack.children[this.supplyCrateStack.children.length-1]);for(;this.supplyCrateStack.children.length<Math.min(6,t);){const e=this.supplyCrateStack.children.length,n=new C(new at(.46,.34,.42,2,.02),this.mat("#d69f63",.78));n.position.set(e%2===0?-.25:.25,.17+Math.floor(e/2)*.35,0),n.castShadow=!0,this.supplyCrateStack.add(n)}}syncCashState(t,e,n,i,r=0,a=0,o=null,l=!1){this.cashDrawerOpen=t,this.customerBillsGroup.visible=e,this.cardInsertedMesh.visible=l;const c=i.reduce((u,f)=>Math.round((u+f)*10)/10,0);this.drawRegisterLcd(r,a,c,t&&r>0);for(const[u,f]of this.drawerHintRings.entries())f.visible=o===u;const h=Math.round((a-r)*10)/10;for(this.changeMatRing.visible=t&&(o==="undo"||c-h>.01);this.customerBillsGroup.children.length>1;)this.customerBillsGroup.remove(this.customerBillsGroup.children[1]);for(e&&n&&n.forEach((u,f)=>{const d=this.createCrispSheet(u,.54,.26);d.position.set(f*.07,f*.005,f*.06),d.rotation.y=Math.PI/2+.14-f*.22,this.customerBillsGroup.add(d)});this.changeStackGroup.children.length>0;)this.changeStackGroup.remove(this.changeStackGroup.children[0]);i.slice(-8).forEach((u,f)=>{const d=u<1,v=d?new C(new Rt(.075,.075,.02,16),this.mat(u>=.2?"#f5cb4c":"#cfd8e3",.28,.6)):this.createCrispSheet(u,.42,.2);v.position.set(f%2*.028-.014,f*.006,(f*3%3-1)*.022),d||(v.rotation.y=f*.11),this.changeStackGroup.add(v)})}syncKitchen(t,e,n){for(this.spiceShakerMesh.rotation.z=Math.sin(n*Math.PI*4)*.35*n,this.spiceShakerMesh.position.y=.06+n*.14,this.sauceBottleMayo.scale.set(1+e.sauceAnim*.1,1-e.sauceAnim*.08,1+e.sauceAnim*.1),this.sauceBottleChilli.scale.set(1+e.sauceAnim*.1,1-e.sauceAnim*.08,1+e.sauceAnim*.1),this.sauceBottleMentaiko.scale.set(1+e.sauceAnim*.06,1-e.sauceAnim*.05,1+e.sauceAnim*.06);this.grillEggGroup.children.length>0;)this.grillEggGroup.remove(this.grillEggGroup.children[0]);if(e.grillEgg.cooking){const a=e.grillEgg.progress,o=a>1.38,l=Math.min(1,a/.72),c=new C(new Rt(.155,.16,.024,20),new Ot({color:o?"#3b281e":"#fffdf8",transparent:!o&&l<.95,opacity:o?1:.38+l*.62,roughness:.35}));c.position.y=.012,this.grillEggGroup.add(c);const h=new C(new Zt(.064,14,10),this.mat(o?"#59351c":"#ffb319",.18));h.scale.y=.56,h.position.y=.036,this.grillEggGroup.add(h)}const i=new Set(t.map(a=>a.id));for(const[a,o]of this.grillPattyMeshes.entries())i.has(a)||(this.grillGroup.remove(o.group),this.interactive=this.interactive.filter(l=>!(l.action.type==="patty"&&l.action.id===a)),this.grillPattyMeshes.delete(a));const r=[[-.28,-.19],[.22,-.19],[-.28,.19]];for(const a of t){let o=this.grillPattyMeshes.get(a.id);if(!o){const g=new bt,S=new C(new Rt(.185,.195,.082,22),new Ot({map:this.texPattyRaw,roughness:.55}));S.castShadow=!0,g.add(S);const D=new bt,E=this.mat("#2b1b12",.8),P=this.mat("#4f8c3a",.7);for(let H=0;H<10;H++){const N=new C(new Zt(.012,6,6),H%3===0?P:E),z=H*.9,O=.03+H%4*.032;N.position.set(Math.cos(z)*O,.045,Math.sin(z)*O),D.add(N)}D.visible=!1,g.add(D);const U=new C(new ci(.21,.25,24),new Xt({color:"#f59e0b",side:We}));U.rotation.x=-Math.PI/2,U.position.y=-.03,g.add(U),this.grillGroup.add(g),this.interactive.push({obj:g,action:{type:"patty",id:a.id}}),o={group:g,meat:S,ring:U,specks:D},this.grillPattyMeshes.set(a.id,o)}const[l,c]=r[a.slot]??[0,0],h=Math.min(1,a.dropAnim),u=.24,f=-.9,d=u+(l-u)*h,v=f+(c-f)*h,y=h<1?Math.sin(h*Math.PI)*.42:0,p=a.flipAnim>0?Math.sin(a.flipAnim*Math.PI)*.34:0;o.group.position.set(d,.04+y+p,v),o.meat.rotation.x=a.flipAnim>0?a.flipAnim*Math.PI:0,o.specks.visible=a.seasoned;const m=Math.max(a.sideA,a.sideB),_=a.sideA>1.28||a.sideB>1.28,w=o.meat.material,b=_?this.texPattyBurnt:m>=.68?this.texPattySeared:this.texPattyRaw;w.map!==b&&(w.map=b,w.needsUpdate=!0);const T=(a.flipped?a.sideB:a.sideA)>=.68&&!_;o.ring.material.color.set(_?"#ef4444":T?"#22c55e":"#f59e0b"),this.anchorWorld.set(`patty_${a.id}`,new L(this.grillGroup.position.x+d,1.44,this.grillGroup.position.z+v))}for(this.fryerBasketGroup.position.y=e.fryerStage==="frying"?.13:.23;this.fryerDrainBoat.children.length>0;)this.fryerDrainBoat.remove(this.fryerDrainBoat.children[0]);for(e.fryerStage==="fried_plain"?this.fryerDrainBoat.add(zs(!1,.78)):e.fryerStage==="ready"&&e.packStage==="open"&&this.fryerDrainBoat.add(zs(!0,.82));this.drinkCupPreview.children.length>0;)this.drinkCupPreview.remove(this.drinkCupPreview.children[0]);if(this.teaStreamGreen.visible=e.drinkStage==="pouring"&&e.drinkTarget==="thaiGreenTea",this.teaStreamLemon.visible=e.drinkStage==="pouring"&&e.drinkTarget==="icedLemonTea",e.drinkStage==="pouring"&&e.drinkTarget){const a=Vr(e.drinkTarget,e.drinkProgress,.78);a.position.x=e.drinkTarget==="thaiGreenTea"?-.19:.19,this.drinkCupPreview.add(a)}else if(e.drinkStage==="ready"&&e.drinkReady&&e.packStage==="open"){const a=Vr(e.drinkReady,1,.82);a.position.x=e.drinkReady==="thaiGreenTea"?-.19:.19,this.drinkCupPreview.add(a)}for(;this.assemblyGroup.children.length>0;)this.assemblyGroup.remove(this.assemblyGroup.children[0]);for(;this.packPreviewGroup.children.length>0;)this.packPreviewGroup.remove(this.packPreviewGroup.children[0]);if(e.packStage==="open"){let a=.04;const o=1+Math.sin(e.bounceAnim*Math.PI)*.12,l=new bt;if(l.scale.set(o,1/Math.sqrt(o),o),e.bunBottom){const c=new C(new Rt(.29,.26,.1,22),this.mat("#e39d44",.5));c.position.y=a+.05,c.castShadow=!0,l.add(c),a+=.1}if(e.lettuce){const c=Ki(.3);c.position.y=a+.022,l.add(c),a+=.048}for(let c=0;c<e.patties;c++){const h=new C(new Rt(.28,.28,.092,22),new Ot({map:this.texPattySeared,roughness:.5}));h.position.y=a+.048,h.castShadow=!0,l.add(h),a+=.095}for(let c=0;c<e.cheeseCount;c++){const h=new C(new at(.44,.032,.44,2,.01),this.mat("#ffc426",.36));h.position.y=a+.018,h.rotation.y=.35+c*.55,l.add(h),a+=.032}if(e.pineapple){const c=new C(new Ln(.155,.055,10,22),new Ot({map:this.texPineapple,roughness:.36}));c.rotation.x=Math.PI/2,c.position.y=a+.042,l.add(c),a+=.068}if(e.egg){const c=new C(new Rt(.22,.24,.032,18),this.mat("#fffdf9"));c.position.y=a+.02,l.add(c);const h=new C(new Zt(.088,12,10),this.mat("#ffb627",.22));h.scale.y=.55,h.position.y=a+.05,l.add(h),a+=.062}if(e.sauce){const c=R0(e.sauce,.2);c.position.y=a+.018,l.add(c),a+=.028}if(e.bunTop){const c=new C(new Zt(.29,22,14,0,Math.PI*2,0,Math.PI*.54),new Ot({map:this.texBun,roughness:.42}));c.position.y=a,c.castShadow=!0,l.add(c);const h=new C(new Rt(.013,.013,.23,6),this.mat("#d9b27c"));h.position.y=a+.31,l.add(h);const u=new C(new at(.16,.1,.022,2,.005),this.mat("#d93844"));u.position.set(.075,a+.37,0),l.add(u)}this.assemblyGroup.add(l)}else if(e.packStage==="wrapped_box"){const a=new bt,o=new C(new at(.36,.11,.36,2,.02),this.mat("#f5b82e",.55));o.position.y=.055,a.add(o);const l=new C(new at(.38,.11,.38,2,.02),this.mat("#c9333d",.55));l.position.y=.16,a.add(l),this.packPreviewGroup.add(a)}else if(e.packStage==="in_bag"||e.packStage==="sealed_delivery"){const a=new bt,o=new C(new at(.36,.46,.26,2,.02),this.mat("#dba86e",.72));if(o.position.y=.23,o.castShadow=!0,a.add(o),e.packStage==="sealed_delivery"){const l=new C(new at(.37,.07,.27,2,.015),this.mat("#c79156",.72));l.position.y=.46,a.add(l);const c=new C(new vn(.075,14),this.mat("#d93844",.4));c.position.set(0,.41,.135),a.add(c)}this.packPreviewGroup.add(a)}}syncCustomers(t){const e=new Set(t.map(i=>i.id));for(const[i,r]of this.customerRigs.entries())e.has(i)||(this.scene.remove(r.group),this.customerRigs.delete(i));for(this.motoActive=t.some(i=>i.service==="delivery"&&i.phase!=="leaving");this.counterBagGroup.children.length>0;)this.counterBagGroup.remove(this.counterBagGroup.children[0]);const n=t.find(i=>i.phase==="paying");if(n)if(n.service==="delivery"){const i=$n(.34,.44,.24,"#dba86e");i.position.y=.22,this.counterBagGroup.add(i);const r=new C(new vn(.06,12),this.mat("#d93844"));r.position.set(0,.36,.125),this.counterBagGroup.add(r)}else{const i=new bt;i.add($n(.56,.035,.42,"#e0a969"));const r=this.buildBurgerPigModel(.4,!1);if(r.position.set(-.12,.02,0),i.add(r),n.order.side){const a=zs(!0,.44);a.position.set(.14,.02,.06),i.add(a)}if(n.order.drink){const a=Vr(n.order.drink,1,.46);a.position.set(.15,.02,-.1),i.add(a)}this.counterBagGroup.add(i)}this.tablePlates.forEach((i,r)=>{i.visible=t.some(a=>a.phase==="dining"&&a.seatIndex===r&&Math.hypot(a.x-Ci[r].seatX,a.z-Ci[r].seatZ)<.22)});for(const i of t){let r=this.customerRigs.get(i.id);r||(r=this.createCharacterRig(i.archetype),this.scene.add(r.group),this.customerRigs.set(i.id,r));const a=i.targetX-i.x,o=i.targetZ-i.z,l=Math.hypot(a,o)>.1;if(i.phase==="dining"&&!l){r.group.position.set(i.x,.04,i.z),r.group.rotation.y=Math.PI,r.leftLeg.rotation.x=-1.35,r.rightLeg.rotation.x=-1.35;const h=Math.sin(this.clock*4.5+i.id)*.12;r.leftArm.rotation.x=-.68+h,r.rightArm.rotation.x=-.68-h,r.trayMesh.visible=!1,r.bagMesh.visible=!1,r.phoneMesh.visible=!1}else{if(r.group.position.set(i.x,0,i.z),r.group.rotation.y=i.rotY,l){r.walkPhase+=.19;const h=Math.sin(r.walkPhase)*.5;r.leftLeg.rotation.x=h,r.rightLeg.rotation.x=-h,r.leftArm.rotation.x=i.hasFood?-.75:-h*.52,r.rightArm.rotation.x=i.hasFood?-.75:h*.52}else{r.leftLeg.rotation.x=0,r.rightLeg.rotation.x=0;const h=i.phase==="paying"&&i.payment?.method==="qr";r.leftArm.rotation.x=h?-.95:Math.sin(this.clock*2+i.id)*.04,r.rightArm.rotation.x=Math.sin(this.clock*2+i.id+1)*.04,r.phoneMesh.visible=h}r.trayMesh.visible=i.hasFood&&i.service==="dinein"&&l,r.bagMesh.visible=i.hasFood&&i.service==="delivery"&&l}this.anchorWorld.set(`cust_head_${i.id}`,new L(i.x,1.92,i.z))}}render(t,e){this.clock+=t;const n=Wr[this.targetStation],i=n.pos.clone(),r=n.look.clone();this.targetStation==="overview"&&(i.x+=this.panX,r.x+=this.panX*.92);const a=Math.min(1,t*6.5);this.currentCamPos.lerp(i,a),this.currentLook.lerp(r,a),this.camera.position.copy(this.currentCamPos),this.camera.lookAt(this.currentLook);const o=this.pigTargetX-this.pigX,l=this.pigTargetZ-this.pigZ,c=Math.hypot(o,l);if(c>.08){const d=Math.min(c,.85*t);this.pigX+=o/c*d,this.pigZ+=l/c*d;const v=Math.atan2(o,l);this.walkingPiggy.rotation.y+=(v-this.walkingPiggy.rotation.y)*Math.min(1,t*6);const y=Math.sin(this.clock*9)*.35;this.pigLegs[0].rotation.x=y,this.pigLegs[1].rotation.x=-y,this.pigLegs[2].rotation.x=-y,this.pigLegs[3].rotation.x=y,this.walkingPiggy.position.y=Math.abs(Math.sin(this.clock*9))*.035}else if(this.walkingPiggy.rotation.y+=(0-this.walkingPiggy.rotation.y)*Math.min(1,t*4),this.walkingPiggy.position.y=0,this.pigWait-=t,this.pigWait<=0){this.pigWait=2.5+Math.random()*2.5;const d=[[-1.1,-1.9],[.9,-2.3],[0,-1.2],[1.2,-.9]],v=d[Math.floor(Math.random()*d.length)];this.pigTargetX=v[0],this.pigTargetZ=v[1]}if(this.piggyHop>0){this.piggyHop=Math.max(0,this.piggyHop-t*2.6);const d=Math.sin(this.piggyHop*Math.PI)*.25;this.walkingPiggy.position.y+=d}this.counterPigWobble>0?(this.counterPigWobble=Math.max(0,this.counterPigWobble-t*3.5),this.counterPigDisplay.rotation.z=Math.sin(this.counterPigWobble*Math.PI*4)*.22*this.counterPigWobble):this.counterPigDisplay.rotation.z=0,this.walkingPiggy.position.x=this.pigX,this.walkingPiggy.position.z=this.pigZ;const h=this.cashDrawerOpen?-1.42:-.15;this.cashDrawer.position.x+=(h-this.cashDrawer.position.x)*Math.min(1,t*8);const u=this.dustMotes.geometry.getAttribute("position");for(let d=0;d<u.count;d++){let v=u.getY(d)+t*.08;v>3.6&&(v=.5),u.setY(d,v)}if(u.needsUpdate=!0,this.xmasBulbs.forEach((d,v)=>{const y=d.material;y.emissiveIntensity=.7+.45*Math.sin(this.clock*3.2+v*1.1)}),e&&(this.steamTimer-=t,this.steamTimer<=0)){this.steamTimer=.16;const d=new C(new Zt(.06+Math.random()*.05,8,8),new Xt({color:"#ffffff",transparent:!0,opacity:.42}));d.position.set(this.grillGroup.position.x+(Math.random()-.5)*.75,1.34,this.grillGroup.position.z+(Math.random()-.5)*.55),this.scene.add(d),this.steamPuffs.push({mesh:d,vy:.55+Math.random()*.25,life:0,maxLife:.95})}for(let d=this.steamPuffs.length-1;d>=0;d--){const v=this.steamPuffs[d];v.life+=t,v.mesh.position.y+=v.vy*t,v.mesh.scale.addScalar(t*.85),v.mesh.material.opacity=Math.max(0,.42*(1-v.life/v.maxLife)),v.life>=v.maxLife&&(this.scene.remove(v.mesh),this.steamPuffs.splice(d,1))}for(const d of this.streetCars)d.group.position.x+=d.dir*d.speed*t,d.dir>0&&d.group.position.x>26&&(d.group.position.x=-26),d.dir<0&&d.group.position.x<-26&&(d.group.position.x=26);for(const d of this.streetWalkers){d.group.position.x+=d.dir*d.speed*t,d.phase+=t*6.5;const v=Math.sin(d.phase)*.48;d.leftLeg.rotation.x=v,d.rightLeg.rotation.x=-v,d.leftArm.rotation.x=-v*.5,d.rightArm.rotation.x=v*.5,d.dir>0&&d.group.position.x>18&&(d.group.position.x=-18),d.dir<0&&d.group.position.x<-18&&(d.group.position.x=18)}this.vanProgress>=0&&(this.vanProgress+=t*.28,this.vanProgress<.35?this.deliveryVan.position.x=-18+this.vanProgress/.35*18:this.vanProgress<.68?this.deliveryVan.position.x=0:this.vanProgress<1?this.deliveryVan.position.x=(this.vanProgress-.68)/.32*20:(this.vanProgress=-1,this.deliveryVan.position.x=-22));const f=this.motoActive?2.5:19;this.motoActive&&this.motoX>16&&(this.motoX=-16),this.motoX+=(f-this.motoX)*Math.min(1,t*3.5),this.riderMoto.position.x=this.motoX,this.renderer.render(this.scene,this.camera)}}function $n(s,t,e,n){return new C(new at(s,t,e,2,.025),new Ot({color:n,roughness:.65}))}function P0(s,t){return new at(s,t,s*1.2,2,.02)}const Re="#432d22";function wl(){return`<svg viewBox="0 0 28 28" class="ic-svg">
    <circle cx="14" cy="14" r="11.5" fill="#ffd44d" stroke="${Re}" stroke-width="2.4"/>
    <circle cx="14" cy="14" r="8" fill="#f5b324" opacity="0.45"/>
    <text x="14" y="18" text-anchor="middle" font-size="9.8" font-weight="900" fill="${Re}">RM</text>
  </svg>`}function El(){return`<svg viewBox="0 0 28 28" class="ic-svg">
    <path d="M12.2 3.2 L15.8 3.2 L16.5 6.2 C17.4 6.5 18.2 6.9 18.9 7.4 L21.8 6.3 L23.6 9.4 L21.3 11.4 C21.5 12.2 21.6 13.1 21.6 14 C21.6 14.9 21.5 15.8 21.3 16.6 L23.6 18.6 L21.8 21.7 L18.9 20.6 C18.2 21.1 17.4 21.5 16.5 21.8 L15.8 24.8 L12.2 24.8 L11.5 21.8 C10.6 21.5 9.8 21.1 9.1 20.6 L6.2 21.7 L4.4 18.6 L6.7 16.6 C6.5 15.8 6.4 14.9 6.4 14 C6.4 13.1 6.5 12.2 6.7 11.4 L4.4 9.4 L6.2 6.3 L9.1 7.4 C9.8 6.9 10.6 6.5 11.5 6.2 Z"
      fill="#eef4fb" stroke="${Re}" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="14" cy="14" r="3.8" fill="#5b9bd5" stroke="${Re}" stroke-width="2"/>
  </svg>`}function Tl(){return`<svg viewBox="0 0 24 24" class="ic-svg">
    <circle cx="12" cy="12" r="9.2" fill="#fff6df" stroke="${Re}" stroke-width="2.2"/>
    <path d="M12 7 V12 L15.5 14" fill="none" stroke="${Re}" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`}function Al(){return`<svg viewBox="0 0 32 32" class="ic-svg">
    <circle cx="16" cy="17" r="12" fill="#fff3d1" stroke="${Re}" stroke-width="2.3"/>
    <path d="M16 17 L16 5 A12 12 0 0 1 26.4 11 Z" fill="#e84c58"/>
    <path d="M16 17 L26.4 23 A12 12 0 0 1 16 29 Z" fill="#f5a623"/>
    <path d="M16 17 L5.6 23 A12 12 0 0 1 5.6 11 Z" fill="#58b878"/>
    <circle cx="16" cy="17" r="12" fill="none" stroke="${Re}" stroke-width="2.3"/>
    <circle cx="16" cy="17" r="3.5" fill="#ffd24c" stroke="${Re}" stroke-width="2"/>
    <path d="M16 8 L13 2 H19 Z" fill="#ff4757" stroke="${Re}" stroke-width="1.8" stroke-linejoin="round"/>
  </svg>`}function L0(){return`<svg viewBox="0 0 32 32" class="ic-svg">
    <path d="M23 4 L27 8 L17 18 L13 14 Z" fill="#c78748" stroke="${Re}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M12 15 L17 20 L11 28 C8 27 5 24 4 21 Z" fill="#ffd24c" stroke="${Re}" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="8" cy="9" r="2.2" fill="#78f5d4" stroke="${Re}" stroke-width="1.5"/>
    <circle cx="25" cy="22" r="2" fill="#fff6a8" stroke="${Re}" stroke-width="1.5"/>
  </svg>`}function D0(s){return s==="delivery"?`<svg viewBox="0 0 28 28" class="ic-svg">
      <circle cx="8" cy="21" r="4" fill="#3a4252" stroke="${Re}" stroke-width="2"/>
      <circle cx="21" cy="21" r="4" fill="#3a4252" stroke="${Re}" stroke-width="2"/>
      <path d="M8 21 L14 14 H20 L21 21" fill="none" stroke="#2eb561" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="6" y="10" width="7" height="6" rx="1.5" fill="#2eb561" stroke="${Re}" stroke-width="1.8"/>
    </svg>`:`<svg viewBox="0 0 28 28" class="ic-svg">
    <rect x="4" y="13" width="20" height="4" rx="2" fill="#d99a54" stroke="${Re}" stroke-width="2"/>
    <path d="M8 17 V24 M20 17 V24 M14 7 C10 7 8 10 8 13 H20 C20 10 18 7 14 7 Z" fill="#f5be62" stroke="${Re}" stroke-width="2"/>
  </svg>`}class I0{constructor(t,e,n){this.canvas=t,this.zh=e,this.onPrizeWon=n,this.lastTs=performance.now(),this.tick(this.lastTs)}canvas;zh;onPrizeWon;angle=0;spinning=!1;startAngle=0;targetAngle=0;spinElapsed=0;spinDuration=4.2;lastSliceIdx=-1;pointerKick=0;confetti=[];rafId=0;lastTs=0;isSpinning(){return this.spinning}spin(t){if(this.spinning)return;const e=ai.length,n=Math.PI*2/e,i=((-Math.PI/2-(t+.5)*n)%(Math.PI*2)+Math.PI*2)%(Math.PI*2),r=(this.angle%(Math.PI*2)+Math.PI*2)%(Math.PI*2);let a=i-r;a<0&&(a+=Math.PI*2);const o=(Math.random()-.5)*n*.42;this.startAngle=this.angle,this.targetAngle=this.angle+Math.PI*2*6+a+o,this.spinElapsed=0,this.spinDuration=4.1,this.spinning=!0,this.lastSliceIdx=-1,it.shutter()}destroy(){cancelAnimationFrame(this.rafId)}spawnConfetti(){const t=["#ffd24c","#ff5c6c","#52d17c","#5cb8ff","#b87aff","#ff9642"];this.confetti=[];for(let e=0;e<64;e++){const n=Math.random()*Math.PI*2,i=90+Math.random()*220;this.confetti.push({x:320,y:320,vx:Math.cos(n)*i,vy:Math.sin(n)*i-90,rot:Math.random()*Math.PI,vRot:(Math.random()-.5)*10,color:t[e%t.length],w:10+Math.random()*7,h:6+Math.random()*5})}}tick=t=>{const e=Math.min(.05,(t-this.lastTs)/1e3);if(this.lastTs=t,this.spinning){this.spinElapsed+=e;const n=Math.min(1,this.spinElapsed/this.spinDuration),i=1-Math.pow(1-n,4.2);this.angle=this.startAngle+(this.targetAngle-this.startAngle)*i;const r=ai.length,a=Math.PI*2/r,o=((-Math.PI/2-this.angle)%(Math.PI*2)+Math.PI*2)%(Math.PI*2),l=Math.floor(o/a)%r;if(l!==this.lastSliceIdx&&(this.lastSliceIdx=l,this.pointerKick=1,it.tick(l%8)),n>=1){this.spinning=!1;const c=((-Math.PI/2-this.angle)%(Math.PI*2)+Math.PI*2)%(Math.PI*2),h=Math.floor(c/a)%r;this.spawnConfetti(),it.unlock(),this.onPrizeWon(ai[h])}}else this.angle+=e*.06;this.pointerKick>0&&(this.pointerKick=Math.max(0,this.pointerKick-e*7.5));for(let n=this.confetti.length-1;n>=0;n--){const i=this.confetti[n];i.x+=i.vx*e,i.y+=i.vy*e,i.vy+=380*e,i.rot+=i.vRot*e,i.y>680&&this.confetti.splice(n,1)}this.draw(),this.rafId=requestAnimationFrame(this.tick)};draw(){const t=this.canvas.getContext("2d");if(!t)return;const e=640,n=640;this.canvas.width!==e&&(this.canvas.width=e,this.canvas.height=n),t.clearRect(0,0,e,n);const i=e/2,r=n/2+12,a=258;t.save(),t.beginPath(),t.arc(i,r+12,a+24,0,Math.PI*2),t.fillStyle="rgba(67, 45, 34, 0.22)",t.fill(),t.restore();const o=t.createRadialGradient(i,r-40,a-20,i,r,a+26);o.addColorStop(0,"#f7c548"),o.addColorStop(.55,"#c93838"),o.addColorStop(1,"#6b2323"),t.beginPath(),t.arc(i,r,a+24,0,Math.PI*2),t.fillStyle=o,t.fill(),t.lineWidth=6,t.strokeStyle="#432d22",t.stroke(),t.beginPath(),t.arc(i,r,a+4,0,Math.PI*2),t.fillStyle="#ffdf78",t.fill();const l=ai.length,c=Math.PI*2/l;t.save(),t.translate(i,r),t.rotate(this.angle);for(let h=0;h<l;h++){const u=ai[h],f=h*c,d=f+c;t.beginPath(),t.moveTo(0,0),t.arc(0,0,a,f,d),t.closePath(),t.fillStyle=u.color,t.fill(),t.lineWidth=4,t.strokeStyle="#432d22",t.stroke(),t.save(),t.rotate(f+c/2),t.fillStyle=u.textColor,t.font="900 23px ui-rounded, 'PingFang SC', sans-serif",t.textAlign="right",t.textBaseline="middle";const v=this.zh()?u.shortZh:u.shortEn;t.fillText(v,a-24,0),t.beginPath(),t.arc(a-168,0,14,0,Math.PI*2),t.fillStyle=u.kind==="voucher"?"#ffe37a":"#ffffff",t.fill(),t.lineWidth=3,t.strokeStyle="#432d22",t.stroke(),t.fillStyle="#432d22",t.font="900 13px ui-rounded, sans-serif",t.textAlign="center",t.fillText(u.kind==="voucher"?"券":"RM",a-168,1),t.restore()}for(let h=0;h<l*2;h++){const u=h*Math.PI/l,f=Math.cos(u)*(a+13),d=Math.sin(u)*(a+13);t.beginPath(),t.arc(f,d,6.5,0,Math.PI*2),t.fillStyle=h%2===0?"#fff6c4":"#ffd24c",t.fill(),t.lineWidth=2.5,t.strokeStyle="#432d22",t.stroke()}t.restore(),t.save(),t.beginPath(),t.arc(i,r,56,0,Math.PI*2),t.fillStyle="#ffd24c",t.fill(),t.lineWidth=5,t.strokeStyle="#432d22",t.stroke(),t.beginPath(),t.arc(i,r,44,0,Math.PI*2),t.fillStyle="#fbd0d5",t.fill(),t.lineWidth=3.5,t.strokeStyle="#432d22",t.stroke(),t.fillStyle="#f59aa8",t.beginPath(),t.ellipse(i,r+6,17,12,0,0,Math.PI*2),t.fill(),t.fillStyle="#432d22",t.beginPath(),t.arc(i-14,r-8,4.2,0,Math.PI*2),t.arc(i+14,r-8,4.2,0,Math.PI*2),t.arc(i-5.5,r+6,2.8,0,Math.PI*2),t.arc(i+5.5,r+6,2.8,0,Math.PI*2),t.fill(),t.restore(),t.save(),t.translate(i,r-a-22),t.rotate(-this.pointerKick*.36),t.beginPath(),t.moveTo(0,44),t.lineTo(-22,-8),t.arc(0,-8,22,Math.PI,0,!1),t.closePath(),t.fillStyle="#ff525e",t.fill(),t.lineWidth=5,t.strokeStyle="#432d22",t.stroke(),t.beginPath(),t.arc(0,-6,8,0,Math.PI*2),t.fillStyle="#ffe680",t.fill(),t.restore();for(const h of this.confetti)t.save(),t.translate(h.x,h.y),t.rotate(h.rot),t.fillStyle=h.color,t.fillRect(-h.w/2,-h.h/2,h.w,h.h),t.restore()}}class N0{constructor(t,e,n){this.overlayRoot=t,this.game=e,this.project3D=n,this.draftPiggyName=this.game.s.piggyName,this.game.onChange(()=>{this.wheelInstance?.isSpinning()||this.render()}),this.render(),window.addEventListener("blur",()=>this.game.save()),window.addEventListener("pagehide",()=>this.game.save()),document.addEventListener("visibilitychange",()=>this.game.save())}overlayRoot;game;project3D;modal="none";bookTab="catalog";wheelTab="spin";draftPiggyName="";portraitDismissed=!1;wheelInstance=null;lastWonBanner=null;holdTimer=null;zh(){return this.game.zh()}t(t,e){return this.game.t(t,e)}openModal(t,e){this.modal==="wheel"&&t!=="wheel"&&this.wheelInstance&&(this.wheelInstance.destroy(),this.wheelInstance=null),this.modal=t,t==="handbook"&&e&&(this.bookTab=e),t==="wheel"&&e&&(this.wheelTab=e),t!=="wheel"&&(this.lastWonBanner=null),it.tick(2),this.render()}tickLive(){const t=this.game;if(t.screen==="loading"){const l=this.overlayRoot.querySelector(".load-fill");l&&(l.style.width=`${Math.round(t.loadingPct)}%`);return}const e=this.overlayRoot.querySelector(".hud-time");e&&(e.textContent=`${this.t(`第${t.s.day}天`,`Day ${t.s.day}`)} · ${t.timeLabel()}`);const n=this.overlayRoot.querySelectorAll(".live-v-clock");if(n.length>0){const l=new Date,c=`${String(l.getHours()).padStart(2,"0")}:${String(l.getMinutes()).padStart(2,"0")}:${String(l.getSeconds()).padStart(2,"0")}`;n.forEach(h=>h.textContent=c)}const i=this.overlayRoot.querySelector(".pat-fill"),r=t.getCounterCustomer();if(i&&r){const l=Math.max(0,Math.min(100,Math.round(r.patience*100)));i.style.width=`${l}%`,i.style.background=r.patience>.58?"#45c466":r.patience>.28?"#f5a623":"#ef4444"}const a=this.overlayRoot.querySelector(".spatial-badges");if(a)if(this.modal!=="none")a.innerHTML="";else if(t.station==="kitchen"){const l=[];for(const c of t.patties){if(c.dropAnim<.92)continue;const h=this.project3D(`patty_${c.id}`);if(!h.visible)continue;const u=c.flipped?c.sideB:c.sideA,f=Math.min(100,Math.round(u/.72*100)),d=u>=(c.flipped?.68:.72)&&c.sideA<=1.28&&c.sideB<=1.28,v=c.sideA>1.28||c.sideB>1.28,y=v?"burnt":d?"ready":"cook",p=c.seasoned?"✦":"",m=v?this.t("焦✕","Burnt"):d?c.flipped?`${p}${this.t("上堡✓","Plate✓")}`:`${p}${this.t("翻面↻","Flip↻")}`:`${p}${f}%`;l.push(`<div class="patty-ring-tag ${y}" style="left:${h.x.toFixed(1)}%;top:${h.y.toFixed(1)}%">${m}</div>`)}if(t.assembly.grillEgg.cooking){const c=this.project3D("grill_egg");if(c.visible){const h=t.assembly.grillEgg.progress,u=h>1.38,f=h>=.72&&!u,d=u?"burnt":f?"ready":"cook",v=u?this.t("蛋焦✕","Burnt✕"):f?this.t("铲煎蛋✓","Egg✓"):`${this.t("煎蛋","Egg")} ${Math.min(100,Math.round(h/.72*100))}%`;l.push(`<div class="patty-ring-tag ${d}" style="left:${c.x.toFixed(1)}%;top:${c.y.toFixed(1)}%">${v}</div>`)}}if(t.assembly.fryerStage==="frying"||t.assembly.fryerStage==="fried_plain"){const c=this.project3D("fryer_vat");if(c.visible){const h=t.assembly.fryerStage==="frying"?`${this.t("油炸","Fry")} ${Math.round(t.assembly.fryerProgress*100)}%`:this.t("淋明太子酱!","Add Sauce!"),u=t.assembly.fryerStage==="fried_plain"?"ready":"cook";l.push(`<div class="patty-ring-tag ${u}" style="left:${c.x.toFixed(1)}%;top:${c.y.toFixed(1)}%">${h}</div>`)}}if(t.assembly.drinkStage==="pouring"){const c=this.project3D("drink_tap");c.visible&&l.push(`<div class="patty-ring-tag cook" style="left:${c.x.toFixed(1)}%;top:${c.y.toFixed(1)}%">${this.t("萃茶","Pour")} ${Math.round(t.assembly.drinkProgress*100)}%</div>`)}a.innerHTML=l.join("")}else if(t.station==="cashier")if(r?.phase==="paying"&&r.payment?.method==="cash"&&!r.payment.cashTaken){const l=this.project3D("take_cash");a.innerHTML=l.visible?`<button class="cash-tap-tag" data-take-cash style="left:${l.x.toFixed(1)}%;top:${l.y.toFixed(1)}%">${this.t("收现钞","Take")} ${ce(r.payment.cashTendered??r.payment.total)}</button>`:"";const c=a.querySelector("[data-take-cash]");c&&(c.onclick=()=>t.takeCustomerCashBill())}else a.innerHTML="";else if(t.station==="drawer"){if(r?.payment?.method==="cash"){const l=re((r.payment.cashTendered??r.payment.total)-r.payment.total);if(re(r.payment.changeGiven-l)>.01){const h=this.project3D("change_mat");a.innerHTML=h.visible?`<button class="mat-over-pill" data-undo-mat style="left:${h.x.toFixed(1)}%;top:${(h.y+8).toFixed(1)}%"><b>${ce(r.payment.changeGiven)}</b> ${this.t("多了·点垫退回","Over·Tap")}</button>`:"";const u=a.querySelector("[data-undo-mat]");u&&(u.onclick=()=>t.undoLastDrawerDenom())}else a.innerHTML=""}}else if(t.station==="overview"){const l=[];for(const u of t.customers){if(!u.headBubble)continue;const f=this.project3D(`cust_head_${u.id}`);if(!f.visible)continue;const d=u.headBubble.stars,v=`<span class="hb-gold">${"★".repeat(d)}</span><span class="hb-grey">${"★".repeat(5-d)}</span>`;l.push(`<div class="head-star-pill" style="left:${f.x.toFixed(1)}%;top:${f.y.toFixed(1)}%">${v}</div>`)}if(t.s.pendingCrates.length>0){const u=this.project3D("pallet_crates");u.visible&&l.push(`<button class="pallet-crate-pill" data-unpack-pallet style="left:${u.x.toFixed(1)}%;top:${u.y.toFixed(1)}%">✦ ${this.t(`点击拆箱 (${t.s.pendingCrates.length})`,`Unpack (${t.s.pendingCrates.length})`)}</button>`)}if(t.s.dirtyTables.forEach((u,f)=>{if(!u.dirty)return;const d=this.project3D(`dirty_table_${f}`);d.visible&&l.push(`<button class="dirty-tbl-pill" data-clean-tbl="${f}" style="left:${d.x.toFixed(1)}%;top:${d.y.toFixed(1)}%">✦ ${this.t(`擦桌 +${ce(u.tipAmount)}`,`Wipe +${ce(u.tipAmount)}`)}</button>`)}),t.s.floorTrashCount>0){const u=this.project3D("floor_trash");u.visible&&l.push(`<button class="dirty-tbl-pill" data-sweep-flr style="left:${u.x.toFixed(1)}%;top:${u.y.toFixed(1)}%">✦ ${this.t("清扫地面","Sweep")}</button>`)}a.innerHTML=l.join("");const c=a.querySelector("[data-unpack-pallet]");c&&(c.onclick=()=>t.unpackPalletCrate()),a.querySelectorAll("[data-clean-tbl]").forEach(u=>{u.onclick=()=>t.cleanTable(Number(u.dataset.cleanTbl))});const h=a.querySelector("[data-sweep-flr]");h&&(h.onclick=()=>t.sweepFloorTrash())}else a.innerHTML="";const o=this.overlayRoot.querySelector(".floats-layer");o&&(o.innerHTML=t.floats.map(l=>{const c=36-l.age*15,h=Math.max(0,1-l.age/1.55);return`<div class="float-pop" style="top:${c}%;color:${l.color};opacity:${h.toFixed(2)}">${l.text}</div>`}).join(""))}renderSplashAndLoading(){const t=this.game;return t.screen==="splash"?`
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
          <button class="ft-pause-btn" data-open-modal="settings">${El()}</button>
          <button class="ft-wheel-mini" data-open-modal="wheel">
            ${Al()}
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
          <div class="ft-cash-pill"><span class="coin-wrap">${wl()}</span><b>${ce(t.s.money)}</b></div>
        </div>
      </header>

      <div class="ext-bottom">
        <div class="day-chip">${Tl()}<span>${this.t(`第 ${t.s.day} 天`,`Day ${t.s.day}`)}</span></div>
        <button class="open-hero-btn" data-enter-shop>${this.t("开店","OPEN")}</button>
      </div>
    </div>`}renderPiggyNaming(){const e=this.game.zh()?Dc:Ic;return`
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
        <span class="wheel-svg-box">${Al()}</span>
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
    </div>`}renderOrderStrip(){const t=this.game;if(t.station==="drawer")return"";const e=t.getCounterCustomer();if(!e)return"";const n=un[e.order.burger],i=t.assembly,r=n.needsCheese?e.order.extraCheese?2:1:0,a=Math.round(e.patience*100),o=e.patience>.58?"#45c466":e.patience>.28?"#f5a623":"#ef4444",l=e.service==="delivery"?`<span class="guest-pill rider">${this.t("外卖","Rider")} ${e.order.code}</span>`:e.isRegular?`<span class="guest-pill regular">♥ ${this.t(`熟客×${e.visitCount}`,`Reg×${e.visitCount}`)} ${this.zh()?e.nameZh:e.nameEn}</span>`:`<span class="guest-pill newbie">✦ ${this.t("新客","New")} ${this.zh()?e.nameZh:e.nameEn}</span>`;if(t.station==="kitchen"&&e.phase==="ordering"){const h=[{done:i.bunBottom,label:this.t("面包","Bun")},{done:i.lettuce,label:this.t("生菜","Lettuce")},{done:i.patties>=n.patties,label:n.patties>1?this.t(`肉饼×${n.patties}`,"Patty×2"):this.t("煎肉饼","Patty")}];r>0&&h.push({done:i.cheeseCount>=r,label:r>1?this.t("双芝士","2×Cheese"):this.t("芝士","Cheese")}),n.needsPineapple&&h.push({done:i.pineapple,label:this.t("烤菠萝","Pine")}),n.needsEgg&&h.push({done:i.egg,label:this.t("煎蛋","Egg")}),h.push({done:i.sauce===n.sauce,label:n.sauce==="houseMayo"?this.t("白酱","Mayo"):this.t("甜辣酱","Chilli")}),h.push({done:i.bunTop,label:this.t("面包","Bun")}),e.order.side&&h.push({done:i.sideReady===e.order.side,label:this.zh()?xn[e.order.side].nameZh:xn[e.order.side].nameEn}),e.order.drink&&h.push({done:i.drinkReady===e.order.drink,label:this.zh()?Ri[e.order.drink].nameZh:Ri[e.order.drink].nameEn});const u=t.isFoodCraftedForCustomer(e);let f="";return u&&(e.service==="dinein"?f=`<span class="pack-guide-tag">${this.t("→ 点击右侧「打包·出餐」端上托盘","→ Tap Right Tray to Serve")}</span>`:i.packStage==="open"?f=`<span class="pack-guide-tag">${this.t("→ 点右侧包装盒 ①合盒","→ Tap Box (1/3)")}</span>`:i.packStage==="wrapped_box"?f=`<span class="pack-guide-tag">${this.t("→ 再点包装区 ②装牛皮袋","→ Tap Bag (2/3)")}</span>`:i.packStage==="in_bag"&&(f=`<span class="pack-guide-tag">${this.t("→ 再点包装区 ③贴封口贴","→ Seal Bag (3/3)")}</span>`)),`
      <div class="kitchen-ticket">
        <div class="kt-head">
          ${l}
          <b class="kt-burger">${this.zh()?n.nameZh:n.nameEn}</b>
          <div class="pat-track"><div class="pat-fill" style="width:${a}%;background:${o}"></div></div>
        </div>
        <span class="kt-sep"></span>
        <div class="kt-steps">
          ${u?`<span class="step-chip done">✓ ${this.t("餐点齐备","All Ready")}</span>${f}`:h.map(d=>`<span class="step-chip ${d.done?"done":""}">${d.done?"✓":""}${d.label}</span>`).join("")}
        </div>
      </div>`}const c=t.isOrderReadyToHandOver(e);return`
    <div class="visual-strip">
      ${l}
      <span class="svc-ic ${e.service}">${D0(e.service)}</span>
      <span class="step-ic"><img src="${n.img}" alt="" /></span>
      ${e.order.side?`<span class="step-ic"><img src="${xn[e.order.side].img}" alt="" /></span>`:""}
      ${e.order.drink?`<span class="drink-dot" style="background:${Ri[e.order.drink].liquidColor}">茶</span>`:""}
      <b class="ord-price">${ce(e.order.total)}</b>
      <div class="pat-track"><div class="pat-fill" style="width:${a}%;background:${o}"></div></div>
      ${e.phase==="paying"?t.station!=="cashier"?`<button class="mini-go green" data-go-station="cashier">${this.t("去收银","Checkout")}</button>`:"":c?`<button class="mini-go green" data-serve-order>${this.t("出餐","Serve")}</button>`:`<button class="mini-go orange" data-go-station="kitchen">${this.t("去做堡","Prep")}</button>`}
    </div>`}renderStationControls(){const t=this.game,e=t.getCounterCustomer();if(t.station==="kitchen")return`
      <div class="back-corner">
        <button class="ft-back-btn" data-go-station="overview">${this.t("返回","Back")}</button>
      </div>
      <div class="grill-corner-tools">
        <button class="ft-reset-btn" data-open-modal="wholesaler" title="Supply">补</button>
        <button class="ft-reset-btn" data-clear-burger title="Reset">↺</button>
      </div>`;if(t.station==="drawer"){const o=e?.payment,l=o?re((o.cashTendered??o.total)-o.total):0,c=!!(o&&Math.abs(o.changeGiven-l)<.01);return`
      <div class="back-corner">
        <button class="ft-back-btn" data-go-station="cashier">${this.t("返回","Back")}</button>
      </div>
      <div class="ft-drawer-stack">
        <button class="ft-hint-btn" data-drawer-hint>${this.t("提示","Hint")}</button>
        <button class="ft-give-btn ${c?"exact":""}" data-drawer-confirm>${this.t("给出","Give")}</button>
      </div>`}if(t.station==="cashier"){let o="";if(e?.phase==="paying"&&e.payment){const l=e.payment;if(l.method==="qr"&&l.qrReceipt){const c=l.qrReceipt,h=c.flaw==="pending";return`
          <div class="back-corner">
            <button class="ft-back-btn" data-go-station="overview">${this.t("返回","Back")}</button>
          </div>
          <div class="qr-verify-card">
            <div class="qr-banner">
              <span>DuitNow · 转账核验</span>
              <b>${this.t("应付","Due")} ${ce(l.total)}</b>
            </div>
            <div class="qr-screen-box">
              <div class="qr-row"><span>${this.t("收款商户","Merchant")}</span><b>Stupiak’s Pork Burger</b></div>
              <div class="qr-amt-box">
                <small>${this.t("顾客转账金额","Paid Amount")}</small>
                <strong>${ce(c.shownAmount)}</strong>
              </div>
              <div class="qr-row">
                <span>${this.t("状态","Status")}</span>
                <b class="${h?"amber-txt":"green-txt"}">${this.zh()?c.statusTextZh:c.statusTextEn}</b>
              </div>
              <div class="qr-row">
                <span>${this.t("时间","Time")}</span>
                <b>${this.zh()?c.timeTextZh:c.timeTextEn}</b>
              </div>
            </div>
            ${l.feedback?`<div class="pay-warn ${l.feedback.kind}">${l.feedback.text}</div>`:""}
            <div class="qr-actions">
              <button class="qr-reject-btn" data-qr-verify="reject">${this.t("↻ 有问题·请重付","↻ Ask Re-pay")}</button>
              <button class="qr-ok-btn" data-qr-verify="approve">${this.t("✓ 核对无误·收款","✓ Confirm Paid")}</button>
            </div>
          </div>`}l.method==="card"&&(o=`
          <div class="ft-slate-pos">
            <div class="slate-lcd">
              <small>${this.t("金额","Total")} ${ce(l.total)}</small>
              <strong>RM ${l.keypadInput||"0.00"}</strong>
            </div>
            ${l.feedback?`<div class="pay-warn warn">${l.feedback.text}</div>`:""}
            <div class="slate-grid">
              ${["1","2","3","4","5","6","7","8","9"].map(c=>`<button class="slate-key" data-kp="${c}">${c}</button>`).join("")}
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
      ${o}`}const n=t.s.stock.porkPatty<=2||t.s.stock.bun<=2||t.s.stock.lettuce<=2||t.s.stock.fries<=2,i=e?.phase==="paying"?1:0,r=e?.phase==="ordering"?1:0,a=t.totalMessCount();return`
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
      <button class="ft-btn sky ${a>0?"pulse":""}" data-clean-mess>
        <span class="broom-svg-wrap">${L0()}</span><span>${this.t("打扫","Clean")}</span>
        ${a>0?`<em class="mini-dot">${a}</em>`:""}
      </button>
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
          ${Pl.map(e=>{const n=t.s.stock[e.id]??0,i=t.s.money>=e.cost;return`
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
    </div>`}renderHandbookModal(){const t=this.game,e=t.s.unlockedRecipes.length+t.s.unlockedSides.length+ji.length,n=ar.length+or.length+ji.length;let i="";if(this.bookTab==="catalog"){const r=[];for(const a of ar){const o=un[a],l=t.s.unlockedRecipes.includes(a),c=t.s.soldCounts[a]??0,h=Math.min(100,Math.round(c/20*100));r.push(`
          <div class="cat-card ${l?"":"locked"}">
            <div class="cat-img-wrap"><img src="${o.img}" alt="" /></div>
            <b>${l?this.zh()?o.nameZh:o.nameEn:"???"}</b>
            ${l?`<small>${c}/20</small><div class="cat-bar"><div style="width:${h}%"></div></div>`:`<small>${this.t("许可证未解锁","Locked")}</small>`}
          </div>`)}for(const a of or){const o=xn[a],l=t.s.unlockedSides.includes(a),c=t.s.soldCounts[a]??0,h=Math.min(100,Math.round(c/20*100));r.push(`
          <div class="cat-card ${l?"":"locked"}">
            <div class="cat-img-wrap"><img src="${o.img}" alt="" /></div>
            <b>${l?this.zh()?o.nameZh:o.nameEn:"???"}</b>
            ${l?`<small>${c}/20</small><div class="cat-bar"><div style="width:${h}%"></div></div>`:`<small>${this.t("许可证未解锁","Locked")}</small>`}
          </div>`)}for(const a of ji){const o=Ri[a],l=t.s.soldCounts[a]??0,c=Math.min(100,Math.round(l/20*100));r.push(`
          <div class="cat-card">
            <div class="cat-img-wrap"><span class="tea-swatch" style="background:${o.liquidColor}">茶</span></div>
            <b>${this.zh()?o.nameZh:o.nameEn}</b>
            <small>${l}/20</small>
            <div class="cat-bar"><div style="width:${c}%"></div></div>
          </div>`)}i=`<div class="catalog-grid">${r.join("")}</div>`}else this.bookTab==="regulars"?i=t.s.regulars.length===0?`<div class="empty-note">${this.t("用心做好每一单猪堡，满意的新客就会登记进手帐成为你的老顾客（每次回店额外打赏！）","Delight New Customers to register them as Returning Regulars!")}</div>`:`<div class="reg-grid">
              ${t.s.regulars.map(r=>{const a=un[r.favBurger];return`
                  <div class="reg-card">
                    <div class="reg-top">
                      <b>♥ ${this.zh()?r.nameZh:r.nameEn}</b>
                      <span class="reg-cnt">${this.t(`到店 ${r.visits} 次`,`${r.visits} Visits`)}</span>
                    </div>
                    <div class="reg-fav">${this.t("最爱：","Fav: ")}${this.zh()?a.nameZh:a.nameEn}</div>
                    <div class="reg-spent">${this.t("累计消费","Spent")} ${ce(r.totalSpent)}</div>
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
          ${ar.map(e=>{const n=un[e],i=t.s.unlockedRecipes.includes(e),r=t.s.money>=n.unlockCost;return`
            <div class="lic-card ${i?"owned":""}">
              <img src="${n.img}" alt="" />
              <div class="lic-mid">
                <b>${this.zh()?n.nameZh:n.nameEn}</b>
                <small>${this.t("售价","Sell")} ${ce(n.price)} · ${n.sauce==="houseMayo"?this.t("配秘制蒜香白酱","House Garlic Mayo"):this.t("配泰式甜辣煎蛋","Thai Sweet Chilli & Egg")}</small>
              </div>
              ${i?`<span class="lic-owned-pill">${this.t("已拥有 ✓","Owned ✓")}</span>`:`<button class="lic-buy-btn ${r?"":"off"}" data-unlock-burger="${e}">${this.t("解锁","Unlock")} RM ${n.unlockCost}</button>`}
            </div>`}).join("")}
          ${or.map(e=>{const n=xn[e],i=t.s.unlockedSides.includes(e),r=t.s.money>=n.unlockCost;return`
            <div class="lic-card ${i?"owned":""}">
              <img src="${n.img}" alt="" />
              <div class="lic-mid">
                <b>${this.zh()?n.nameZh:n.nameEn}</b>
                <small>${this.t("售价","Sell")} ${ce(n.price)} · ${this.t("现炸酥脆人气配餐","Freshly fried crispy side")}</small>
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
            <div><span>${this.t("营业收入","Revenue")}</span><b class="green">+${ce(e.revenue)}</b></div>
            <div><span>${this.t("批发支出","Supplies")}</span><b class="red">-${ce(e.supplyCost)}</b></div>
            <div class="sum-net"><span>${this.t("今日净赚","Net Profit")}</span><b>${e.net>=0?"+":""}${ce(e.net)}</b></div>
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
          <button class="ft-pause-btn" data-open-modal="settings">${El()}</button>
          ${t.station!=="drawer"?`<div class="ft-rep-pill" data-open-modal="handbook" data-sub-tab="reviews" style="cursor:pointer">
                  <span class="star-lv">★ ${n}</span>
                  <div class="lv-bar"><div class="lv-fill" style="width:${i}%"></div></div>
                  <span class="rep-score">★ ${t.s.rating.toFixed(1)}</span>
                </div>`:""}
        </div>

        ${t.station!=="drawer"?`<div class="ft-center">
                <div class="ft-time-pill">${Tl()}<span class="hud-time">${this.t(`第${t.s.day}天`,`Day ${t.s.day}`)} · ${t.timeLabel()}</span></div>
                ${t.shopState==="prep"?`<button class="ft-open-btn" data-open-doors>☀ ${this.t("开店","Open")}</button>`:""}
              </div>`:""}

        <div class="ft-right">
          <div class="ft-cash-pill"><span class="coin-wrap">${wl()}</span><b>${ce(t.s.money)}</b></div>
        </div>
      </header>

      ${this.renderSubLeftQuestAndWheel()}
      ${this.renderOrderStrip()}
      ${this.renderStationControls()}
      ${t.showPiggyNaming?this.renderPiggyNaming():""}
      ${this.renderModals()}
    `,this.bind(),this.mountWheelIfVisible(),this.tickLive()}mountWheelIfVisible(){if(this.modal==="wheel"&&this.wheelTab==="spin"){const t=this.overlayRoot.querySelector("#lucky-wheel-canvas");t&&(this.wheelInstance&&this.wheelInstance.destroy(),this.wheelInstance=new I0(t,()=>this.game.zh(),e=>{const n=this.game.commitWheelPrize(e);this.lastWonBanner=n?{title:this.zh()?n.titleZh:n.titleEn,sub:`${this.t("核销码","Code")}: ${n.code} · ${this.t("已存入门店礼券包","Saved in Wallet")}`,isVoucher:!0}:{title:this.zh()?e.labelZh:e.labelEn,sub:this.t("奖励已实时发放到店铺账户！","Credited to your shop!"),isVoucher:!1},this.render()}))}else this.wheelInstance&&(this.wheelInstance.destroy(),this.wheelInstance=null)}bind(){const t=e=>this.overlayRoot.querySelectorAll(e);t("[data-dismiss-portrait]").forEach(e=>e.addEventListener("click",()=>{this.portraitDismissed=!0,this.render()})),t("[data-enter-shop]").forEach(e=>e.addEventListener("click",()=>this.game.enterShopFromExterior())),t("[data-open-doors]").forEach(e=>e.addEventListener("click",()=>this.game.openDoorsForBusiness())),t("[data-piggy-input]").forEach(e=>e.addEventListener("input",()=>{this.draftPiggyName=e.value})),t("[data-pick-name]").forEach(e=>e.addEventListener("click",()=>{this.draftPiggyName=e.dataset.pickName||"",it.tick(3),this.render()})),t("[data-confirm-piggy]").forEach(e=>e.addEventListener("click",()=>this.game.confirmPiggyName(this.draftPiggyName))),t("[data-go-station]").forEach(e=>e.addEventListener("click",n=>{n.stopPropagation(),this.game.setStation(e.dataset.goStation)})),t("[data-open-modal]").forEach(e=>e.addEventListener("click",n=>{n.stopPropagation(),this.openModal(e.dataset.openModal||"none",e.dataset.subTab)})),t("[data-book-tab]").forEach(e=>e.addEventListener("click",()=>{this.bookTab=e.dataset.bookTab,it.tick(2),this.render()})),t("[data-wheel-tab]").forEach(e=>e.addEventListener("click",()=>{this.wheelTab=e.dataset.wheelTab,it.tick(2),this.render()})),t("[data-claim-quest]").forEach(e=>e.addEventListener("click",()=>{this.game.claimQuestReward()&&this.openModal("wheel","spin")})),t("[data-trigger-spin]").forEach(e=>e.addEventListener("click",()=>{if(!this.wheelInstance||this.wheelInstance.isSpinning())return;const n=this.game.pickWheelWinnerIndex();if(n<0){it.alert();return}this.lastWonBanner=null,this.overlayRoot.querySelectorAll(".spin-count-box strong, .spin-tok-num").forEach(r=>r.textContent=String(this.game.s.spinTokens)),this.wheelInstance.spin(n)})),t("[data-hold-redeem]").forEach(e=>{const n=e.dataset.holdRedeem,i=()=>{e.classList.add("holding"),this.holdTimer&&window.clearTimeout(this.holdTimer),this.holdTimer=window.setTimeout(()=>{this.game.redeemStoreVoucher(n)},1200)},r=()=>{e.classList.remove("holding"),this.holdTimer&&(window.clearTimeout(this.holdTimer),this.holdTimer=null)};e.addEventListener("pointerdown",i),e.addEventListener("pointerup",r),e.addEventListener("pointerleave",r)}),t("[data-close-bg]").forEach(e=>e.addEventListener("click",n=>{n.target===e&&this.openModal("none")})),t("[data-clean-mess]").forEach(e=>e.addEventListener("click",n=>{n.stopPropagation(),this.game.cleanNextMess()})),t("[data-clear-burger]").forEach(e=>e.addEventListener("click",()=>this.game.clearAssembly())),t("[data-serve-order]").forEach(e=>e.addEventListener("click",()=>this.game.serveBuiltOrder())),t("[data-drawer-hint]").forEach(e=>e.addEventListener("click",()=>this.game.requestDrawerHint())),t("[data-drawer-confirm]").forEach(e=>e.addEventListener("click",()=>this.game.confirmCashCheckout())),t("[data-qr-verify]").forEach(e=>e.addEventListener("click",()=>{this.game.verifyQrPayment(e.dataset.qrVerify==="approve")})),t("[data-kp]").forEach(e=>e.addEventListener("click",()=>this.game.pressKeypad(e.dataset.kp))),t("[data-kp-ok]").forEach(e=>e.addEventListener("click",()=>this.game.confirmKeypadCheckout())),t("[data-buy-pack]").forEach(e=>e.addEventListener("click",()=>{this.game.orderSupply(e.dataset.buyPack)})),t("[data-unlock-burger]").forEach(e=>e.addEventListener("click",()=>this.game.unlockRecipe(e.dataset.unlockBurger))),t("[data-unlock-side]").forEach(e=>e.addEventListener("click",()=>this.game.unlockSide(e.dataset.unlockSide))),t("[data-toggle-sound]").forEach(e=>e.addEventListener("click",()=>this.game.toggleSound())),t("[data-set-lang]").forEach(e=>e.addEventListener("click",()=>this.game.setLang(e.dataset.setLang))),t("[data-reset-save]").forEach(e=>e.addEventListener("click",()=>{window.confirm(this.t("确定清除本设备存档并重新开始？","Reset save on this device?"))&&(this.openModal("none"),this.game.resetSave())})),t("[data-next-day]").forEach(e=>e.addEventListener("click",()=>this.game.nextDay()))}}document.addEventListener("gesturestart",s=>s.preventDefault(),{passive:!1});document.addEventListener("gesturechange",s=>s.preventDefault(),{passive:!1});let Rl=0;document.addEventListener("touchend",s=>{if(s.target?.tagName==="INPUT")return;const e=Date.now();e-Rl<=320&&s.preventDefault(),Rl=e},{passive:!1});const U0=document.getElementById("root");U0.innerHTML=`
  <div class="app-shell">
    <div class="canvas-host" id="canvas-host"></div>
    <div class="ui-overlay" id="ui-overlay"></div>
  </div>
`;const F0=document.getElementById("canvas-host"),k0=document.getElementById("ui-overlay"),Jt=new Uc;let no;const Ke=new C0(F0,s=>{Jt.screen!=="play"||Jt.showPiggyNaming||(s.type==="station"?Jt.setStation(s.station):s.type==="piggyFloor"?Jt.petFloorPiggy():s.type==="piggyCounter"?Jt.tapCounterPiggyBank():s.type==="cleanTable"?Jt.cleanTable(s.index):s.type==="sweepFloor"?Jt.sweepFloorTrash():s.type==="phone"?no.openModal("wholesaler"):s.type==="unpackCrate"?Jt.unpackPalletCrate():s.type==="kitchenTap"?Jt.handleKitchenTap(s.target):s.type==="patty"?Jt.interactPatty(s.id):s.type==="takeCash"?Jt.takeCustomerCashBill():s.type==="drawerDenom"?Jt.addDrawerDenom(s.value):s.type==="undoDenom"&&Jt.undoLastDrawerDenom())});no=new N0(k0,Jt,s=>Ke.projectAnchor(s));Jt.onTriggerVan=()=>Ke.triggerDeliveryVan(1);Jt.onTriggerPiggyHop=()=>Ke.triggerPiggyHop();Jt.onTriggerCounterPigWobble=()=>Ke.triggerCounterPigWobble();Jt.onTriggerCleanSparkle=(s,t)=>Ke.triggerCleanSparkle(s,t);let Cl=performance.now();function wc(s){requestAnimationFrame(wc);const t=Math.min(.05,(s-Cl)/1e3);Cl=s,Jt.step(t);const e=Jt.getCounterCustomer(),n=Jt.station==="cashier"&&e?.phase==="paying"&&e.payment?.method==="cash"&&!e.payment.cashTaken,i=!!(Jt.station==="drawer"||e?.phase==="paying"&&e.payment?.method==="cash"&&e.payment.cashTaken),r=e?.phase==="paying"&&e.payment?.method==="card";Ke.setCameraStation(Jt.station),Ke.setShopState(Jt.shopState),Ke.syncHighlight(Jt.getNextHighlightKey()),Ke.syncPalletCrates(Jt.s.pendingCrates.length),Ke.syncCleanliness(Jt.s.dirtyTables,Jt.s.floorTrashCount),Ke.syncCashState(i,n,e?.payment?.cashBills,e?.payment?.givenDenoms??[],e?.payment?.total??0,e?.payment?.cashTendered??0,Jt.drawerHintDenom,r),Ke.syncKitchen(Jt.patties,Jt.assembly,Jt.spiceShakeAnim),Ke.syncCustomers(Jt.customers),Ke.render(t,Jt.patties.length>0||Jt.assembly.grillEgg.cooking||Jt.assembly.fryerStage==="frying"),no.tickLive()}requestAnimationFrame(wc);"serviceWorker"in navigator&&location.protocol==="https:"&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});
