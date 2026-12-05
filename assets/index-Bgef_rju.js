(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const d of a.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();const v={bun:{nameZh:"松软布里欧修面包",nameEn:"Brioche Buns",packSize:6,packCost:9,maxStock:18,color:"#f3b965"},patty:{nameZh:"100g 纯猪里脊肉饼",nameEn:"100g Pure Pork Patties",packSize:6,packCost:24,maxStock:18,color:"#df7e78"},lettuce:{nameZh:"新鲜珊瑚生菜",nameEn:"Coral Lettuce",packSize:8,packCost:6,maxStock:20,color:"#76c86b"},pineapple:{nameZh:"厚切金黄凤梨片",nameEn:"Golden Pineapple",packSize:6,packCost:8,maxStock:18,color:"#ffe066"},cheese:{nameZh:"片装车打芝士",nameEn:"Cheddar Slices",packSize:8,packCost:8,maxStock:20,color:"#ffbd2e"},sauce:{nameZh:"招牌炙烧芝士酱",nameEn:"Signature Cheese Sauce",packSize:8,packCost:7,maxStock:20,color:"#f6a52e"},friesRaw:{nameZh:"明太子脆薯原料",nameEn:"Crispy Mentaiko Fries",packSize:6,packCost:14,maxStock:16,color:"#f5c542"},teaBase:{nameZh:"泰奶/泰绿茶底",nameEn:"Thai Tea & Green Tea",packSize:6,packCost:12,maxStock:16,color:"#78bd6b"}},k={classic:{id:"classic",nameZh:"经典纯猪堡",nameEn:"Classic Pork Burger",price:17.5,layers:["bunBottom","lettuce","patty","cheese","sauce","bunTop","flag"],pattyCount:1,hasPineapple:!1,descZh:"100g纯猪里脊黄金肥瘦肉饼 · 现煎爆汁",descEn:"100g pure pork tenderloin patty · seared juicy"},signature:{id:"signature",nameZh:"招牌菠萝猪堡",nameEn:"Signature Pork Burger",price:20,licenseId:"lic_signature",layers:["bunBottom","lettuce","patty","pineapple","cheese","sauce","bunTop","flag"],pattyCount:1,hasPineapple:!0,descZh:"招牌酸甜菠萝片 + 100g厚猪排 + 流心芝士酱",descEn:"Juicy pineapple ring + 100g pork patty + signature cheese"},double:{id:"double",nameZh:"销量王双层猪堡",nameEn:"Double Pork Burger",price:28,licenseId:"lic_double",layers:["bunBottom","lettuce","patty","patty","pineapple","cheese","sauce","bunTop","flag"],pattyCount:2,hasPineapple:!0,descZh:"双层200g纯猪肉饼叠高高 · 肉食控最爱",descEn:"Double 100g pure pork patties stacked high"},sesame:{id:"sesame",nameZh:"焙煎芝麻厚猪堡",nameEn:"Roasted Sesame Pork",price:25.5,licenseId:"lic_sesame",layers:["bunBottom","lettuce","patty","cheese","sauce","bunTop","flag"],pattyCount:1,hasPineapple:!1,hasSesameSauce:!0,descZh:"日式焙煎芝麻香气 + 炙烧芝士厚猪排",descEn:"Nutty Japanese roasted sesame + seared pork patty"}},m={mentaikoFries:{id:"mentaikoFries",nameZh:"明太子脆薯 (XL)",nameEn:"Mentaiko Fries",price:15,licenseId:"lic_fries"},thaiGreenTea:{id:"thaiGreenTea",nameZh:"冰泰式绿茶",nameEn:"Iced Thai Green Tea",price:8.5,licenseId:"lic_drinks"},thaiMilkTea:{id:"thaiMilkTea",nameZh:"冰泰式奶茶",nameEn:"Iced Thai Milk Tea",price:8.5,licenseId:"lic_drinks"}},$=[{id:"lic_signature",nameZh:"招牌菠萝猪堡许可证",nameEn:"Signature Pineapple License",cost:45,dayUnlock:1,icon:"🍍",descZh:"解锁阿笨镇店招牌【菠萝芝士猪堡】(RM20)",descEn:"Unlock Stupiak's signature Pineapple Cheese Burger (RM20)"},{id:"lic_drinks",nameZh:"泰式绿茶/奶茶吧台",nameEn:"Thai Tea & Green Tea Bar",cost:75,dayUnlock:1,icon:"🧋",descZh:"解锁冰泰绿 & 冰泰奶，每单额外 +RM8.50",descEn:"Serve iced Thai Green Tea & Milk Tea (+RM8.50/cup)"},{id:"lic_fries",nameZh:"明太子脆薯炸炉",nameEn:"Mentaiko Fries Fryer",cost:110,dayUnlock:2,icon:"🍟",descZh:"解锁人气王【明太子脆薯】(+RM15/份)",descEn:"Serve popular XL Mentaiko Crispy Fries (+RM15)"},{id:"lic_double",nameZh:"销量王双层猪堡",nameEn:"Double Pork Burger License",cost:150,dayUnlock:2,icon:"🍔",descZh:"解锁超高利润【200g双层厚猪堡】(RM28)",descEn:"Unlock bestseller Double 200g Pork Burger (RM28)"},{id:"lic_sesame",nameZh:"日式焙煎芝麻堡",nameEn:"Roasted Sesame Pork License",cost:190,dayUnlock:3,icon:"✨",descZh:"解锁【焙煎芝麻厚猪堡】(RM25.50)",descEn:"Unlock nutty Roasted Sesame Pork Burger (RM25.50)"}],T=[{id:"upg_grill4",category:"equipment",nameZh:"加宽双区铁板 (4炉位)",nameEn:"Wide 4-Slot Iron Griddle",cost:65,icon:"🔥",descZh:"铁板从 2 块扩到 4 块，同时煎双层猪排超顺手",descEn:"Expand griddle from 2 to 4 patties at once"},{id:"upg_xmas_lights",category:"decor",nameZh:"圣诞暖光串灯 & 礼盒树",nameEn:"Cozy Christmas Lights & Tree",cost:55,icon:"🎄",descZh:"装点圣诞树与金色暖灯，顾客小费 +25%",descEn:"Warm holiday tree & fairy lights · +25% tips"},{id:"upg_pos_beep",category:"equipment",nameZh:"语音播报防逃单收款箱",nameEn:"Smart Voice QR Speaker",cost:95,icon:"📢",descZh:"核对 QR/转账时高亮标出假截图与金额异常！",descEn:"Highlights fake/short QR receipts when inspecting!"},{id:"upg_helper",category:"staff",nameZh:"雇佣备料小帮手",nameEn:"Hire Morning Prep Helper",cost:140,icon:"🧑‍🍳",descZh:"每天自动帮忙把拆好的备料补得整整齐齐，烤肉提速 20%",descEn:"Auto-stocks prep bins daily & speeds up grilling 20%"},{id:"upg_xmas_banner",category:"decor",nameZh:"手绘「100%纯猪里脊」墙画升级",nameEn:"Premium Slogan Gallery & Wreath",cost:120,icon:"🖼️",descZh:"店面更有质感，每天额外吸引 2 位熟客上门",descEn:"Upgraded story posters & wreath · +2 daily customers"}],x=[{charIndex:0,nameZh:"阿明 (上班族)",nameEn:"Ah Ming",greetingsZh:["刚下班饿死了，来一个热腾腾的猪堡！","你们家 100% 纯猪肉饼真的超多汁！","圣诞节快乐老板，今天犒劳自己一下～"],greetingsEn:["Just off work, craving your juicy pork burger!","Your 100% pure pork patty never misses!","Merry Christmas! Treating myself today~"]},{charIndex:1,nameZh:"Chloe (大学生)",nameEn:"Chloe",greetingsZh:["哇店里圣诞灯好温馨！我要点这个～","朋友推荐说你们芝士酱必吃，帮我多挤一点！","柜台那只戴圣诞帽的小猪好可爱哈哈哈！"],greetingsEn:["The Christmas lights here are so cozy! I'll have this~","My friend raved about your torched cheese sauce!","Omg that little Santa pig on the counter is adorable!"]},{charIndex:2,nameZh:"陈叔 (老街坊)",nameEn:"Uncle Tan",greetingsZh:["老板，照旧来个厚厚的猪肉堡，现煎最香！","经过闻到煎肉香味就忍不住走进来了～","小猪吉祥物今天也很精神哦，哈哈哈！"],greetingsEn:["Boss, one thick freshly seared pork burger please!","Smelled the sizzling grill from outside, couldn't resist~","Little piggy mascot looks festive today!"]},{charIndex:3,nameZh:"Jason (探店博主)",nameEn:"Jason (Foodie)",greetingsZh:["帮我插好阿笨小猪旗哦，待会儿拍圣诞美食照！","听说你们黄金肥瘦猪里脊配方一绝，今天来打卡！","越厚越流心越好，拍出来一定爆赞！"],greetingsEn:["Make sure the little pig flag is on top for my photo!","Heard your pork tenderloin-fat ratio is legendary!","Extra juicy please, filming a holiday food vlog!"]},{charIndex:4,nameZh:"小琳 (设计师)",nameEn:"Mei Lin",greetingsZh:["加班前先打包一份阿笨猪堡回工作室吃～","天气凉凉的，吃个热乎乎的芝士猪堡太幸福了！","老板今天圣诞氛围好治愈，像在绘本里一样。"],greetingsEn:["Grabbing a cozy burger before late studio work~","Nothing beats a hot cheesy pork burger on a cool evening!","Love the cozy storybook Christmas vibe in here!"]},{charIndex:5,nameZh:"Kevin (健身党)",nameEn:"Kevin",greetingsZh:["练完胸需要 100% 纯猪里脊补蛋白质！","今天放纵餐，给我来一份超满足的！","现煎厚肉饼配热芝士，太顶了老板！"],greetingsEn:["Post-workout protein! 100% pure pork tenderloin time!","Cheat day! Hit me with your juiciest burger!","Fresh off the iron grill — unbeatable!"]},{charIndex:6,nameZh:"林阿姨 (邻居)",nameEn:"Aunty Lim",greetingsZh:["买回去给孙子吃，他天天吵着要小猪旗汉堡！","阿笨老板生意兴隆呀，圣诞节快乐！","肉要煎得金黄香喷喷的哦～"],greetingsEn:["Buying for my grandson — he loves the little pig flag!","Business is booming! Merry Christmas, boss!","Sear it nice and golden brown for me~"]},{charIndex:7,nameZh:"Lucas (游客)",nameEn:"Lucas",greetingsZh:["慕名而来！朋友说来这里一定要吃阿笨猪堡！","哇，这间小店的圣诞装饰好温暖！","Can I get your bestseller pork burger please?"],greetingsEn:["Everyone told me Stupiak's Pork Burger is a must-try!","Wow, this cozy burger joint feels so festive!","One bestseller pork burger, freshly grilled please!"]}],F=[{author:"Chloe",textZh:"100%纯猪里脊真的爆汁！圣诞灯串好温馨 🎄",textEn:"100% pure pork patty is SO juicy! Love the Christmas vibe 🎄",stars:5},{author:"Uncle Tan",textZh:"阿笨小猪戴圣诞帽太可爱了，明天还来！",textEn:"Santa hat piggy mascot is adorable, coming back tomorrow!",stars:5},{author:"Jason",textZh:"菠萝配流心芝士酱绝了，小猪旗拍照超上镜 📸",textEn:"Pineapple + cheese sauce is perfection, pig flag looks great!",stars:5},{author:"Mei Lin",textZh:"老板收银很细心，出餐又快又热乎～",textEn:"Super attentive service and piping hot fresh burgers~",stars:5},{author:"Kevin",textZh:"厚切 100g 纯肉饼太实在了，吃一口就上头！",textEn:"Thick 100g pure pork patty — genuinely addictive!",stars:5}];function b(){return{version:1,lang:"zh",sound:!0,day:1,money:35,reputation:0,totalServed:0,totalScamsCaught:0,stock:{bun:5,patty:5,lettuce:6,pineapple:4,cheese:6,sauce:6,friesRaw:0,teaBase:0},crates:{bun:4,patty:4,lettuce:0,pineapple:0,cheese:0,sauce:0,friesRaw:0,teaBase:0},licenses:[],upgrades:[],pigPets:0}}class Q{ctx=null;enabled=!0;ensure(){if(!this.enabled)return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}tone(e,t,s,i="sine",a=.08,d=0){const h=this.ensure();if(!h)return;const o=h.currentTime+d,u=h.createOscillator(),p=h.createGain();u.type=i,u.frequency.setValueAtTime(e,o),u.frequency.exponentialRampToValueAtTime(Math.max(40,t),o+s),p.gain.setValueAtTime(1e-4,o),p.gain.linearRampToValueAtTime(a,o+.012),p.gain.exponentialRampToValueAtTime(1e-4,o+s),u.connect(p),p.connect(h.destination),u.start(o),u.stop(o+s+.02)}noise(e,t=.04,s=2200){const i=this.ensure();if(!i)return;const a=Math.floor(i.sampleRate*e),d=i.createBuffer(1,a,i.sampleRate),h=d.getChannelData(0);for(let g=0;g<a;g++)h[g]=(Math.random()*2-1)*(1-g/a);const o=i.createBufferSource();o.buffer=d;const u=i.createBiquadFilter();u.type="bandpass",u.frequency.value=s;const p=i.createGain();p.gain.setValueAtTime(t,i.currentTime),p.gain.exponentialRampToValueAtTime(1e-4,i.currentTime+e),o.connect(u),u.connect(p),p.connect(i.destination),o.start()}tick(e=0){const t=[440,493.88,523.25,587.33,659.25,698.46,783.99,880],s=t[e%t.length];this.tone(s,s*1.12,.085,"triangle",.08)}bell(){this.tone(1046.5,1046.5,.36,"sine",.07,0),this.tone(1318.5,1318.5,.45,"sine",.06,.11)}shutter(){this.noise(.32,.06,850),this.tone(240,420,.25,"triangle",.05)}sizzle(){this.noise(.28,.055,3600),this.tone(280,190,.08,"sine",.04)}flip(){this.tone(360,620,.1,"triangle",.08),this.noise(.14,.035,3200)}plop(){this.tone(310,480,.09,"sine",.09)}squirt(){this.tone(420,740,.14,"sine",.06),this.noise(.12,.025,1600)}poke(){this.tone(660,1180,.11,"triangle",.09)}pour(){this.tone(520,840,.12,"sine",.05),this.noise(.18,.03,2400)}cash(){this.tone(987.77,987.77,.12,"triangle",.08,0),this.tone(1318.5,1318.5,.34,"sine",.09,.09),this.tone(1975.5,1975.5,.24,"sine",.04,.12)}scan(){this.tone(1480,1480,.09,"square",.045)}alert(){this.tone(320,220,.16,"sawtooth",.06,0),this.tone(250,170,.22,"sawtooth",.06,.16)}catchWin(){this.tone(587.33,587.33,.1,"triangle",.08,0),this.tone(783.99,783.99,.1,"triangle",.08,.09),this.tone(1174.66,1174.66,.24,"triangle",.09,.18)}pig(){this.tone(360,540,.08,"triangle",.07,0),this.tone(420,620,.1,"triangle",.07,.09)}unlock(){[523.25,659.25,783.99,1046.5].forEach((e,t)=>this.tone(e,e*1.02,.22,"triangle",.08,t*.08))}receipt(){for(let e=0;e<4;e++)this.tone(260+e*25,220,.04,"square",.02,e*.06)}}const n=new Q,S="stupiaks.cozy.v1",E="stupiaks.cozy.v1.bak";function C(){return{bunBottom:!1,lettuce:!1,patties:0,perfectPatties:0,pineapple:!1,cheese:!1,sauce:!1,bunTop:!1,flag:!1}}function f(l){return Math.round(l*2)/2}function c(l){return`RM ${l.toFixed(2)}`}class D{s;phase="morning_shutter";customersTarget=5;customersDone=0;currentOrder=null;customerMood="happy";customerQuote="";grill=[];build=C();sideReady=!1;sideFrying=!1;sideFryProgress=0;drinkReady=!1;drinkFill=0;changeGiven=0;pigBuffOrders=0;pigHappyTimer=0;dayRevenue=0;dayTips=0;dayRestockSpent=0;dayBurgersSold=0;dayScamCaught=0;dayScamMissed=0;dayScamLost=0;lastSummary=null;orderSeq=1;lastCharIdx=-1;listeners=[];constructor(){this.s=this.loadSave(),n.enabled=this.s.sound,this.initGrillSlots(),this.customersTarget=this.calcDayCustomers();try{navigator.storage?.persist?.()}catch{}}onChange(e){this.listeners.push(e)}notify(){for(const e of this.listeners)e()}loadSave(){const e=t=>{if(!t)return null;try{const s=JSON.parse(t);return!s||s.version!==1||typeof s.money!="number"||typeof s.day!="number"?null:{...b(),...s,stock:{...b().stock,...s.stock||{}},crates:{...b().crates,...s.crates||{}},licenses:Array.isArray(s.licenses)?s.licenses:[],upgrades:Array.isArray(s.upgrades)?s.upgrades:[]}}catch{return null}};try{const t=e(localStorage.getItem(S));if(t)return t;const s=e(localStorage.getItem(E));if(s)return s}catch{}return b()}save(){try{const e=JSON.stringify(this.s);localStorage.setItem(S,e),localStorage.setItem(E,e)}catch{}}resetSave(){try{localStorage.removeItem(S),localStorage.removeItem(E)}catch{}this.s=b(),this.phase="morning_shutter",this.currentOrder=null,this.customersDone=0,this.customersTarget=this.calcDayCustomers(),this.initGrillSlots(),this.resetWorkbench(),this.save(),this.notify()}hasLicense(e){return e?this.s.licenses.includes(e):!0}hasUpgrade(e){return this.s.upgrades.includes(e)}calcDayCustomers(){return Math.min(8,4+this.s.day)+(this.hasUpgrade("upg_xmas_banner")?2:0)}initGrillSlots(){const e=this.hasUpgrade("upg_grill4")?4:2,t=this.grill;this.grill=Array.from({length:e},(s,i)=>t[i]??{id:i,state:"empty",progress:0,flipped:!1,perfect:!1})}openShutter(){if(this.phase==="morning_shutter"){if(n.shutter(),this.hasUpgrade("upg_helper"))for(const e of Object.keys(this.s.crates)){const t=v[e].maxStock-this.s.stock[e],s=Math.min(t,this.s.crates[e]);s>0&&(this.s.stock[e]+=s,this.s.crates[e]-=s)}this.phase="prep",this.save(),this.notify()}}startServingDay(){this.phase==="prep"&&(n.bell(),this.phase="open",this.customersDone=0,this.customersTarget=this.calcDayCustomers(),this.dayRevenue=0,this.dayTips=0,this.dayBurgersSold=0,this.dayScamCaught=0,this.dayScamMissed=0,this.dayScamLost=0,this.spawnNextCustomer(),this.save(),this.notify())}buyCrate(e){const t=v[e];return this.s.money<t.packCost?(n.alert(),!1):(this.s.money=f(this.s.money-t.packCost),this.dayRestockSpent=f(this.dayRestockSpent+t.packCost),this.s.crates[e]=(this.s.crates[e]||0)+t.packSize,n.cash(),this.save(),this.notify(),!0)}restockOne(e,t=0){const s=v[e];return(this.s.crates[e]||0)<=0||(this.s.stock[e]||0)>=s.maxStock?!1:(this.s.crates[e]--,this.s.stock[e]++,n.tick(t),this.save(),this.notify(),!0)}totalCratesPending(){return Object.values(this.s.crates).reduce((e,t)=>e+t,0)}petPig(){n.pig(),this.s.pigPets++,this.pigHappyTimer=2.4,this.pigBuffOrders=Math.min(3,this.pigBuffOrders+1),this.save(),this.notify()}unlockedBurgers(){const e=["classic"];return this.hasLicense("lic_signature")&&e.push("signature"),this.hasLicense("lic_double")&&e.push("double"),this.hasLicense("lic_sesame")&&e.push("sesame"),e}generatePayment(e){const t=Math.random(),i=this.s.day===1&&this.customersDone===0||t<.42?"cash":t<.76?"qr":"trf";if(i==="cash"){const M=[20,25,30,40,50,60,70,100].find(A=>A>=e)??Math.ceil(e/10)*10;return{method:"cash",total:e,cashTendered:M,scam:"none",shownAmount:M,shownRecipient:"STUPIAK'S PORK BURGER",shownStatus:"CASH",shownTime:this.timeString(),refCode:"",checked:!0,caught:!1}}const d=(this.s.totalServed>=1||this.customersDone>=1)&&Math.random()<.32,h=["pending","short_amount","wrong_recipient","old_screenshot"],o=d?h[Math.floor(Math.random()*h.length)]:"none";let u=e,p="STUPIAK'S PORK BURGER",g="SUCCESSFUL",w=this.timeString();o==="pending"?g="PENDING / PROCESSING":o==="short_amount"?u=e>=20?f(e/10):f(Math.max(2,e-10)):o==="wrong_recipient"?p=Math.random()<.5?"STUPID BURGER SDN BHD":"AH BENG KOPITIAM":o==="old_screenshot"&&(w="Yesterday · 14:12");const I=`DN${Math.floor(1e5+Math.random()*899999)}`;return{method:i,total:e,scam:o,shownAmount:u,shownRecipient:p,shownStatus:g,shownTime:w,refCode:I,checked:!1,caught:!1}}timeString(){const e=this.customersTarget>0?this.customersDone/this.customersTarget:0,t=Math.floor(660+e*9*60),s=Math.floor(t/60),i=t%60,a=s>=12?"PM":"AM";return`${s>12?s-12:s}:${String(i).padStart(2,"0")} ${a}`}spawnNextCustomer(){if(this.customersDone>=this.customersTarget){this.finishDay();return}let e=Math.floor(Math.random()*x.length);e===this.lastCharIdx&&(e=(e+1)%x.length),this.lastCharIdx=e;const t=x[e],s=this.unlockedBurgers(),i=s.length>1&&Math.random()<.65?s[s.length-1]:s[Math.floor(Math.random()*s.length)],a=k[i];let d;this.hasLicense("lic_fries")&&Math.random()<.52&&(d="mentaikoFries");let h;this.hasLicense("lic_drinks")&&Math.random()<.6&&(h=Math.random()<.5?"thaiGreenTea":"thaiMilkTea");let o=a.price;d&&(o+=m[d].price),h&&(o+=m[h].price),o=f(o);const u=Math.floor(Math.random()*t.greetingsZh.length);this.currentOrder={id:this.orderSeq++,charIndex:t.charIndex,nameZh:t.nameZh,nameEn:t.nameEn,greetingZh:t.greetingsZh[u],greetingEn:t.greetingsEn[u],burger:i,side:d,drink:h,total:o,payment:this.generatePayment(o),stage:"making",qualityScore:100,tip:0},this.customerMood="happy",this.customerQuote=this.s.lang==="zh"?this.currentOrder.greetingZh:this.currentOrder.greetingEn,this.resetWorkbench(),this.changeGiven=0,n.bell(),this.notify()}resetWorkbench(){this.build=C(),this.sideReady=!1,this.sideFrying=!1,this.sideFryProgress=0,this.drinkReady=!1,this.drinkFill=0}placeRawPattyOnGrill(){if(this.s.stock.patty<=0)return n.alert(),!1;const e=this.grill.find(t=>t.state==="empty");return e?(this.s.stock.patty--,e.state="cooking",e.progress=0,e.flipped=!1,e.perfect=!1,n.sizzle(),this.save(),this.notify(),!0):!1}interactGrillSlot(e){const t=this.grill[e];return t?t.state==="empty"?(this.placeRawPattyOnGrill(),"none"):t.state==="burnt"?(t.state="empty",t.progress=0,n.plop(),this.notify(),"trashed"):t.state==="cooking"&&!t.flipped&&t.progress>=.35?(t.flipped=!0,t.perfect=t.progress>=.42&&t.progress<=.68,n.flip(),this.notify(),"flipped"):t.state==="ready"?!this.build.bunBottom||this.build.bunTop||this.build.patties>=2?(n.alert(),"none"):(this.build.patties++,t.perfect&&this.build.perfectPatties++,t.state="empty",t.progress=0,t.flipped=!1,t.perfect=!1,n.plop(),this.notify(),"plated"):"none":"none"}addBuildLayer(e){if(e==="bunBottom"){if(this.build.bunBottom||this.s.stock.bun<=0)return this.s.stock.bun<=0&&n.alert(),!1;this.s.stock.bun--,this.build.bunBottom=!0,n.plop()}else if(e==="lettuce"){if(!this.build.bunBottom||this.build.bunTop||this.build.lettuce||this.s.stock.lettuce<=0)return!1;this.s.stock.lettuce--,this.build.lettuce=!0,n.plop()}else if(e==="pineapple"){if(!this.build.bunBottom||this.build.bunTop||this.build.pineapple||this.s.stock.pineapple<=0)return!1;this.s.stock.pineapple--,this.build.pineapple=!0,n.plop()}else if(e==="cheese"){if(!this.build.bunBottom||this.build.bunTop||this.build.cheese||this.s.stock.cheese<=0)return!1;this.s.stock.cheese--,this.build.cheese=!0,n.plop()}else if(e==="sauce"){if(!this.build.bunBottom||this.build.bunTop||this.build.sauce||this.s.stock.sauce<=0)return!1;this.s.stock.sauce--,this.build.sauce=!0,n.squirt()}else if(e==="bunTop"){if(!this.build.bunBottom||this.build.patties<1||this.build.bunTop)return!1;this.build.bunTop=!0,n.plop()}else if(e==="flag"){if(!this.build.bunTop||this.build.flag)return!1;this.build.flag=!0,n.poke()}return this.save(),this.notify(),!0}clearBuild(){this.build=C(),n.plop(),this.notify()}startFryer(){return this.sideFrying||this.sideReady||this.s.stock.friesRaw<=0?(this.s.stock.friesRaw<=0&&n.alert(),!1):(this.s.stock.friesRaw--,this.sideFrying=!0,this.sideFryProgress=0,n.sizzle(),this.save(),this.notify(),!0)}pourDrinkStep(){if(this.drinkReady)return!1;if(this.drinkFill===0){if(this.s.stock.teaBase<=0)return n.alert(),!1;this.s.stock.teaBase--}return this.drinkFill=Math.min(100,this.drinkFill+25),n.pour(),this.drinkFill>=100&&(this.drinkReady=!0,n.poke()),this.save(),this.notify(),!0}canServeCurrentOrder(){const e=this.currentOrder;if(!e||e.stage!=="making")return{ok:!1,missingZh:"",missingEn:""};const t=k[e.burger];return this.build.bunBottom?this.build.patties<t.pattyCount?{ok:!1,missingZh:`还需要 ${t.pattyCount-this.build.patties} 块煎好的猪排`,missingEn:`Need ${t.pattyCount-this.build.patties} seared pork patty`}:t.hasPineapple&&!this.build.pineapple?{ok:!1,missingZh:"招牌猪堡别忘了放菠萝片！",missingEn:"Add golden pineapple ring!"}:this.build.bunTop?e.side&&!this.sideReady?{ok:!1,missingZh:"明太子脆薯还没炸好",missingEn:"Fry Mentaiko Fries first"}:e.drink&&!this.drinkReady?{ok:!1,missingZh:"冰泰奶/泰绿还没接满",missingEn:"Pour iced tea first"}:{ok:!0,missingZh:"",missingEn:""}:{ok:!1,missingZh:"盖上面包顶",missingEn:"Add top bun"}:{ok:!1,missingZh:"先放底面包",missingEn:"Add bottom bun"}}serveTray(){if(!this.canServeCurrentOrder().ok||!this.currentOrder)return n.alert(),!1;const t=this.currentOrder,s=k[t.burger];let i=70;this.build.lettuce&&(i+=6),this.build.cheese&&(i+=7),this.build.sauce&&(i+=7),this.build.flag&&(i+=5),this.build.perfectPatties>=s.pattyCount&&(i+=5),t.qualityScore=Math.min(100,i);let a=t.qualityScore>=92?3:t.qualityScore>=80?1.5:.5;return this.hasUpgrade("upg_xmas_lights")&&(a*=1.25),this.pigBuffOrders>0&&(a+=2,this.pigBuffOrders--),t.tip=f(a),t.stage="checkout",this.customerMood=t.qualityScore>=90?"delighted":"happy",this.customerQuote=this.s.lang==="zh"?t.qualityScore>=90?"哇好香！这卖相太诱人了，我来买单～":"谢谢老板，来结账吧！":t.qualityScore>=90?"Smells amazing! Ready to pay~":"Thanks boss, let's check out!",n.poke(),this.notify(),!0}addChange(e){this.changeGiven=f(this.changeGiven+e),n.tick(Math.floor(this.changeGiven)),this.notify()}clearChange(){this.changeGiven=0,n.plop(),this.notify()}confirmCashCheckout(){const e=this.currentOrder;if(!e||e.stage!=="checkout"||e.payment.method!=="cash")return{ok:!1,msgZh:"",msgEn:""};const t=f((e.payment.cashTendered??e.total)-e.total);return Math.abs(this.changeGiven-t)>.01?(n.alert(),{ok:!1,msgZh:`找零不对哦！应找 ${c(t)}，当前托盘 ${c(this.changeGiven)}`,msgEn:`Wrong change! Due ${c(t)}, tray has ${c(this.changeGiven)}`}):(this.completeOrderPaid(e,0),{ok:!0,msgZh:`收款 ${c(e.total)} + 小费 ${c(e.tip)}！`,msgEn:`Paid ${c(e.total)} + tip ${c(e.tip)}!`})}inspectQrReceipt(){const e=this.currentOrder;!e||e.stage!=="checkout"||(e.payment.checked=!0,n.scan(),e.payment.scam!=="none"&&n.alert(),this.notify())}catchScamAndCollect(){const e=this.currentOrder;return!e||e.stage!=="checkout"||!e.payment.checked||e.payment.scam==="none"?{ok:!1,msgZh:"",msgEn:""}:(e.payment.caught=!0,e.payment.scam="none",e.payment.shownAmount=e.total,e.payment.shownRecipient="STUPIAK'S PORK BURGER",e.payment.shownStatus="SUCCESSFUL (RE-PAID)",e.payment.shownTime=this.timeString(),this.customerMood="caught",this.customerQuote=this.s.lang==="zh"?"😅 哎呀不好意思转错/没按确认！现在马上补转全额！":"😅 Oops, my bad! Transferring the full amount right now!",this.dayScamCaught++,this.s.totalScamsCaught++,n.catchWin(),this.completeOrderPaid(e,3),{ok:!0,msgZh:`火眼金睛抓到逃单！全额追回 ${c(e.total)} + 精明奖励 RM 3.00`,msgEn:`Caught fake transfer! Recovered ${c(e.total)} + RM 3.00 bonus!`})}confirmQrOrTrf(){const e=this.currentOrder;if(!e||e.stage!=="checkout")return{scammed:!1,msgZh:"",msgEn:""};if(e.payment.scam!=="none"){this.dayScamMissed++,this.dayScamLost=f(this.dayScamLost+e.total),this.dayBurgersSold++,this.customersDone++,this.s.totalServed++,n.alert(),e.stage="done";const s=c(e.total);return this.save(),this.notify(),{scammed:!0,msgZh:`😱 糟了！刚才没核对到账记录，那张转账有问题，亏了 ${s}！`,msgEn:`😱 Uh-oh! That transfer never arrived — lost ${s}! Always check receipts!`}}const t=e.payment.checked?1:0;return this.completeOrderPaid(e,t),{scammed:!1,msgZh:t>0?`核对无误已到账！收款 ${c(e.total)} + 小费 ${c(e.tip+t)}`:`快速收款 ${c(e.total)} + 小费 ${c(e.tip)}`,msgEn:t>0?`Verified & received ${c(e.total)} + tip ${c(e.tip+t)}!`:`Confirmed ${c(e.total)} + tip ${c(e.tip)}!`}}completeOrderPaid(e,t){const s=f(e.tip+t);this.s.money=f(this.s.money+e.total+s),this.s.reputation+=e.qualityScore>=90?2:1,this.s.totalServed++,this.dayRevenue=f(this.dayRevenue+e.total),this.dayTips=f(this.dayTips+s),this.dayBurgersSold++,this.customersDone++,e.stage="done",n.cash(),this.save(),this.notify()}advanceAfterOrder(){this.phase==="open"&&this.spawnNextCustomer()}finishDay(){this.currentOrder=null,this.phase="evening_summary";const e=f(this.dayRevenue+this.dayTips-this.dayRestockSpent),t=[...F].sort(()=>Math.random()-.5).slice(0,2);this.dayScamMissed>0&&(t[1]={author:"收银小贴士",textZh:`今天有 ${this.dayScamMissed} 单 QR/转账未核对导致漏账（-${c(this.dayScamLost)}），明天记得点「核对账单」哦！`,textEn:`Missed ${this.dayScamMissed} fake transfer(s) (-${c(this.dayScamLost)}). Remember to check POS tomorrow!`,stars:4}),this.lastSummary={day:this.s.day,customersServed:this.customersDone,burgersSold:this.dayBurgersSold,revenue:this.dayRevenue,tips:this.dayTips,restockSpent:this.dayRestockSpent,scamCaught:this.dayScamCaught,scamMissed:this.dayScamMissed,scamLostAmount:this.dayScamLost,netProfit:e,reviews:t},n.receipt(),this.save(),this.notify()}startNextDay(){this.s.day++,this.dayRestockSpent=0,this.customersDone=0,this.customersTarget=this.calcDayCustomers(),this.phase="morning_shutter",this.lastSummary=null,this.resetWorkbench();for(const e of this.grill)e.state="empty",e.progress=0,e.flipped=!1,e.perfect=!1;this.save(),this.notify()}buyLicense(e){const t=$.find(s=>s.id===e);return!t||this.hasLicense(e)||this.s.money<t.cost?(n.alert(),!1):(this.s.money=f(this.s.money-t.cost),this.s.licenses.push(e),e==="lic_signature"&&(this.s.stock.pineapple+=4),e==="lic_drinks"&&(this.s.stock.teaBase+=6),e==="lic_fries"&&(this.s.stock.friesRaw+=6),n.unlock(),this.save(),this.notify(),!0)}buyUpgrade(e){const t=T.find(s=>s.id===e);return!t||this.hasUpgrade(e)||this.s.money<t.cost?(n.alert(),!1):(this.s.money=f(this.s.money-t.cost),this.s.upgrades.push(e),e==="upg_grill4"&&this.initGrillSlots(),n.unlock(),this.save(),this.notify(),!0)}step(e){let t=!1;this.pigHappyTimer>0&&(this.pigHappyTimer=Math.max(0,this.pigHappyTimer-e),this.pigHappyTimer===0&&(t=!0));const s=this.hasUpgrade("upg_helper")?.25:.2;for(const i of this.grill)(i.state==="cooking"||i.state==="ready")&&(i.progress+=e*s,i.state==="cooking"&&i.progress>=1?(i.state="ready",i.flipped||(i.perfect=!1),n.poke(),t=!0):i.state==="ready"&&i.progress>=1.75&&(i.state="burnt",n.alert(),t=!0));this.sideFrying&&(this.sideFryProgress+=e*.42,this.sideFryProgress>=1&&(this.sideFrying=!1,this.sideFryProgress=1,this.sideReady=!0,n.poke(),t=!0)),t&&this.notify()}}const r="#432d22";function R(l=!1){return`
  <svg viewBox="0 0 140 140" class="art-svg pig-svg" aria-label="Stupiak's Pig Mascot">
    <ellipse cx="70" cy="126" rx="44" ry="9" fill="rgba(67,45,34,0.18)"/>
    <!-- Bottom burger bun cushion -->
    <path d="M26 106 Q26 122 70 122 Q114 122 114 106 Q114 96 70 96 Q26 96 26 106 Z" fill="#f2b863" stroke="${r}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M35 104 Q70 109 105 104" stroke="#df993e" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <!-- Lettuce peeking -->
    <path d="M24 98 Q36 90 48 98 Q60 90 70 98 Q82 90 94 98 Q106 90 116 98" fill="#77c966" stroke="${r}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Plump Stupiak pink piggy body -->
    <path d="M30 88 C28 56 46 44 70 44 C94 44 112 56 110 88 C110 103 92 106 70 106 C48 106 30 103 30 88 Z" fill="#fbc6cb" stroke="${r}" stroke-width="3.4" stroke-linejoin="round"/>
    <!-- Cute floppy pig ears -->
    <path d="M35 58 C24 46 28 38 43 46 Z" fill="#f7adb5" stroke="${r}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M105 58 C116 46 112 38 97 46 Z" fill="#f7adb5" stroke="${r}" stroke-width="3" stroke-linejoin="round"/>
    <!-- Little trotter paws resting on bun -->
    <ellipse cx="48" cy="100" rx="8" ry="5.5" fill="#f7adb5" stroke="${r}" stroke-width="2.8"/>
    <ellipse cx="92" cy="100" rx="8" ry="5.5" fill="#f7adb5" stroke="${r}" stroke-width="2.8"/>
    <!-- Rosy cheeks -->
    <ellipse cx="43" cy="83" rx="8" ry="5" fill="#f58f9b" opacity="0.55"/>
    <ellipse cx="97" cy="83" rx="8" ry="5" fill="#f58f9b" opacity="0.55"/>
    <!-- Snout -->
    <ellipse cx="70" cy="81" rx="15" ry="10.5" fill="#f7a3ad" stroke="${r}" stroke-width="2.8"/>
    <ellipse cx="64.5" cy="81" rx="2.6" ry="3.8" fill="${r}"/>
    <ellipse cx="75.5" cy="81" rx="2.6" ry="3.8" fill="${r}"/>
    <!-- Eyes -->
    ${l?`<path d="M47 71 Q53 64 59 71" fill="none" stroke="${r}" stroke-width="3.2" stroke-linecap="round"/>
           <path d="M81 71 Q87 64 93 71" fill="none" stroke="${r}" stroke-width="3.2" stroke-linecap="round"/>`:`<circle cx="53" cy="70" r="3.6" fill="${r}"/>
           <circle cx="87" cy="70" r="3.6" fill="${r}"/>
           <circle cx="51.8" cy="68.8" r="1.2" fill="#fff"/>
           <circle cx="85.8" cy="68.8" r="1.2" fill="#fff"/>`}
    <!-- Little curly tail peeking right -->
    <path d="M110 82 Q121 76 118 85 Q115 91 124 89" fill="none" stroke="${r}" stroke-width="2.6" stroke-linecap="round"/>
    <!-- Cozy Christmas Santa Hat! -->
    <path d="M44 48 C50 18 82 14 102 34 C94 38 92 44 96 48 Z" fill="#cf3544" stroke="${r}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M40 49 Q70 42 100 49 Q102 57 70 55 Q38 57 40 49 Z" fill="#fffaf0" stroke="${r}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="105" cy="36" r="8.5" fill="#fffaf0" stroke="${r}" stroke-width="3"/>
  </svg>`}const L=[{skin:"#fde0c8",hair:"#3d2d26",shirt:"#6b8e78",accent:"#f6ebd4",hairType:"short",glasses:!0},{skin:"#ffe4cf",hair:"#4f3428",shirt:"#c93f4c",accent:"#fff6e5",hairType:"bob",santaBeanie:!0},{skin:"#f6d2b4",hair:"#6b6664",shirt:"#e8b343",accent:"#fff5dd",hairType:"uncle"},{skin:"#fcdcc2",hair:"#2f2726",shirt:"#9e3b49",accent:"#f3c75f",hairType:"spiky",scarf:!0},{skin:"#ffe5d1",hair:"#4a332a",shirt:"#6fb3a0",accent:"#fff7e8",hairType:"ponytail"},{skin:"#f4cfb0",hair:"#2e2522",shirt:"#486588",accent:"#f7e7c8",hairType:"fade"},{skin:"#fae0c8",hair:"#5a4338",shirt:"#e07a68",accent:"#fff5e2",hairType:"wavy",glasses:!0},{skin:"#ffe3cc",hair:"#8a5a36",shirt:"#d99b38",accent:"#fff6e6",hairType:"tousled",scarf:!0}];function N(l,e="happy"){const t=L[l%L.length];let s="",i="";t.hairType==="bob"?(s=`<path d="M36 52 C32 82 36 96 48 96 L92 96 C104 96 108 82 104 52 Z" fill="${t.hair}" stroke="${r}" stroke-width="3.2"/>`,i=`<path d="M38 56 C44 30 96 30 102 56 C92 48 80 46 70 50 C58 46 46 48 38 56 Z" fill="${t.hair}" stroke="${r}" stroke-width="3"/>`):t.hairType==="ponytail"?(s=`<path d="M98 46 C118 46 122 72 110 86 C102 78 102 64 96 58 Z" fill="${t.hair}" stroke="${r}" stroke-width="3"/>`,i=`<path d="M38 56 C42 28 98 28 102 56 C88 46 52 46 38 56 Z" fill="${t.hair}" stroke="${r}" stroke-width="3"/>`):t.hairType==="wavy"?(s=`<path d="M34 54 C28 76 34 92 46 92 L94 92 C106 92 112 76 106 54 Z" fill="${t.hair}" stroke="${r}" stroke-width="3.2"/>`,i=`<path d="M36 56 C40 30 100 30 104 56 C90 42 54 44 36 56 Z" fill="${t.hair}" stroke="${r}" stroke-width="3"/>`):t.hairType==="spiky"?i=`<path d="M38 56 C38 36 52 24 62 32 L70 22 L78 32 C90 26 102 38 102 56 C90 44 50 44 38 56 Z" fill="${t.hair}" stroke="${r}" stroke-width="3" stroke-linejoin="round"/>`:t.hairType==="uncle"?i=`<path d="M38 56 C42 34 98 34 102 56 C94 46 84 44 70 44 C56 44 46 46 38 56 Z" fill="${t.hair}" stroke="${r}" stroke-width="3"/>`:t.hairType==="tousled"?i=`<path d="M36 58 C38 30 98 28 104 58 C94 46 82 52 72 44 C60 52 46 46 36 58 Z" fill="${t.hair}" stroke="${r}" stroke-width="3"/>`:i=`<path d="M38 56 C42 30 98 30 102 56 C88 45 52 45 38 56 Z" fill="${t.hair}" stroke="${r}" stroke-width="3"/>`;const a=e==="delighted"?`<path d="M51 67 Q56 61 61 67" fill="none" stroke="${r}" stroke-width="3" stroke-linecap="round"/>
         <path d="M79 67 Q84 61 89 67" fill="none" stroke="${r}" stroke-width="3" stroke-linecap="round"/>`:e==="caught"?`<circle cx="56" cy="67" r="2.8" fill="${r}"/>
           <circle cx="84" cy="67" r="2.8" fill="${r}"/>
           <path d="M50 58 L61 61" stroke="${r}" stroke-width="2.5" stroke-linecap="round"/>
           <path d="M90 58 L79 61" stroke="${r}" stroke-width="2.5" stroke-linecap="round"/>`:`<circle cx="56" cy="67" r="3.4" fill="${r}"/>
           <circle cx="84" cy="67" r="3.4" fill="${r}"/>
           <circle cx="54.8" cy="65.7" r="1.2" fill="#fff"/>
           <circle cx="82.8" cy="65.7" r="1.2" fill="#fff"/>`,d=e==="delighted"?`<path d="M62 79 Q70 88 78 79 Z" fill="#e56b6f" stroke="${r}" stroke-width="2.5" stroke-linejoin="round"/>`:e==="caught"?`<path d="M63 82 Q66 78 70 82 Q74 86 77 82" fill="none" stroke="${r}" stroke-width="2.6" stroke-linecap="round"/>`:e==="waiting"?`<path d="M65 81 Q70 83 75 81" fill="none" stroke="${r}" stroke-width="2.6" stroke-linecap="round"/>`:`<path d="M63 79 Q70 85 77 79" fill="none" stroke="${r}" stroke-width="2.6" stroke-linecap="round"/>`,h=t.glasses?`<circle cx="56" cy="67" r="9.5" fill="rgba(255,255,255,0.22)" stroke="${r}" stroke-width="2.4"/>
       <circle cx="84" cy="67" r="9.5" fill="rgba(255,255,255,0.22)" stroke="${r}" stroke-width="2.4"/>
       <line x1="65.5" y1="67" x2="74.5" y2="67" stroke="${r}" stroke-width="2.4"/>`:"",o=t.scarf?`<path d="M46 96 Q70 106 94 96 L96 108 Q70 117 44 108 Z" fill="#cf3e4c" stroke="${r}" stroke-width="2.8"/>
       <path d="M78 104 L88 124 L76 126 L70 107 Z" fill="#b83240" stroke="${r}" stroke-width="2.6"/>`:"",u=t.santaBeanie?`<path d="M42 42 C50 18 88 18 98 42 Z" fill="#cf3544" stroke="${r}" stroke-width="3"/>
       <rect x="39" y="38" width="62" height="10" rx="5" fill="#fffaf0" stroke="${r}" stroke-width="2.8"/>
       <circle cx="70" cy="18" r="7" fill="#fffaf0" stroke="${r}" stroke-width="2.8"/>`:"",p=e==="caught"?`<path d="M105 48 C110 56 110 62 105 62 C100 62 100 56 105 48 Z" fill="#8ad8ff" stroke="${r}" stroke-width="2.2"/>`:"";return`
  <svg viewBox="0 0 140 150" class="art-svg customer-svg">
    ${s}
    <!-- Cozy torso / sweater -->
    <path d="M28 148 C30 112 45 98 70 98 C95 98 110 112 112 148 Z" fill="${t.shirt}" stroke="${r}" stroke-width="3.4" stroke-linejoin="round"/>
    <path d="M56 99 L70 112 L84 99" fill="${t.accent}" stroke="${r}" stroke-width="2.8" stroke-linejoin="round"/>
    ${o}
    <!-- Neck & ears -->
    <rect x="62" y="88" width="16" height="14" rx="5" fill="${t.skin}" stroke="${r}" stroke-width="2.8"/>
    <circle cx="38" cy="69" r="7" fill="${t.skin}" stroke="${r}" stroke-width="2.8"/>
    <circle cx="102" cy="69" r="7" fill="${t.skin}" stroke="${r}" stroke-width="2.8"/>
    <!-- Head -->
    <ellipse cx="70" cy="66" rx="31" ry="29" fill="${t.skin}" stroke="${r}" stroke-width="3.4"/>
    <!-- Blush -->
    <ellipse cx="47" cy="74" rx="6.5" ry="3.8" fill="#f28d8d" opacity="${e==="caught"?.75:.45}"/>
    <ellipse cx="93" cy="74" rx="6.5" ry="3.8" fill="#f28d8d" opacity="${e==="caught"?.75:.45}"/>
    ${a}
    ${h}
    ${d}
    ${i}
    ${u}
    ${p}
  </svg>`}function _(l){const e=[];let t=132;e.push(`<ellipse cx="100" cy="146" rx="74" ry="14" fill="#d9a66c" stroke="${r}" stroke-width="3.2"/>`,'<ellipse cx="100" cy="144" rx="64" ry="9" fill="#e7bc86"/>'),l.bunBottom&&(e.push(`<path d="M46 ${t} Q46 ${t+18} 100 ${t+18} Q154 ${t+18} 154 ${t} Q154 ${t-7} 100 ${t-7} Q46 ${t-7} 46 ${t} Z" fill="#f2b862" stroke="${r}" stroke-width="3.2"/>`),t-=10),l.lettuce&&(e.push(`<path d="M38 ${t+4} Q52 ${t-8} 66 ${t+4} Q80 ${t-8} 96 ${t+3} Q112 ${t-9} 128 ${t+4} Q144 ${t-7} 162 ${t+4} Q152 ${t+14} 100 ${t+14} Q48 ${t+14} 38 ${t+4} Z" fill="#77c962" stroke="${r}" stroke-width="3" stroke-linejoin="round"/>`),t-=10);for(let s=0;s<l.patties;s++)e.push(`<rect x="42" y="${t-12}" width="116" height="22" rx="11" fill="#8f472d" stroke="${r}" stroke-width="3.2"/>`,`<path d="M58 ${t-5} L70 ${t+3} M84 ${t-6} L96 ${t+3} M112 ${t-6} L124 ${t+3}" stroke="#5b2a19" stroke-width="3" stroke-linecap="round"/>`),t-=17;return l.pineapple&&(e.push(`<rect x="48" y="${t-7}" width="104" height="13" rx="6" fill="#ffe161" stroke="${r}" stroke-width="2.8"/>`,`<path d="M62 ${t-1} L68 ${t-1} M82 ${t-1} L88 ${t-1} M104 ${t-1} L110 ${t-1} M126 ${t-1} L132 ${t-1}" stroke="#e3a826" stroke-width="2.4" stroke-linecap="round"/>`),t-=11),l.cheese&&(e.push(`<path d="M40 ${t-2} L160 ${t-2} L148 ${t+14} L120 ${t+6} L100 ${t+17} L76 ${t+7} L52 ${t+14} Z" fill="#ffc22e" stroke="${r}" stroke-width="2.8" stroke-linejoin="round"/>`),t-=8),l.sauce&&(e.push(`<path d="M54 ${t+2} Q68 ${t-10} 82 ${t+2} Q96 ${t-10} 110 ${t+2} Q124 ${t-10} 144 ${t+2}" fill="none" stroke="#ffdf6e" stroke-width="7" stroke-linecap="round"/>`,`<path d="M54 ${t+2} Q68 ${t-10} 82 ${t+2} Q96 ${t-10} 110 ${t+2} Q124 ${t-10} 144 ${t+2}" fill="none" stroke="#e89a25" stroke-width="3" stroke-linecap="round"/>`),t-=7),l.bunTop&&(e.push(`<path d="M44 ${t+6} C44 ${t-34} 156 ${t-34} 156 ${t+6} Q100 ${t+13} 44 ${t+6} Z" fill="#f5be62" stroke="${r}" stroke-width="3.2"/>`,`<ellipse cx="76" cy="${t-14}" rx="4.5" ry="2.2" transform="rotate(-14 76 ${t-14})" fill="#fff4d4"/>`,`<ellipse cx="102" cy="${t-18}" rx="4.5" ry="2.2" fill="#fff4d4"/>`,`<ellipse cx="126" cy="${t-13}" rx="4.5" ry="2.2" transform="rotate(14 126 ${t-13})" fill="#fff4d4"/>`,`<ellipse cx="90" cy="${t-7}" rx="4" ry="2" fill="#fff4d4"/>`,`<ellipse cx="115" cy="${t-6}" rx="4" ry="2" fill="#fff4d4"/>`),t-=28),l.flag&&e.push(`<line x1="100" y1="${t+8}" x2="100" y2="${t-26}" stroke="#d9b27c" stroke-width="3.5" stroke-linecap="round"/>`,`<circle cx="100" cy="${t-34}" r="15" fill="#f9c32c" stroke="${r}" stroke-width="2.8"/>`,`<circle cx="100" cy="${t-33}" r="9.5" fill="#fbc6cb" stroke="${r}" stroke-width="2"/>`,`<ellipse cx="100" cy="${t-31}" rx="4.5" ry="3" fill="#f598a4" stroke="${r}" stroke-width="1.4"/>`,`<circle cx="96.5" cy="${t-35.5}" r="1.2" fill="${r}"/>`,`<circle cx="103.5" cy="${t-35.5}" r="1.2" fill="${r}"/>`),`<svg viewBox="0 -20 200 186" class="art-svg burger-build-svg">${e.join("")}</svg>`}function Z(l,e=100){const t=l==="thaiGreenTea"?"#7fc468":"#e9923d",s=l==="thaiGreenTea"?"#a6dc8d":"#f6b76c",i=Math.max(0,Math.min(100,e))*.56,a=96-i;return`
  <svg viewBox="0 0 90 120" class="art-svg drink-svg">
    <path d="M50 8 L58 34" stroke="#cf3544" stroke-width="5" stroke-linecap="round"/>
    <path d="M22 40 C22 18 68 18 68 40 Z" fill="rgba(255,252,244,0.85)" stroke="${r}" stroke-width="3"/>
    <path d="M22 40 L29 102 Q45 108 61 102 L68 40 Z" fill="#fff8eb" stroke="${r}" stroke-width="3" stroke-linejoin="round"/>
    ${i>2?`<path d="M25 ${a} L65 ${a} L60 100 Q45 105 30 100 Z" fill="${t}"/>
           <ellipse cx="45" cy="${a}" rx="19" ry="4" fill="${s}"/>`:""}
    <path d="M22 40 L29 102 Q45 108 61 102 L68 40 Z" fill="none" stroke="${r}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="45" cy="70" r="10" fill="#f9c32c" stroke="${r}" stroke-width="2"/>
    <circle cx="45" cy="70" r="6" fill="#fbc6cb"/>
  </svg>`}function B(l=!0){return`
  <svg viewBox="0 0 100 110" class="art-svg fries-svg">
    ${l?`<g fill="#f9c846" stroke="${r}" stroke-width="2.5" stroke-linejoin="round">
            <rect x="26" y="18" width="9" height="44" rx="3" transform="rotate(-8 30 40)"/>
            <rect x="38" y="12" width="9" height="48" rx="3" transform="rotate(-2 42 36)"/>
            <rect x="50" y="14" width="9" height="46" rx="3" transform="rotate(4 54 36)"/>
            <rect x="62" y="20" width="9" height="42" rx="3" transform="rotate(10 66 40)"/>
           </g>
           <path d="M28 42 Q40 32 50 42 Q62 32 72 42" fill="none" stroke="#ff9852" stroke-width="5.5" stroke-linecap="round"/>`:""}
    <path d="M20 48 L28 96 Q50 102 72 96 L80 48 Q50 56 20 48 Z" fill="#c93545" stroke="${r}" stroke-width="3.2" stroke-linejoin="round"/>
    <circle cx="50" cy="74" r="10" fill="#f9c32c" stroke="${r}" stroke-width="2.2"/>
  </svg>`}function y(l){switch(l){case"bun":return`<svg viewBox="0 0 64 64" class="art-svg"><path d="M10 38 C10 16 54 16 54 38 Q32 45 10 38 Z" fill="#f5be62" stroke="${r}" stroke-width="3"/><ellipse cx="26" cy="26" rx="3" ry="1.5" fill="#fff5d8"/><ellipse cx="38" cy="27" rx="3" ry="1.5" fill="#fff5d8"/><path d="M12 42 Q32 50 52 42 Q52 50 32 50 Q12 50 12 42 Z" fill="#e6a84c" stroke="${r}" stroke-width="2.8"/></svg>`;case"patty":return`<svg viewBox="0 0 64 64" class="art-svg"><rect x="10" y="22" width="44" height="22" rx="11" fill="#df7e78" stroke="${r}" stroke-width="3"/><circle cx="24" cy="31" r="2.5" fill="#f7c8c4"/><circle cx="38" cy="34" r="2.5" fill="#f7c8c4"/></svg>`;case"lettuce":return`<svg viewBox="0 0 64 64" class="art-svg"><path d="M10 36 Q18 18 32 24 Q46 16 54 34 Q48 48 32 46 Q16 48 10 36 Z" fill="#77c962" stroke="${r}" stroke-width="3"/></svg>`;case"pineapple":return`<svg viewBox="0 0 64 64" class="art-svg"><circle cx="32" cy="32" r="21" fill="#ffe161" stroke="${r}" stroke-width="3"/><circle cx="32" cy="32" r="6" fill="#fff7e8" stroke="${r}" stroke-width="2.5"/></svg>`;case"cheese":return`<svg viewBox="0 0 64 64" class="art-svg"><path d="M12 20 L52 16 L48 48 L14 44 Z" fill="#ffc22e" stroke="${r}" stroke-width="3" stroke-linejoin="round"/></svg>`;case"sauce":return`<svg viewBox="0 0 64 64" class="art-svg"><rect x="22" y="22" width="20" height="32" rx="7" fill="#f7b633" stroke="${r}" stroke-width="3"/><path d="M27 22 L32 10 L37 22 Z" fill="#ffdf70" stroke="${r}" stroke-width="2.8" stroke-linejoin="round"/></svg>`;case"friesRaw":return B(!0);case"teaBase":return Z("thaiGreenTea",90)}}function G(l=!0){return`
  <svg viewBox="0 0 110 150" class="art-svg tree-svg">
    <rect x="46" y="114" width="18" height="22" rx="4" fill="#9c623d" stroke="${r}" stroke-width="3"/>
    <ellipse cx="55" cy="137" rx="28" ry="6" fill="rgba(67,45,34,0.2)"/>
    <path d="M16 116 L55 58 L94 116 Z" fill="#447e54" stroke="${r}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M23 86 L55 38 L87 86 Z" fill="#529161" stroke="${r}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M31 58 L55 18 L79 58 Z" fill="#61a570" stroke="${r}" stroke-width="3.2" stroke-linejoin="round"/>
    <!-- Star -->
    <polygon points="55,4 59,13 69,14 61,20 63,30 55,25 47,30 49,20 41,14 51,13" fill="#ffd84d" stroke="${r}" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Ornaments & warm fairy lights -->
    <circle cx="44" cy="48" r="4.5" fill="#d9424f" stroke="${r}" stroke-width="2"/>
    <circle cx="65" cy="54" r="4.5" fill="${l?"#ffe370":"#e3c05b"}" stroke="${r}" stroke-width="2"/>
    <circle cx="38" cy="78" r="4.8" fill="${l?"#ffe370":"#e3c05b"}" stroke="${r}" stroke-width="2"/>
    <circle cx="68" cy="80" r="4.8" fill="#d9424f" stroke="${r}" stroke-width="2"/>
    <circle cx="52" cy="98" r="5" fill="#f7a3ad" stroke="${r}" stroke-width="2"/>
    <circle cx="76" cy="105" r="4.5" fill="${l?"#ffe370":"#e3c05b"}" stroke="${r}" stroke-width="2"/>
    <circle cx="32" cy="104" r="4.5" fill="#d9424f" stroke="${r}" stroke-width="2"/>
    <!-- Little gift boxes -->
    <rect x="20" y="120" width="22" height="17" rx="3" fill="#d9424f" stroke="${r}" stroke-width="2.6"/>
    <line x1="31" y1="120" x2="31" y2="137" stroke="#ffd84d" stroke-width="3.5"/>
    <rect x="68" y="122" width="20" height="15" rx="3" fill="#f5be42" stroke="${r}" stroke-width="2.6"/>
    <line x1="78" y1="122" x2="78" y2="137" stroke="#c93545" stroke-width="3.5"/>
  </svg>`}function j(l){const e={50:{bg:"#59a8a6",stripe:"#3e8584",label:"RM 50"},20:{bg:"#f2a44e",stripe:"#d6802b",label:"RM 20"},10:{bg:"#e66c65",stripe:"#c44d47",label:"RM 10"},5:{bg:"#79c47c",stripe:"#56a05a",label:"RM 5"},1:{bg:"#6ca6d9",stripe:"#4980b3",label:"RM 1"},.5:{bg:"#f7cf54",stripe:"#d9a726",label:"50¢"}},t=e[l]??e[1];return l<1?`<svg viewBox="0 0 60 60" class="art-svg coin-svg"><circle cx="30" cy="30" r="24" fill="${t.bg}" stroke="${r}" stroke-width="3"/><circle cx="30" cy="30" r="18" fill="none" stroke="${t.stripe}" stroke-width="2.5" stroke-dasharray="4 3"/><text x="30" y="35" text-anchor="middle" font-size="16" font-weight="900" fill="${r}">${t.label}</text></svg>`:`<svg viewBox="0 0 92 48" class="art-svg note-svg"><rect x="3" y="3" width="86" height="42" rx="8" fill="${t.bg}" stroke="${r}" stroke-width="3"/><rect x="10" y="9" width="72" height="30" rx="4" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2"/><circle cx="24" cy="24" r="9" fill="${t.stripe}" opacity="0.5"/><text x="53" y="30" text-anchor="middle" font-size="16" font-weight="900" fill="#fffaf0" stroke="${r}" stroke-width="0.7">${t.label}</text></svg>`}class U{constructor(e,t){this.root=e,this.game=t,this.game.onChange(()=>this.render()),this.render(),this.bindGlobalEvents()}root;game;panel="none";toastText="";toastDanger=!1;toastTimer=0;holdTimer=null;holdStep=0;portraitDismissed=!1;advancingTimer=0;isZh(){return this.game.s.lang==="zh"}tr(e,t){return this.isZh()?e:t}showToast(e,t=!1){this.toastText=e,this.toastDanger=t;const s=this.root.querySelector(".toast");s&&(s.textContent=e,s.className=`toast show ${t?"danger":""}`),clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastText="",this.root.querySelector(".toast")?.classList.remove("show")},2800)}stopHold(){this.holdTimer!==null&&(clearInterval(this.holdTimer),this.holdTimer=null),this.holdStep=0}bindGlobalEvents(){window.addEventListener("pointerup",()=>this.stopHold()),window.addEventListener("pointercancel",()=>this.stopHold()),window.addEventListener("blur",()=>{this.stopHold(),this.game.save()}),document.addEventListener("visibilitychange",()=>{this.stopHold(),this.game.save()}),window.addEventListener("pagehide",()=>this.game.save()),window.addEventListener("beforeunload",()=>this.game.save())}tickVisuals(){if(this.panel!=="kitchen")return;for(const t of this.game.grill){const s=this.root.querySelector(`[data-grill-slot="${t.id}"]`);if(!s)continue;const i=s.querySelector(".slot-bar i"),a=s.querySelector(".patty-disc"),d=s.querySelector(".slot-lbl"),h=t.state==="cooking"&&!t.flipped&&t.progress>=.35;if(s.className=`grill-slot ${t.state} ${h?"flip-now":""}`,i){const o=Math.min(100,Math.round(t.progress*100));i.style.width=`${o}%`,i.style.background=t.state==="burnt"?"#e85454":t.state==="ready"||h?"#77e36b":"#ffbe3b"}a&&(a.style.background=t.state==="burnt"?"#362520":t.state==="ready"?"#8f472d":t.flipped?"#a8563a":t.progress>.35?"#c46854":"#df7e78"),d&&t.state==="cooking"&&(d.textContent=h?this.tr("🔥 点此翻面！","🔥 FLIP NOW!"):t.flipped?this.tr("滋滋收汁中…","Searing…"):this.tr("煎制中…","Sizzling…"))}const e=this.root.querySelector(".fry-bar i");e&&this.game.sideFrying&&(e.style.width=`${Math.min(100,Math.round(this.game.sideFryProgress*100))}%`)}renderGarland(){const e=this.game.hasUpgrade("upg_xmas_lights");return`
    <svg class="garland" viewBox="0 0 1000 52" preserveAspectRatio="none">
      <path d="M-10 8 Q125 36 250 12 Q375 38 500 12 Q625 38 750 12 Q875 36 1010 8"
        fill="none" stroke="#366643" stroke-width="14" stroke-linecap="round"/>
      <path d="M-10 8 Q125 36 250 12 Q375 38 500 12 Q625 38 750 12 Q875 36 1010 8"
        fill="none" stroke="#4f8b5d" stroke-width="7" stroke-dasharray="12 10" stroke-linecap="round"/>
      <g class="garland-lights">
        ${[70,145,220,310,390,470,550,635,720,810,895,955].map((t,s)=>{const i=s%2===0?23:16,a=s%3===0?"#ffe36e":s%3===1?"#f25a65":"#fff5c2";return`<circle class="bulb" cx="${t}" cy="${i}" r="${e?5.6:4.2}" fill="${a}" stroke="#432d22" stroke-width="1.8"/>`}).join("")}
      </g>
    </svg>`}renderRestockWorkbench(){const e=["bun","patty","lettuce","cheese","sauce"];return(this.game.hasLicense("lic_signature")||this.game.hasLicense("lic_double"))&&e.push("pineapple"),this.game.hasLicense("lic_fries")&&e.push("friesRaw"),this.game.hasLicense("lic_drinks")&&e.push("teaBase"),`
    <div class="modal-backdrop" data-close-backdrop>
      <div class="workbench">
        <div class="wb-header">
          <h2>📦 ${this.tr("备料与进货台（按住绿色按钮连排补货！）","Restock & Wholesale (Press & Hold to Fill!)")}</h2>
          <button class="wb-close" data-panel="none">✕</button>
        </div>
        <div class="wb-body">
          <p style="margin:0 0 10px;font-size:12px;color:#7c563a;font-weight:700;">
            ${this.tr("像 Fresh Today 一样：先点黄色按钮订新鲜货箱，再【按住绿色补货键】把食材一颗颗整齐放进冷藏格！","Just like Fresh Today: order crates below, then PRESS & HOLD the green button to line items up tick-by-tick!")}
          </p>
          <div class="restock-grid">
            ${e.map(t=>{const s=v[t],i=this.game.s.stock[t]||0,a=this.game.s.crates[t]||0,d=Array.from({length:Math.min(12,s.maxStock)},(h,o)=>`<i class="${o<Math.round(i/s.maxStock*Math.min(12,s.maxStock))?"filled":""}"></i>`).join("");return`
                <div class="restock-card">
                  <div class="restock-top">
                    <div class="ico">${y(t)}</div>
                    <div>
                      <b>${this.tr(s.nameZh,s.nameEn)}</b>
                      <div style="font-size:11px;color:#6b4e38;font-weight:800;">
                        ${this.tr("架上","Shelf")}: ${i}/${s.maxStock} · ${this.tr("箱里","Box")}: <span style="color:${a>0?"#c93545":"#888"}">${a}</span>
                      </div>
                    </div>
                  </div>
                  <div class="stock-pips">${d}</div>
                  <button class="hold-fill-btn" data-hold-restock="${t}" ${a<=0||i>=s.maxStock?"disabled":""}>
                    ${a>0?this.tr(`✋ 按住补货 (${a})`,`✋ Hold to Fill (${a})`):this.tr("货箱已空","Box Empty")}
                  </button>
                  <button class="buy-crate-btn" data-buy-crate="${t}" ${this.game.s.money<s.packCost?"disabled":""}>
                    ${this.tr(`+ 订一箱 (${s.packSize}份) · RM ${s.packCost}`,`+ Order (${s.packSize}) · RM ${s.packCost}`)}
                  </button>
                </div>`}).join("")}
          </div>
        </div>
      </div>
    </div>`}renderKitchenWorkbench(){const e=this.game.currentOrder;if(!e)return"";const t=k[e.burger],s=this.game.canServeCurrentOrder();return`
    <div class="modal-backdrop">
      <div class="workbench">
        <div class="wb-header">
          <h2>
            🍳 ${this.tr("阿笨现煎厨房","Stupiak's Kitchen")}
            <span class="order-chip">🍔 ${this.tr(t.nameZh,t.nameEn)}</span>
            ${e.side?`<span class="order-chip">🍟 ${this.tr(m[e.side].nameZh,m[e.side].nameEn)}</span>`:""}
            ${e.drink?`<span class="order-chip">🧋 ${this.tr(m[e.drink].nameZh,m[e.drink].nameEn)}</span>`:""}
          </h2>
          <div style="display:flex;gap:8px;align-items:center;">
            <button class="dock-btn" data-panel="restock">📦 ${this.tr("去补货","Restock")}</button>
            <button class="wb-close" data-panel="none">✕</button>
          </div>
        </div>
        <div class="wb-body">
          <div class="kitchen-grid">
            <!-- Left: Sizzling Iron Griddle -->
            <div class="k-panel">
              <h3>
                <span>🔥 ${this.tr("100g 纯猪里脊铁板","100g Pure Pork Griddle")}</span>
                <span style="font-size:11px;color:#8c4a2b;">${this.tr("肉饼余量","Patties")}: ${this.game.s.stock.patty}</span>
              </h3>
              <div class="griddle-plate">
                ${this.game.grill.map(i=>{const a=i.state==="cooking"&&!i.flipped&&i.progress>=.35,d=i.state==="empty"?this.tr("+ 放生猪排","+ Place Raw"):i.state==="burnt"?this.tr("焦了·点丢弃","Burnt · Toss"):i.state==="ready"?this.tr(i.perfect?"✨ 完美！点夹上堡":"熟了！点夹上堡",i.perfect?"✨ Perfect! Tap to Plate":"Done! Tap to Plate"):a?this.tr("🔥 点此翻面！","🔥 FLIP NOW!"):this.tr("滋滋煎制中…","Sizzling…"),h=i.state==="burnt"?"#362520":i.state==="ready"?"#8f472d":i.flipped?"#a8563a":"#df7e78";return`
                    <button class="grill-slot ${i.state} ${a?"flip-now":""}" data-grill-slot="${i.id}">
                      ${i.state!=="empty"?`<div class="patty-disc" style="background:${h}"></div>
                             <div class="slot-bar"><i style="width:${Math.min(100,Math.round(i.progress*100))}%;background:${i.state==="ready"||a?"#77e36b":"#ffbe3b"}"></i></div>`:'<div style="font-size:22px;">🥩</div>'}
                      <span class="slot-lbl">${d}</span>
                    </button>`}).join("")}
              </div>
              <div style="font-size:11px;color:#7c563a;font-weight:700;line-height:1.35;">
                ${this.tr("小贴士：先放生猪排上铁板 → 进度变绿时点【翻面】出完美多汁肉饼 → 熟了点击直接夹上汉堡！","Tip: Place patty → Flip when green for juicy Perfect ✨ → Tap cooked patty to stack!")}
              </div>
            </div>

            <!-- Center: Interactive Burger Assembly Board -->
            <div class="k-panel">
              <h3>
                <span>🍔 ${this.tr("组装台","Assembly Board")} (${this.buildSummaryText()})</span>
                <button style="font-size:11px;font-weight:900;color:#b83440;" data-clear-build>${this.tr("重做","Clear")}</button>
              </h3>
              <div class="assembly-stage">
                ${_(this.game.build)}
              </div>
              <div class="layer-btns">
                <button class="layer-btn ${this.game.build.bunBottom?"done":"needed"}" data-layer="bunBottom">
                  ${y("bun")}
                  <span>${this.tr("底面包","Bottom")} (${this.game.s.stock.bun})</span>
                </button>
                <button class="layer-btn ${this.game.build.lettuce?"done":""}" data-layer="lettuce">
                  ${y("lettuce")}
                  <span>${this.tr("生菜","Lettuce")} (${this.game.s.stock.lettuce})</span>
                </button>
                <button class="layer-btn ${this.game.build.pineapple?"done":t.hasPineapple?"needed":""}" data-layer="pineapple">
                  ${y("pineapple")}
                  <span>${this.tr("菠萝片","Pineapple")} (${this.game.s.stock.pineapple})</span>
                </button>
                <button class="layer-btn ${this.game.build.cheese?"done":""}" data-layer="cheese">
                  ${y("cheese")}
                  <span>${this.tr("芝士片","Cheese")} (${this.game.s.stock.cheese})</span>
                </button>
                <button class="layer-btn ${this.game.build.sauce?"done":""}" data-layer="sauce">
                  ${y("sauce")}
                  <span>${this.tr("挤芝士酱","Sauce")} (${this.game.s.stock.sauce})</span>
                </button>
                <button class="layer-btn ${this.game.build.bunTop?"done":this.game.build.patties>=t.pattyCount?"needed":""}" data-layer="bunTop">
                  ${y("bun")}
                  <span>${this.tr("盖上面包","Top Bun")}</span>
                </button>
                <button class="layer-btn ${this.game.build.flag?"done":this.game.build.bunTop?"needed":""}" data-layer="flag">
                  <span style="font-size:20px;line-height:24px;">🐷</span>
                  <span>${this.tr("插小猪旗","Pig Flag")}</span>
                </button>
                <button class="layer-btn" data-panel="restock" style="background:#ffe7b8;">
                  <span style="font-size:20px;line-height:24px;">📦</span>
                  <span>${this.tr("补原料","Refill")}</span>
                </button>
              </div>
            </div>

            <!-- Right: Sides, Drinks & Serve CTA -->
            <div class="k-panel" style="justify-content:space-between;">
              <div style="display:flex;flex-direction:column;gap:8px;">
                <h3>🍟 ${this.tr("配餐与饮品","Sides & Drinks")}</h3>
                ${e.side?`<div class="side-box">
                        <div class="preview">${B(this.game.sideReady)}</div>
                        <div style="flex:1;">
                          <b style="font-size:12px;">${this.tr("明太子脆薯","Mentaiko Fries")}</b>
                          ${this.game.sideFrying?`<div class="slot-bar fry-bar" style="width:100%;margin-top:5px;"><i style="width:${Math.round(this.game.sideFryProgress*100)}%;background:#ffbe3b;"></i></div>`:`<div style="font-size:11px;color:#7c563a;margin-top:2px;">${this.game.sideReady?this.tr("✅ 已炸好淋酱！","✅ Crispy & Ready!"):this.tr(`库存: ${this.game.s.stock.friesRaw}`,`Stock: ${this.game.s.stock.friesRaw}`)}</div>`}
                        </div>
                        <button class="dock-btn" data-start-fry ${this.game.sideReady||this.game.sideFrying?"disabled":""}>
                          ${this.game.sideReady?"✅":this.game.sideFrying?"🔥":this.tr("开炸","Fry")}
                        </button>
                      </div>`:`<div style="font-size:11px;color:#997a5e;padding:6px;background:rgba(255,255,255,0.5);border-radius:10px;">${this.tr("本单未点脆薯","No fries in this order")}</div>`}

                ${e.drink?`<div class="side-box">
                        <div class="preview">${Z(e.drink,this.game.drinkFill)}</div>
                        <div style="flex:1;">
                          <b style="font-size:12px;">${this.tr(m[e.drink].nameZh,m[e.drink].nameEn)}</b>
                          <div style="font-size:11px;color:#7c563a;margin-top:2px;">${this.game.drinkReady?this.tr("✅ 满杯封口！","✅ Filled!"):`${this.game.drinkFill}%`}</div>
                        </div>
                        <button class="dock-btn" data-pour-drink ${this.game.drinkReady?"disabled":""}>
                          ${this.game.drinkReady?"✅":this.tr("连点接茶","Pour")}
                        </button>
                      </div>`:`<div style="font-size:11px;color:#997a5e;padding:6px;background:rgba(255,255,255,0.5);border-radius:10px;">${this.tr("本单未点饮品","No drink in this order")}</div>`}
              </div>

              <div style="display:flex;flex-direction:column;gap:6px;">
                ${s.ok?`<div style="font-size:11px;color:#2b7a36;font-weight:900;text-align:center;">✨ ${this.tr("热腾腾做好啦，端出去买单！","Piping hot & ready to serve!")}</div>`:`<div style="font-size:11px;color:#b83440;font-weight:800;text-align:center;">👉 ${this.tr(s.missingZh,s.missingEn)}</div>`}
                <button class="big-btn green" style="width:100%;justify-content:center;" data-serve-tray ${s.ok?"":"disabled"}>
                  🍽️ ${this.tr("端上托盘 · 去收银","Serve Tray & Checkout")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`}buildSummaryText(){const e=this.game.currentOrder;if(!e)return"";const t=k[e.burger];return`${this.game.build.patties}/${t.pattyCount} ${this.tr("块肉","patty")}`}renderCheckoutWorkbench(){const e=this.game.currentOrder;if(!e)return"";const t=e.payment;if(t.method==="cash"){const o=t.cashTendered??e.total,u=f(o-e.total),p=Math.abs(this.game.changeGiven-u)<.01;return`
      <div class="modal-backdrop">
        <div class="workbench" style="max-width:740px;">
          <div class="wb-header">
            <h2>💵 ${this.tr("马币现金收银 · 找零给顾客","Cash Register · Give RM Change")}</h2>
            <button class="wb-close" data-panel="none">✕</button>
          </div>
          <div class="wb-body">
            <div class="checkout-grid">
              <div class="phone-slip">
                <div class="slip-head">
                  <div style="font-size:12px;font-weight:900;color:#7c563a;">${this.tr("顾客递来现金","Customer Handed Cash")}</div>
                  <div class="slip-amount">${c(o)}</div>
                </div>
                <div class="slip-row"><span>${this.tr("本单应收","Order Total")}</span><b>${c(e.total)}</b></div>
                <div class="slip-row"><span>${this.tr("应找零钱","Change Due")}</span><b style="color:#c93545;font-size:15px;">${c(u)}</b></div>
                <div class="slip-row"><span>${this.tr("当前找零托盘","On Tray")}</span><b style="color:${p?"#267a34":"#3a2314"};font-size:15px;">${c(this.game.changeGiven)}</b></div>
                <div style="display:flex;gap:8px;margin-top:12px;">
                  <button class="big-btn cream" style="padding:8px 12px;font-size:12px;" data-clear-change>${this.tr("清空重选","Reset")}</button>
                  <button class="big-btn green" style="flex:1;justify-content:center;padding:9px 12px;font-size:13px;" data-confirm-cash>
                    ✅ ${this.tr("找零完成","Hand Over Change")}
                  </button>
                </div>
              </div>
              <div class="k-panel">
                <h3>💰 ${this.tr("点击纸币/硬币凑齐找零","Tap RM Notes & Coins")}</h3>
                <div class="cash-drawer">
                  ${[50,20,10,5,1,.5].map(g=>`<button class="rm-btn" data-add-change="${g}">${j(g)}</button>`).join("")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>`}const s=this.game.hasUpgrade("upg_pos_beep"),i=t.checked&&s&&t.scam==="short_amount",a=t.checked&&s&&t.scam==="wrong_recipient",d=t.checked&&s&&t.scam==="pending",h=t.checked&&s&&t.scam==="old_screenshot";return`
    <div class="modal-backdrop">
      <div class="workbench" style="max-width:780px;">
        <div class="wb-header">
          <h2>📱 ${t.method==="qr"?this.tr("DuitNow QR 扫码收款","DuitNow QR Payment"):this.tr("银行转账 (Bank Transfer)","Instant Bank Transfer")}</h2>
          <button class="wb-close" data-panel="none">✕</button>
        </div>
        <div class="wb-body">
          <div class="checkout-grid">
            <!-- Customer's Phone Screen -->
            <div class="phone-slip">
              <div class="slip-head">
                <div style="font-size:11px;font-weight:900;color:#6c757d;">${this.tr("顾客手机出示的转账截图","Customer's Transfer Receipt")}</div>
                <div class="slip-amount" style="${i?"color:#c93545;":""}">${c(t.shownAmount)}</div>
                <div style="font-size:11px;font-weight:900;color:${t.shownStatus.includes("PENDING")?"#d97706":"#267a34"};">${t.shownStatus}</div>
              </div>
              <div class="slip-row ${a?"suspect":""}">
                <span>${this.tr("收款方","To")}</span><b>${t.shownRecipient}</b>
              </div>
              <div class="slip-row ${i?"suspect":""}">
                <span>${this.tr("本单应付","Order Total")}</span><b>${c(e.total)}</b>
              </div>
              <div class="slip-row ${h?"suspect":""}">
                <span>${this.tr("时间","Time")}</span><b>${t.shownTime}</b>
              </div>
              <div class="slip-row ${d?"suspect":""}">
                <span>${this.tr("参考号","Ref No.")}</span><b>${t.refCode}</b>
              </div>
            </div>

            <!-- Shop POS Bank Arrival Terminal -->
            <div class="pos-terminal">
              <div>
                <div style="font-size:12px;font-weight:900;color:#ffd24c;margin-bottom:8px;">
                  🖥️ ${this.tr("阿笨店铺后台 · 银行到账核对机","STUPIAK'S POS · LIVE BANK FEED")}
                </div>
                ${t.checked?t.scam==="none"?`<div class="pos-screen ok">
                          ✅ INCOMING VERIFIED!<br/>
                          AMOUNT : ${c(e.total)}<br/>
                          TO     : STUPIAK'S PORK BURGER<br/>
                          REF    : ${t.refCode}<br/>
                          STATUS : ARRIVED JUST NOW
                         </div>`:`<div class="pos-screen danger">
                          🚨 WARNING: NO MATCHING DEPOSIT!<br/>
                          ${this.tr("后台查无此笔足额到账！","NO VALID PAYMENT RECEIVED!")}<br/>
                          ${s?t.scam==="short_amount"?`▶ ${this.tr(`金额不对：只转了 ${c(t.shownAmount)}，少转了！`,`Short amount: only ${c(t.shownAmount)}!`)}`:t.scam==="pending"?`▶ ${this.tr("状态为 PENDING，还没按最后确认！","Status is still PENDING!")}`:t.scam==="wrong_recipient"?`▶ ${this.tr(`收款店名不对：${t.shownRecipient}`,`Wrong recipient: ${t.shownRecipient}`)}`:`▶ ${this.tr("这是昨天的旧截图！","Old screenshot from yesterday!")}`:this.tr("请仔细对比左侧截图：金额、店名、状态、时间！","Inspect the left slip: amount, shop name, status, time!")}
                         </div>`:`<div class="pos-screen">
                        &gt; WAITING FOR CHECK...<br/>
                        &gt; ${this.tr("提示：不核对直接确认虽然快，但遇到假截图/少转钱会逃单亏本！","TIP: Confirming blindly is fast, but fake/short transfers will cost you!")}
                       </div>`}
              </div>
              <div style="display:flex;flex-direction:column;gap:8px;">
                ${t.checked?t.scam!=="none"?`<button class="big-btn red" style="width:100%;justify-content:center;" data-catch-scam>
                          🚨 ${this.tr("抓到有问题！请顾客补付全额","Catch It! Request Full Payment")}
                         </button>`:`<button class="big-btn green" style="width:100%;justify-content:center;" data-confirm-qr>
                          ✅ ${this.tr("已核对到账 · 确认收款 (+RM1)","Verified! Complete (+RM1)")}
                         </button>`:`<button class="big-btn" style="width:100%;justify-content:center;" data-inspect-qr>
                        🔍 ${this.tr("核对到账记录 (推荐)","Check Bank POS (Safe)")}
                       </button>
                       <button class="big-btn cream" style="width:100%;justify-content:center;font-size:13px;" data-confirm-qr>
                        ⚡ ${this.tr("不检查 · 直接确认收款","Skip Check · Confirm Fast")}
                       </button>`}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`}renderEveningReceipt(){const e=this.game.lastSummary;if(!e)return"";const t=$.find(s=>!this.game.hasLicense(s.id));return`
    <div class="modal-backdrop">
      <div class="workbench" style="max-width:780px;">
        <div class="wb-header">
          <h2>🧾 ${this.tr(`第 ${e.day} 天打烊日结小票`,`Day ${e.day} Closing Receipt`)}</h2>
          <span class="pill money">💰 ${c(this.game.s.money)}</span>
        </div>
        <div class="wb-body">
          <div class="receipt-wrap">
            <div class="paper-receipt">
              <h3>STUPIAK’S PORK BURGER<br/><small style="font-size:11px;color:#7c563a;">🎄 DAY ${e.day} · FRESH TODAY</small></h3>
              <div class="r-row"><span>${this.tr("接待顾客","Customers")}</span><span>${e.customersServed}</span></div>
              <div class="r-row"><span>${this.tr("卖出猪堡","Burgers Sold")}</span><span>${e.burgersSold}</span></div>
              <div class="r-row"><span>${this.tr("餐费营收","Sales Revenue")}</span><span>+${c(e.revenue)}</span></div>
              <div class="r-row"><span>${this.tr("好评与小猪小费","Tips & Bonus")}</span><span>+${c(e.tips)}</span></div>
              <div class="r-row"><span>${this.tr("今日进货成本","Restock Cost")}</span><span>-${c(e.restockSpent)}</span></div>
              ${e.scamCaught>0?`<div class="r-row" style="color:#247a32;"><span>🛡️ ${this.tr("成功识破逃单","Scams Caught")}</span><span>${e.scamCaught}</span></div>`:""}
              ${e.scamMissed>0?`<div class="r-row loss"><span>😱 ${this.tr("未核对逃单损失","Unchecked Transfer Loss")}</span><span>-${c(e.scamLostAmount)}</span></div>`:""}
              <div class="r-row total"><span>${this.tr("今日净赚","Net Profit")}</span><span>${e.netProfit>=0?"+":""}${c(e.netProfit)}</span></div>
            </div>

            <div>
              <h4 style="margin:0 0 8px;font-size:13px;">💬 ${this.tr("今日熟客留言","Customer Reviews")}</h4>
              ${e.reviews.map(s=>`
                  <div class="review-card">
                    <div style="font-size:11px;font-weight:900;color:#8c542b;">${s.author} · ${"⭐".repeat(s.stars)}</div>
                    <div style="font-size:12px;font-weight:700;margin-top:3px;">${this.tr(s.textZh,s.textEn)}</div>
                  </div>`).join("")}

              ${t?`<div style="background:#fff1cc;border:2.2px solid #432d22;border-radius:12px;padding:9px 11px;font-size:12px;font-weight:800;margin-bottom:10px;">
                      🎯 ${this.tr("下个目标","Next Goal")}: ${t.icon} ${this.tr(t.nameZh,t.nameEn)} (RM ${t.cost})
                    </div>`:""}

              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="big-btn cream" style="flex:1;justify-content:center;font-size:13px;" data-panel="licenses">📜 ${this.tr("买许可证","Licenses")}</button>
                <button class="big-btn green" style="flex:1.4;justify-content:center;" data-next-day>
                  ☀️ ${this.tr(`开启第 ${e.day+1} 天`,`Start Day ${e.day+1}`)}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`}renderLicensesModal(){return`
    <div class="modal-backdrop" data-close-backdrop>
      <div class="workbench" style="max-width:780px;">
        <div class="wb-header">
          <h2>📜 ${this.tr("阿笨菜单许可证 (解锁更多高利润招牌！)","Stupiak's Menu Licenses")}</h2>
          <button class="wb-close" data-panel="none">✕</button>
        </div>
        <div class="wb-body">
          <div class="shop-cards">
            ${$.map(e=>{const t=this.game.hasLicense(e.id),s=this.game.s.money>=e.cost;return`
              <div class="shop-card ${t?"owned":""}">
                <div class="card-ico">${e.icon}</div>
                <div class="card-info">
                  <b>${this.tr(e.nameZh,e.nameEn)}</b>
                  <small>${this.tr(e.descZh,e.descEn)}</small>
                </div>
                <button class="dock-btn ${t?"":s?"active":""}" data-buy-license="${e.id}" ${t||!s?"disabled":""}>
                  ${t?this.tr("已解锁","Owned"):`RM ${e.cost}`}
                </button>
              </div>`}).join("")}
          </div>
        </div>
      </div>
    </div>`}renderUpgradesModal(){return`
    <div class="modal-backdrop" data-close-backdrop>
      <div class="workbench" style="max-width:780px;">
        <div class="wb-header">
          <h2>🎄 ${this.tr("店铺设备、员工与圣诞装修","Equipment, Staff & Christmas Decor")}</h2>
          <button class="wb-close" data-panel="none">✕</button>
        </div>
        <div class="wb-body">
          <div class="shop-cards">
            ${T.map(e=>{const t=this.game.hasUpgrade(e.id),s=this.game.s.money>=e.cost;return`
              <div class="shop-card ${t?"owned":""}">
                <div class="card-ico">${e.icon}</div>
                <div class="card-info">
                  <b>${this.tr(e.nameZh,e.nameEn)}</b>
                  <small>${this.tr(e.descZh,e.descEn)}</small>
                </div>
                <button class="dock-btn ${t?"":s?"active":""}" data-buy-upgrade="${e.id}" ${t||!s?"disabled":""}>
                  ${t?this.tr("已拥有","Owned"):`RM ${e.cost}`}
                </button>
              </div>`}).join("")}
          </div>
        </div>
      </div>
    </div>`}renderSettingsModal(){return`
    <div class="modal-backdrop" data-close-backdrop>
      <div class="workbench" style="max-width:460px;">
        <div class="wb-header">
          <h2>⚙️ ${this.tr("店铺设置","Settings")}</h2>
          <button class="wb-close" data-panel="none">✕</button>
        </div>
        <div class="wb-body" style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <b>${this.tr("语言 Language","Language")}</b>
            <button class="dock-btn active" data-toggle-lang>${this.isZh()?"切换 English":"切换中文"}</button>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <b>${this.tr("温馨 ASMR 音效","Cozy Foley Sound")}</b>
            <button class="dock-btn active" data-toggle-sound>${this.game.s.sound?this.tr("🔊 开启","🔊 On"):this.tr("🔇 静音","🔇 Muted")}</button>
          </div>
          <div style="font-size:12px;color:#7c563a;background:#fff4df;padding:10px;border-radius:12px;border:2px solid #432d22;">
            💾 ${this.tr("你的店铺进度已自动保存在本机设备里，关闭网页下次打开会直接接着经营（不同设备各自独立存档）。","Your shop progress is saved automatically on this device so you never have to restart!")}
          </div>
          <button class="big-btn red" style="justify-content:center;font-size:13px;" data-reset-save>
            🗑️ ${this.tr("重置本机存档 (重新开店)","Reset Local Save")}
          </button>
        </div>
      </div>
    </div>`}render(){const e=this.game,t=e.currentOrder,s=e.totalCratesPending(),i=$.some(p=>!e.hasLicense(p.id)&&e.s.money>=p.cost),a=T.some(p=>!e.hasUpgrade(p.id)&&e.s.money>=p.cost),d=e.phase==="morning_shutter"||e.phase==="prep"?"sky-morning":e.customersDone>=e.customersTarget*.6?"sky-evening":"sky-noon",h=Array.from({length:e.customersTarget},(p,g)=>`<span class="${g<e.customersDone?"done":g===e.customersDone&&e.phase==="open"?"now":""}"></span>`).join("");let o="";e.phase==="evening_summary"&&this.panel==="none"?o=this.renderEveningReceipt():this.panel==="restock"?o=this.renderRestockWorkbench():this.panel==="kitchen"&&t&&t.stage==="making"?o=this.renderKitchenWorkbench():this.panel==="checkout"&&t&&t.stage==="checkout"?o=this.renderCheckoutWorkbench():this.panel==="licenses"?o=this.renderLicensesModal():this.panel==="upgrades"?o=this.renderUpgradesModal():this.panel==="settings"&&(o=this.renderSettingsModal());const u=["bun","patty","lettuce","pineapple","cheese","sauce"];this.root.innerHTML=`
    <div class="portrait-tip ${this.portraitDismissed?"dismissed":""}">
      <div class="phone-icon">📱</div>
      <h2 style="margin:0;">${this.tr("请横屏握持手机游玩","Rotate Phone to Landscape")}</h2>
      <p style="margin:0;font-size:13px;opacity:0.85;">${this.tr("像 Fresh Today 一样横屏看整间温馨猪堡店，手感更爽！","Landscape view gives you the full cozy burger shop experience!")}</p>
      <button class="big-btn" data-dismiss-portrait>${this.tr("先直接看看","Continue Anyway")}</button>
    </div>

    <div class="stage-wrap">
      <div class="stage">
        ${this.renderGarland()}

        <!-- Top HUD -->
        <header class="topbar">
          <div class="hud-group">
            <div class="pill">🎄 Day ${e.s.day} · ${e.timeString()}</div>
            <div class="pill ${e.phase==="open"?"status-open":"status-prep"}">
              ${e.phase==="open"?this.tr("营业中 OPEN","OPEN"):this.tr("准备中 PREP","PREP")}
              <div class="day-dots">${h}</div>
            </div>
          </div>
          <div class="hud-group">
            <div class="pill money">🪙 ${c(e.s.money)}</div>
            <button class="icon-btn" data-toggle-lang title="Language">${this.isZh()?"EN":"中"}</button>
            <button class="icon-btn" data-toggle-sound title="Sound">${e.s.sound?"🔊":"🔇"}</button>
            <button class="icon-btn" data-panel="settings" title="Settings">⚙️</button>
          </div>
        </header>

        <!-- Cozy Horizontal Illustrated Shop Diorama -->
        <main class="shop-scene">
          <div class="wall-wainscot"></div>

          <!-- Left Wall Poster: Stupiak's Real Pork Patty Formula! -->
          <div class="wall-poster left-story">
            <span class="tag">100% PURE PORK</span>
            <h4>${this.tr("精选猪里脊 × 黄金肥瘦","Tenderloin × Golden Fat")}</h4>
            <p>${this.tr("100g 纯肉手工厚切 · 每日现煎爆汁","100g Handmade Patty · Fresh Today")}</p>
          </div>

          <!-- Center Cozy Window with Holiday Snow, Neighborhood Silhouette & Day/Evening Sky -->
          <div class="shop-window ${d}">
            <svg class="window-street" viewBox="0 0 460 110" preserveAspectRatio="none">
              <rect x="0" y="88" width="460" height="24" fill="#d9c6a8"/>
              <rect x="14" y="34" width="84" height="56" rx="6" fill="#e9c89d" stroke="#5b4335" stroke-width="2.5"/>
              <path d="M8 38 L56 14 L104 38 Z" fill="#c9645c" stroke="#5b4335" stroke-width="2.5" stroke-linejoin="round"/>
              <rect x="30" y="50" width="22" height="22" rx="3" fill="#fff2c2" stroke="#5b4335" stroke-width="2"/>
              <rect x="60" y="50" width="22" height="22" rx="3" fill="#fff2c2" stroke="#5b4335" stroke-width="2"/>
              <rect x="128" y="46" width="96" height="44" rx="6" fill="#f0d9b5" stroke="#5b4335" stroke-width="2.5"/>
              <rect x="144" y="58" width="26" height="18" rx="3" fill="#fff4cc" stroke="#5b4335" stroke-width="2"/>
              <rect x="184" y="58" width="26" height="18" rx="3" fill="#fff4cc" stroke="#5b4335" stroke-width="2"/>
              <circle cx="268" cy="70" r="18" fill="#639e67" stroke="#5b4335" stroke-width="2.5"/>
              <rect x="265" y="78" width="6" height="12" fill="#8b5a38"/>
              <rect x="310" y="30" width="128" height="60" rx="6" fill="#e6b898" stroke="#5b4335" stroke-width="2.5"/>
              <path d="M304 34 L374 10 L444 34 Z" fill="#527c63" stroke="#5b4335" stroke-width="2.5" stroke-linejoin="round"/>
              <rect x="330" y="48" width="26" height="24" rx="3" fill="#fff2c2" stroke="#5b4335" stroke-width="2"/>
              <rect x="372" y="48" width="26" height="24" rx="3" fill="#fff2c2" stroke="#5b4335" stroke-width="2"/>
            </svg>
            <div class="snow-layer"></div>
            <div class="window-xmas-text">❄️ MERRY CHRISTMAS · STUPIAK’S ❄️</div>
            <div class="window-mullions"></div>
          </div>
          <div class="window-sill"></div>

          <!-- Right Wall Poster: Stupiak's Brand Sign + Non-Halal Torched Cheese -->
          <div class="wall-poster right-story">
            <div class="brand-mini">
              <img src="./brand.jpg" alt="Stupiak's" />
              <h4>${this.tr("阿笨的猪堡店","STUPIAK’S")}</h4>
            </div>
            <p>${this.tr("现烤炙烧芝士 · 非清真 · 趁热吃最爽","Torched Cheese · Non-Halal · Juicy")}</p>
          </div>

          <!-- Left Stock Fridge Preview (Click to open Hold-to-Fill Restock!) -->
          <div class="mini-fridge" data-panel="restock" title="${this.tr("点击补货","Tap to Restock")}">
            ${u.map(p=>{const g=e.s.stock[p]||0;return`<div class="fridge-cell ${g<=1?"low":""}">${y(p)}<span>${g}</span></div>`}).join("")}
          </div>

          <!-- Cozy Mini Christmas Tree in Right Corner -->
          <div class="corner-tree">${G(e.hasUpgrade("upg_xmas_lights"))}</div>

          <!-- Customer Behind Counter -->
          ${t?`<div class="customer-spot">${N(t.charIndex,e.customerMood)}</div>
                 <div class="order-bubble">
                   <div class="cust-name">
                     <span>${this.tr(t.nameZh,t.nameEn)}</span>
                     <span class="pay-badge">${t.payment.method==="cash"?"💵 CASH":t.payment.method==="qr"?"📱 DuitNow QR":"🏦 BANK TRF"}</span>
                   </div>
                   <div class="quote">“${e.customerQuote}”</div>
                   <div class="order-items">
                     <span class="order-chip">🍔 ${this.tr(k[t.burger].nameZh,k[t.burger].nameEn)}</span>
                     ${t.side?`<span class="order-chip">🍟 ${this.tr(m[t.side].nameZh,m[t.side].nameEn)}</span>`:""}
                     ${t.drink?`<span class="order-chip">🧋 ${this.tr(m[t.drink].nameZh,m[t.drink].nameEn)}</span>`:""}
                   </div>
                   <div style="font-size:11px;font-weight:900;color:#8c4a2b;">
                     ${this.tr("合计","Total")}: ${c(t.total)}
                   </div>
                 </div>`:e.phase==="prep"?`<div class="order-bubble" style="left:36%;top:22%;width:300px;">
                     <div class="cust-name"><span>☀️ ${this.tr(`第 ${e.s.day} 天晨间准备`,`Day ${e.s.day} Morning Prep`)}</span></div>
                     <div class="quote">${s>0?this.tr(`门口有 ${s} 份新鲜食材货箱到了！先点左下角货箱【按住补货】，再去翻牌开始营业吧～`,`${s} fresh items arrived in the box! Hold-to-fill your fridge, then flip OPEN!`):this.tr("货架整齐满满，随时可以翻牌开店迎接第一批客人！","Everything is stocked and cozy! Ready to flip the OPEN sign!")}</div>
                   </div>`:""}

          <!-- Foreground Cozy Wooden Counter -->
          <div class="shop-counter">
            <div class="counter-top-line"></div>
            <div class="counter-qr-stand"><span>QR</span><div class="qr-mini"></div></div>

            <!-- Left: Delivery Crate -->
            <button class="crate-btn ${s>0?"has-items":""}" data-panel="restock">
              <span>📦 ${this.tr("备料/货箱","Restock")}</span>
              ${s>0?`<span class="badge-dot">${s}</span>`:""}
            </button>

            <!-- Center: Primary Contextual Action -->
            <div class="counter-cta">
              ${e.phase==="prep"?`<button class="big-btn green" data-start-day>🔔 ${this.tr("翻牌开始营业！","Flip OPEN Sign!")}</button>`:t&&t.stage==="making"?`<button class="big-btn" data-panel="kitchen">🍳 ${this.tr("去铁板做猪堡","Cook & Assemble!")}</button>`:t&&t.stage==="checkout"?`<button class="big-btn green" data-panel="checkout">
                          ${t.payment.method==="cash"?"💵 "+this.tr("收现金找零","Cash Checkout"):"📱 "+this.tr("收款 · 核对转账","Check QR / Transfer")}
                         </button>`:t&&t.stage==="done"?`<button class="big-btn" data-next-customer>👋 ${this.tr("迎接下一位客人","Next Customer")}</button>`:""}
            </div>

            <!-- Right: Stupiak's Santa-Hat Pink Pig Mascot! -->
            <button class="pig-mascot-btn ${e.pigHappyTimer>0?"happy":""}" data-pet-pig title="${this.tr("摸摸阿笨小猪！","Pet Stupiak's Pig!")}">
              ${e.pigBuffOrders>0?`<span class="pig-buff-tag">💗 ${this.tr(`好运+RM2 (${e.pigBuffOrders})`,`Luck +RM2 (${e.pigBuffOrders})`)}</span>`:`<span class="pig-buff-tag" style="background:#fff6dc;color:#7c563a;">🎄 ${this.tr("摸摸小猪","Pet Me!")}</span>`}
              ${R(e.pigHappyTimer>0)}
            </button>
          </div>

          <!-- Bottom Fresh Today-Style Cozy Dock -->
          <nav class="bottom-dock">
            <button class="dock-btn ${this.panel==="restock"?"active":""}" data-panel="restock">
              📦 ${this.tr("进货补料","Restock")}
              ${s>0?'<span class="notify-dot" style="background:#e85454;"></span>':""}
            </button>
            <button class="dock-btn ${this.panel==="licenses"?"active":""}" data-panel="licenses">
              📜 ${this.tr("菜单许可证","Licenses")}
              ${i?'<span class="notify-dot"></span>':""}
            </button>
            <button class="dock-btn ${this.panel==="upgrades"?"active":""}" data-panel="upgrades">
              🎄 ${this.tr("装修与设备","Shop & Decor")}
              ${a?'<span class="notify-dot"></span>':""}
            </button>
          </nav>
        </main>

        <!-- Morning Metal Rolling Shutter -->
        ${e.phase==="morning_shutter"?`<div class="shutter-overlay">
                <div class="shutter-card">
                  <div class="pig-preview">${R(!0)}</div>
                  <h1>🎄 ${this.tr("阿笨的猪堡店","Stupiak’s Pork Burger")}</h1>
                  <p>${this.tr(`第 ${e.s.day} 天 · 100% 纯猪里脊手工厚猪堡 · 圣诞温馨营业`,`Day ${e.s.day} · 100% Pure Pork Handmade Burgers · Cozy Christmas Edition`)}</p>
                  <button class="big-btn green" data-open-shutter>
                    ⬆️ ${this.tr("拉开卷帘门 · 开始今天！","Pull Up Shutter · Open Shop!")}
                  </button>
                </div>
              </div>`:""}

        ${o}
        <div class="toast ${this.toastText?"show":""} ${this.toastDanger?"danger":""}">${this.toastText}</div>
      </div>
    </div>`,this.attachHandlers()}attachHandlers(){const e=t=>this.root.querySelectorAll(t);e("[data-dismiss-portrait]").forEach(t=>t.addEventListener("click",()=>{this.portraitDismissed=!0,this.render()})),e("[data-open-shutter]").forEach(t=>t.addEventListener("click",()=>this.game.openShutter())),e("[data-start-day]").forEach(t=>t.addEventListener("click",()=>{this.panel="none",this.game.startServingDay()})),e("[data-panel]").forEach(t=>t.addEventListener("click",()=>{this.stopHold(),this.panel=t.dataset.panel||"none",this.render()})),e("[data-close-backdrop]").forEach(t=>t.addEventListener("click",s=>{s.target===t&&(this.stopHold(),this.panel="none",this.render())})),e("[data-pet-pig]").forEach(t=>t.addEventListener("click",()=>{this.game.petPig(),this.showToast(this.tr("🐷 哼哼~ 阿笨小猪开心极了！下一单小费 +RM 2.00","🐷 Oink~ Santa Piggy is happy! Next order tip +RM 2.00"))})),e("[data-hold-restock]").forEach(t=>{const s=t.dataset.holdRestock;t.addEventListener("pointerdown",i=>{i.preventDefault(),this.stopHold(),this.holdStep=0,this.game.restockOne(s,this.holdStep++)&&(this.holdTimer=window.setInterval(()=>{this.game.restockOne(s,this.holdStep++)||this.stopHold()},145))})}),e("[data-buy-crate]").forEach(t=>t.addEventListener("click",()=>{const s=t.dataset.buyCrate;this.game.buyCrate(s)?this.showToast(this.tr("📦 新鲜食材送到货箱啦，按住绿色按钮补进冷藏格！","📦 Crate arrived! Press & hold green button to stock!")):this.showToast(this.tr("钱包不够买这箱啦～","Not enough RM for this crate!"),!0)})),e("[data-grill-slot]").forEach(t=>t.addEventListener("click",()=>{const s=Number(t.dataset.grillSlot),i=this.game.interactGrillSlot(s);i==="flipped"?this.game.grill[s]?.perfect&&this.showToast(this.tr("✨ 翻面时机完美！锁住爆汁猪里脊！","✨ Perfect flip! Juices locked in!")):i==="none"&&this.game.grill[s]?.state==="ready"&&this.showToast(this.tr("先在中间点【底面包】，再把熟肉饼夹上去哦！","Place the Bottom Bun first before plating the patty!"))})),e("[data-layer]").forEach(t=>t.addEventListener("click",()=>{const s=t.dataset.layer;this.game.addBuildLayer(s)||(s==="bunTop"&&this.game.build.patties<1?this.showToast(this.tr("要先放煎好的 100g 纯猪肉饼再盖面包哦！","Add a seared pork patty before the top bun!")):s==="flag"&&!this.game.build.bunTop&&this.showToast(this.tr("盖上面包顶再插阿笨小猪旗～","Put the top bun on before poking the Pig Flag!")))})),e("[data-clear-build]").forEach(t=>t.addEventListener("click",()=>this.game.clearBuild())),e("[data-start-fry]").forEach(t=>t.addEventListener("click",()=>{this.game.startFryer()||this.showToast(this.tr("脆薯原料没啦，点右上角去补货！","Out of fries stock! Tap Refill!"),!0)})),e("[data-pour-drink]").forEach(t=>t.addEventListener("click",()=>{this.game.pourDrinkStep()||this.showToast(this.tr("泰奶茶底没啦，点右上角去补货！","Out of Thai tea base! Tap Refill!"),!0)})),e("[data-serve-tray]").forEach(t=>t.addEventListener("click",()=>{this.game.serveTray()&&(this.panel="checkout",this.render())})),e("[data-add-change]").forEach(t=>t.addEventListener("click",()=>this.game.addChange(Number(t.dataset.addChange)))),e("[data-clear-change]").forEach(t=>t.addEventListener("click",()=>this.game.clearChange())),e("[data-confirm-cash]").forEach(t=>t.addEventListener("click",()=>{const s=this.game.confirmCashCheckout();this.showToast(this.tr(s.msgZh,s.msgEn),!s.ok),s.ok&&(this.panel="none",this.render(),this.scheduleNextCustomer())})),e("[data-inspect-qr]").forEach(t=>t.addEventListener("click",()=>this.game.inspectQrReceipt())),e("[data-catch-scam]").forEach(t=>t.addEventListener("click",()=>{const s=this.game.catchScamAndCollect();s.ok&&(this.showToast(this.tr(s.msgZh,s.msgEn)),this.panel="none",this.render(),this.scheduleNextCustomer(1500))})),e("[data-confirm-qr]").forEach(t=>t.addEventListener("click",()=>{const s=this.game.confirmQrOrTrf();this.showToast(this.tr(s.msgZh,s.msgEn),s.scammed),this.panel="none",this.render(),this.scheduleNextCustomer(s.scammed?1900:1100)})),e("[data-next-customer]").forEach(t=>t.addEventListener("click",()=>{clearTimeout(this.advancingTimer),this.game.advanceAfterOrder()})),e("[data-next-day]").forEach(t=>t.addEventListener("click",()=>{this.panel="none",this.game.startNextDay()})),e("[data-buy-license]").forEach(t=>t.addEventListener("click",()=>{const s=t.dataset.buyLicense;this.game.buyLicense(s)&&this.showToast(this.tr("🎉 新菜单许可证已解锁，赠送首批原料！","🎉 Menu License unlocked + starter ingredients!"))})),e("[data-buy-upgrade]").forEach(t=>t.addEventListener("click",()=>{const s=t.dataset.buyUpgrade;this.game.buyUpgrade(s)&&this.showToast(this.tr("🎄 店铺升级完成！","🎄 Shop upgrade installed!"))})),e("[data-toggle-lang]").forEach(t=>t.addEventListener("click",()=>{this.game.s.lang=this.game.s.lang==="zh"?"en":"zh",this.game.currentOrder&&(this.game.customerQuote=this.game.s.lang==="zh"?this.game.currentOrder.greetingZh:this.game.currentOrder.greetingEn),this.game.save(),this.render()})),e("[data-toggle-sound]").forEach(t=>t.addEventListener("click",()=>{this.game.s.sound=!this.game.s.sound,n.enabled=this.game.s.sound,n.enabled&&n.tick(4),this.game.save(),this.render()})),e("[data-reset-save]").forEach(t=>t.addEventListener("click",()=>{window.confirm(this.tr("确定要清空本机存档并从第 1 天重新开店吗？","Reset local save and restart from Day 1?"))&&(this.panel="none",this.game.resetSave(),this.showToast(this.tr("已重置，欢迎重新开张！","Save reset — fresh start!")))}))}scheduleNextCustomer(e=1200){clearTimeout(this.advancingTimer),this.advancingTimer=window.setTimeout(()=>{this.game.phase==="open"&&this.game.currentOrder?.stage==="done"&&this.game.advanceAfterOrder()},e)}}const H=document.getElementById("root"),O=new D,q=new U(H,O);let P=performance.now();function z(l){requestAnimationFrame(z);const e=Math.min(.1,(l-P)/1e3);P=l,O.step(e),q.tickVisuals()}requestAnimationFrame(z);"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>{});
