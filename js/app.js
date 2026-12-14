/* FitAsistan uygulama kodu.
 * Bu ilk temizlik aşamasında mevcut davranış korunmuştur.
 * Sonraki aşamada işlevler modüllere ayrılıp yinelenen tanımlar kaldırılacaktır.
 */

const workouts={
A:{name:"Antrenman A · Üst vücut + merkez",items:[
["Yerde Dambıl Göğüs İtişi","2 × 10–12","Yerde sırtüstü yat. Dirsekleri kontrollü indir, dambılları göğüs üzerinde it.","Göğüs, arka kol"],
["Tek Kol Dambıl Sırt Çekişi","2 × 10 / kol","Bir elini sağlam bir desteğe koy. Sırtını nötr tutarak dambılı kalçana çek.","Sırt"],
["Yüksek sandalyeye kontrollü otur-kalk","2 × 8–10","Diz ağrısız aralıkta, yavaşça oturup kalk. Gerekirse ellerinden destek al.","Bacak ve kalça"],
["Kalça Köprüsü","2 × 12","Sırtüstü yat, dizler bükülü. Kalçanı kontrollü kaldır ve indir.","Kalça"],
["Dizler yerde plank","2 × 15–20 sn","Dirsekler omuz altında; gövdeyi düz tut, nefesini tutma.","Karın ve gövde"]]},
B:{name:"Antrenman B · Kontrollü alt vücut",items:[
["Dambılla Kalça Geriden Eğilme","2 × 10","Dizleri hafif kır. Kalçayı geriye gönder, sırtı nötr tut, dambılları bacak boyunca indir.","Arka bacak, kalça"],
["Duvara şınav","2 × 10–12","Eller duvarda omuz hizasında. Gövdeyi düz tutarak yaklaş ve it.","Göğüs, kol"],
["Oturarak Dambıl Omuz İtişi","2 × 10","Sırt destekli otur. Hafif ağırlıkla baş üstüne kontrollü it.","Omuz"],
["Çapraz Kol ve Bacak Uzatma","2 × 8 / taraf","Dört ayak pozisyonunda karşı kol ve bacağı uzat; belini döndürme.","Karın ve gövde"],
["Yerinde hafif yürüyüş","4 dakika","Rahat tempoda, zıplamadan yürü.","Dayanıklılık"]]},
C:{name:"Antrenman C · Tüm vücut",items:[
["Yerde Dambıl Göğüs İtişi","2 × 10–12","Yerde sırtüstü; dambılları göğüsten kontrollü it.","Göğüs"],
["Tek Kol Dambıl Sırt Çekişi","2 × 10 / kol","Desteğe tutunarak dambılı kalçana çek.","Sırt"],
["Kalça Köprüsü","2 × 12–15","Kalçayı kontrollü kaldır ve indir.","Kalça"],
["Sırtüstü Çapraz Kol ve Bacak Uzatma","2 × 8 / taraf","Sırtüstü, belin doğal pozisyonunu koruyarak karşı kol ve bacağı uzat.","Karın ve gövde kontrolü"],
["Yerinde hafif yürüyüş","5 dakika","Konuşabilecek tempoda, ağrısız aralıkta yürü.","Dayanıklılık"]]}
};
const art=`<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="40" cy="15" r="7" fill="#b7ddcc"/><path d="M40 23v22m0-15L22 39m18-9 18 9M40 45 27 65m13-20 14 20"/><path d="M15 39h14m-5-5 5 5-5 5M51 39h14m-5-5 5 5-5 5" stroke="#d18b3c"/></svg>`;
function showTab(id){document.querySelectorAll("main>section").forEach(s=>s.classList.add("hidden"));document.getElementById(id).classList.remove("hidden");document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.tab===id));window.scrollTo(0,0)}
document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>showTab(t.dataset.tab)));
function renderWorkout(){let key=document.getElementById("daySelect").value,w=workouts[key];document.getElementById("workoutName").textContent=w.name;document.getElementById("exerciseList").innerHTML=w.items.map((x,i)=>`<div class="exercise"><div class="art">${art}</div><div><div class="row"><h3>${x[0]}</h3><span class="pill">${x[1]}</span></div><p>${x[2]}</p><label>${x[3]}</label><div><input type="checkbox" style="width:auto;margin:7px 5px 0 0" class="done" aria-label="${x[0]} tamamlandı"> <span class="small">Tamamlandı</span></div></div></div>`).join("");document.getElementById("workoutMsg").textContent=""}
function getData(){try{return JSON.parse(localStorage.getItem("fitasistan_v1")||'{"logs":[],"completed":[]}')}catch(e){return {logs:[],completed:[]}}}
function setData(d){localStorage.setItem("fitasistan_v1",JSON.stringify(d))}
function completeWorkout(){let checks=[...document.querySelectorAll(".done")];if(checks.some(x=>!x.checked)){document.getElementById("workoutMsg").textContent="Önce hareketleri tamamla veya yapamadığın hareketi not et.";return}let d=getData(),key=document.getElementById("daySelect").value,week=new Date().toISOString().slice(0,10);let id=week+"-"+key;if(!d.completed.includes(id))d.completed.push(id);setData(d);document.getElementById("workoutMsg").textContent="Tebrikler! Antrenman kaydedildi. Dinlenmeyi unutma.";updateStats()}
function updateStats(){let d=getData(),latest=d.logs[d.logs.length-1],w=latest?.weight||88;document.getElementById("weightTop").textContent=w+" kg";document.getElementById("remaining").textContent=Math.max(0,+(w-80).toFixed(1))+" kg";let week=d.completed.filter(x=>{let dt=new Date(x.slice(0,10)),now=new Date();return (now-dt)<7*86400000}).length;document.getElementById("weekCount").textContent=Math.min(week,3)+" / 3 tamamlandı";document.getElementById("weekBar").style.width=Math.min(week/3*100,100)+"%";renderRecords()}
function saveLog(){let date=document.getElementById("logDate").value,weight=Number(document.getElementById("logWeight").value),waist=Number(document.getElementById("logWaist").value);if(!date||(!weight&&!waist)){alert("Tarih ve en az bir ölçüm gir.");return}let d=getData();d.logs.push({date,weight:weight||null,waist:waist||null});d.logs.sort((a,b)=>a.date.localeCompare(b.date));setData(d);updateStats();alert("Ölçüm kaydedildi.");}
function renderRecords(){let logs=getData().logs,el=document.getElementById("records");el.innerHTML=logs.length?logs.slice().reverse().map(x=>`<div class="record"><b>${x.date}</b><div class="muted">${x.weight?x.weight+" kg":""} ${x.waist?" · Bel: "+x.waist+" cm":""}</div></div>`).join(""):"Henüz kayıt yok."}
function getAdvice(){let f=document.getElementById("feeling").value,box=document.getElementById("advice"),msg={good:"Enerjin iyiyse planlanan antrenmanı uygula. Yine de ilk haftalarda hafif ağırlık ve kontrollü teknik öncelikli.",tired:"Bugün ağırlıkları azalt veya 15–20 dakika rahat yürüyüş ve hafif hareketlilik yap. Dinlenmek de programın parçasıdır.",sore:"Belirgin kas ağrısı varsa aynı kas grubunu zorlamadan dinlen veya hafif yürüyüş yap. Şiddetli ya da olağandışı ağrıyı normal kabul etme.",knee:"Dizini rahatsız eden hareketleri yapma; zıplama, squat ve otur-kalk yerine ağrısız üst vücut ve merkez bölge çalışmalarını seç. Ağrı sürerse sağlık uzmanına danış.",short:"15 dakikalık seçenek: 3 dakika ısınma, 2 tur duvar şınavı, hafif dambıl row, glute bridge ve bird dog. Ağrısız aralıkta çalış."};box.textContent=msg[f];box.classList.remove("hidden")}
document.getElementById("logDate").value=new Date().toISOString().slice(0,10);renderWorkout();updateStats();
if("serviceWorker" in navigator && location.protocol!=="file:"){navigator.serviceWorker.register("./sw.js").catch(()=>{});}

/* FitAsistan 1.1: set/rep logging, progress charts and local backup */
(function(){
 const oldGet=window.getData, oldSet=window.setData;
 window.getData=function(){
   let d=oldGet();
   d.sessions=d.sessions||[];
   d.logs=d.logs||[];
   d.completed=d.completed||[];
   return d;
 };
 window.setData=function(d){localStorage.setItem("fitasistan_v1",JSON.stringify(d));};
 const restUI=document.createElement("div");
 restUI.innerHTML=`<div class="timerbar"><div><b>Set arası dinlenme</b><div class="small" id="restHint">60 saniye önerilir</div></div><div class="row"><b id="restClock" style="font-size:22px">01:00</b><button class="btn secondary" id="restStart">Başlat</button></div></div>`;
 const exRoot=document.getElementById("exerciseList");
 if(exRoot) exRoot.after(restUI);
 let restInterval=null, restLeft=60;
 function paintRest(){document.getElementById("restClock").textContent=String(Math.floor(restLeft/60)).padStart(2,"0")+":"+String(restLeft%60).padStart(2,"0");}
 document.getElementById("restStart").addEventListener("click",()=>{
   if(restInterval){clearInterval(restInterval);restInterval=null;document.getElementById("restStart").textContent="Başlat";return;}
   document.getElementById("restStart").textContent="Durdur";
   restInterval=setInterval(()=>{restLeft--;paintRest();if(restLeft<=0){clearInterval(restInterval);restInterval=null;restLeft=60;paintRest();document.getElementById("restStart").textContent="Tekrar başlat";document.getElementById("restHint").textContent="Dinlenme tamamlandı.";navigator.vibrate?.(150);}},1000);
 });
 window.renderWorkout=function(){
   let key=document.getElementById("daySelect").value,w=workouts[key];
   document.getElementById("workoutName").textContent=w.name;
   const icons=["🏋️","💪","🪑","🌉","🧘","🚶"];
   document.getElementById("exerciseList").innerHTML=w.items.map((x,i)=>`
    <div class="exercise">
      <div class="art" style="font-size:34px;display:grid;place-items:center">${icons[i%icons.length]}</div>
      <div>
       <div class="row"><h3>${x[0]}</h3><span class="pill">${x[1]}</span></div>
       <p>${x[2]}</p><label>${x[3]}</label>
       <div class="exercise-controls">
        <div><label>Set</label><input type="number" min="1" max="5" value="2" class="setCount"></div>
        <div><label>Tekrar / süre</label><input type="text" value="${x[1].replace("2 × ","")}" class="repCount"></div>
        <div><label>Ağırlık (kg)</label><input type="number" min="0" step=".5" placeholder="0" class="loadCount"></div>
       </div>
       <div><input type="checkbox" style="width:auto;margin:8px 5px 0 0" class="done" aria-label="${x[0]} tamamlandı"><span class="small">Hareket tamamlandı</span></div>
      </div>
    </div>`).join("");
   document.getElementById("workoutMsg").textContent="";
 };
 window.completeWorkout=function(){
   let cards=[...document.querySelectorAll("#exerciseList .exercise")];
   let checks=[...document.querySelectorAll(".done")];
   if(checks.some(x=>!x.checked)){document.getElementById("workoutMsg").textContent="Lütfen tamamladığın hareketleri işaretle. Ağrı nedeniyle atladığın hareketi zorlamana gerek yok.";return;}
   let d=getData(),key=document.getElementById("daySelect").value,date=new Date().toISOString().slice(0,10);
   let session={date,key,name:workouts[key].name,items:cards.map((c,i)=>({name:workouts[key].items[i][0],sets:Number(c.querySelector(".setCount").value)||0,reps:c.querySelector(".repCount").value,kg:Number(c.querySelector(".loadCount").value)||0}))};
   d.sessions.push(session);let id=date+"-"+key;if(!d.completed.includes(id))d.completed.push(id);setData(d);
   document.getElementById("workoutMsg").textContent="Antrenman ve kullandığın ağırlıklar kaydedildi. Tebrikler!";
   updateStats();
 };
 // Extend progress view with SVG trend charts and backup controls.
 const progress=document.getElementById("progress");
 const chartCard=document.createElement("div");
 chartCard.className="card";chartCard.style.marginTop="12px";
 chartCard.innerHTML=`<h3>Gelişim grafikleri</h3><p class="muted">Kaydettiğin ölçümler burada tarih sırasıyla gösterilir.</p><b>Kilo (kg)</b><div id="weightChart"></div><b>Bel çevresi (cm)</b><div id="waistChart"></div>`;
 progress.appendChild(chartCard);
 const backup=document.createElement("div");backup.className="card";backup.style.marginTop="12px";
 backup.innerHTML=`<h3>Veri yedekleme</h3><p class="backup-note">Kilo, bel çevresi, tamamlanan antrenmanlar ve antrenman kayıtlarını JSON dosyası olarak dışa aktarabilir, daha sonra aynı dosyayı içe alabilirsin. Bu sürümde yedek cihazında oluşturulur; Google Drive otomatik senkronizasyonu henüz etkin değildir.</p><div class="actionrow"><button class="btn" id="exportBackup">Yedeği indir</button><button class="btn secondary" id="importBackup">Yedek yükle</button></div><input type="file" id="backupFile" accept=".json,application/json" hidden><p class="small" id="backupMsg"></p>`;
 progress.appendChild(backup);
 function makeChart(target,values,color){
   const el=document.getElementById(target);if(!values.length){el.innerHTML='<p class="small">Grafik için henüz yeterli ölçüm yok.</p>';return;}
   const W=320,H=130,p=24,nums=values.map(v=>v.value),min=Math.min(...nums)-1,max=Math.max(...nums)+1,span=max-min||1;
   const pts=values.map((v,i)=>({x:p+(values.length===1?0:i*(W-2*p)/(values.length-1)),y:H-p-(v.value-min)*(H-2*p)/span}));
   const line=pts.map((v,i)=>(i?'L':'M')+v.x.toFixed(1)+' '+v.y.toFixed(1)).join(' ');
   el.innerHTML=`<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Ölçüm gelişim grafiği"><path d="M${p} ${H-p}H${W-p}" stroke="#dce7e1" fill="none"/><path d="${line}" stroke="${color}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${pts.map(v=>`<circle cx="${v.x}" cy="${v.y}" r="4" fill="${color}"/>`).join("")}<text x="${p}" y="14" font-size="10" fill="#687a73">${max.toFixed(1)}</text><text x="${p}" y="${H-4}" font-size="10" fill="#687a73">${min.toFixed(1)}</text></svg><div class="small">${values.length} ölçüm · Son değer: ${nums.at(-1)} </div>`;
 }
 const oldRenderRecords=window.renderRecords;
 window.renderRecords=function(){
   oldRenderRecords();
   let logs=getData().logs;
   makeChart("weightChart",logs.filter(x=>x.weight).map(x=>({date:x.date,value:x.weight})),"#23856d");
   makeChart("waistChart",logs.filter(x=>x.waist).map(x=>({date:x.date,value:x.waist})),"#d18b3c");
 };
 document.getElementById("exportBackup").addEventListener("click",()=>{
   const blob=new Blob([JSON.stringify(getData(),null,2)],{type:"application/json"});
   const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="fitasistan-yedek-"+new Date().toISOString().slice(0,10)+".json";a.click();URL.revokeObjectURL(url);
   document.getElementById("backupMsg").textContent="Yedek dosyası oluşturuldu. Dosyalar uygulamasında saklayabilirsin.";
 });
 document.getElementById("importBackup").addEventListener("click",()=>document.getElementById("backupFile").click());
 document.getElementById("backupFile").addEventListener("change",async e=>{
   try{let file=e.target.files[0];if(!file)return;let d=JSON.parse(await file.text());if(!Array.isArray(d.logs)||!Array.isArray(d.completed))throw Error("Geçersiz yedek");d.sessions=d.sessions||[];setData(d);updateStats();document.getElementById("backupMsg").textContent="Yedek başarıyla yüklendi.";}
   catch(err){document.getElementById("backupMsg").textContent="Dosya okunamadı. Geçerli FitAsistan yedeği seç.";}
 });
 // Knee-safe adaptation option in coach.
 const feeling=document.getElementById("feeling");
 if(feeling){const opt=document.createElement("option");opt.value="knee";opt.textContent="Dizimde rahatsızlık var";if(![...feeling.options].some(o=>o.value==="knee"))feeling.appendChild(opt);}
 const prevAdvice=window.getAdvice;
 window.getAdvice=function(){
   const f=feeling.value;
   if(f==="knee"){const box=document.getElementById("advice");box.textContent="Bugün dizini rahatsız eden squat, otur-kalk ve yürüyüşü atla. Ağrısızsa oturarak üst vücut çalışmaları ve hafif merkez bölge egzersizleri seç. Ağrı sürer, artar veya şişlik olursa egzersizi bırakıp sağlık uzmanına danış.";box.classList.remove("hidden");return;}
   prevAdvice();
 };

  // FitAsistan 1.2: searchable exercise library and workout-to-detail links.
  const exerciseLibrary = [
   {id:"floor-press",name:"Yerde Dambıl Göğüs İtişi",muscle:"Göğüs",group:"Göğüs",equipment:"Dambıl",level:"Başlangıç",knee:"Diz dostu",image:"floor-press.webp",summary:"Yerde sırtüstü dambıl göğüs itişi.",steps:["Sırtüstü yat; dizleri rahatça bük ve ayak tabanlarını yere koy.","Dambılları göğüs hizasında, bilekler düz olacak şekilde tut.","Dirsekleri yere kontrollü yaklaştır; omuzları kulaklardan uzak tut.","Dambılları göğüs üzerinde kontrollü biçimde yukarı it."],cues:["Belini aşırı çukurlaştırma; doğal pozisyonunu koru.","Dambılları birbirine çarptırma ve dirsekleri kilitleme."],easy:"Daha hafif dambıl kullan veya önce ağırlıksız hareket yolunu öğren.",hard:"Tekrarları kontrollü yavaşlat; ağırlığı ancak teknik bozulmadan artır."},
   {id:"dumbbell-row",name:"Tek Kol Dambıl Sırt Çekişi",muscle:"Sırt",group:"Sırt",equipment:"Dambıl",level:"Başlangıç",knee:"Diz yükü düşük",image:"dumbbell-row.webp",summary:"Destek alarak tek kolla dambıl çekişi.",steps:["Bir elini sağlam ve sabit bir sehpaya veya desteğe koy.","Sırtını nötr tut; gövdeni kalçadan öne eğ.","Dambılı dirseğini geriye götürerek kalçana doğru çek.","Ağırlığı sallamadan yavaşça başlangıca indir; iki tarafı da çalıştır."],cues:["Omzunu kulağına çekme; gövdeni döndürme.","Dambılı momentumla savurma."],easy:"Daha hafif dambıl ve daha yüksek destek kullan.",hard:"Kontrollü duraklama ekle veya uygun ağırlıkla ilerle."},
   {id:"chair-sit-stand",name:"Yüksek sandalyeye otur-kalk",muscle:"Bacak",group:"Bacak",equipment:"Sandalye",level:"Başlangıç",knee:"Diz hassasiyetinde dikkat",image:"chair-sit-stand.webp",summary:"Kontrollü oturup kalkma; yalnızca ağrısız aralıkta.",steps:["Kaymayan, sağlam ve mümkünse yüksek bir sandalyeyi duvara dayayarak kullan.","Ayakları rahat ve dengeli yerleştir; gövdeyi hafifçe öne al.","Kalçayı geriye göndererek yavaşça sandalyeye yaklaş.","Ağrısızsa ayaklardan destek alarak kontrollü kalk."],cues:["Diz ağrısı oluşursa hareketi bırak; daha derine inmeye çalışma.","Dizlerin içeri çökmesine ve sandalyenin kaymasına izin verme."],easy:"Daha yüksek oturma yüzeyi ve ellerden destek kullan; ağrı varsa atla.",hard:"Yalnızca ağrısız ve dengeli ise elleri daha az kullan."},
   {id:"glute-bridge",name:"Kalça Köprüsü",muscle:"Kalça",group:"Kalça",equipment:"Mat",level:"Başlangıç",knee:"Diz açısı rahatsız etmiyorsa",image:"glute-bridge.webp",summary:"Sırtüstü pozisyonda kalça köprüsü.",steps:["Sırtüstü yat; dizleri bük, ayakları kalça genişliğinde yerleştir.","Karnını hafifçe sık ve belini aşırı çukurlaştırma.","Kalçanı sıkıştırarak leğen kemiğini kontrollü kaldır.","Omuz-kalça-diz hattı rahatça oluştuğunda kısa dur ve yavaşça in."],cues:["Yukarı çıkarken beli aşırı geriye bükme.","Dizlerde rahatsızlık varsa ayak konumunu zorlayarak değiştirme."],easy:"Daha küçük hareket aralığıyla başla.",hard:"Üst pozisyonda 2 saniye bekle veya tekrarları yavaşlat."},
   {id:"knee-plank",name:"Dizler yerde plank",muscle:"Karın ve gövde",group:"Karın ve gövde",equipment:"Mat",level:"Başlangıç",knee:"Diz üzerine basmak rahatsız ederse yapma",image:"knee-plank.webp",summary:"Dizler yerde ön kol plank pozisyonu.",steps:["Ön kolları yere, dirsekleri omuzların altına yerleştir.","Dizleri mat üzerinde tut; baştan dizlere kadar gövdeyi düz hizala.","Karnı ve kalçayı hafifçe sık; normal nefes alıp ver.","15–20 saniye kontrollü tut ve dinlen."],cues:["Belin çökmesine veya kalçanın çok yükselmesine izin verme.","Nefesini tutma; dizde rahatsızlık varsa dur."],easy:"10 saniyelik kısa tutuşlarla başla.",hard:"Süreyi küçük artışlarla uzat; form bozulursa bitir."},
   {id:"romanian-deadlift",name:"Dambılla Kalça Geriden Eğilme",muscle:"Bacak",group:"Bacak",equipment:"Dambıl",level:"Başlangıç",knee:"Hafif diz bükümü; ağrısız aralık",image:"romanian-deadlift.webp",summary:"Kalçayı geriye göndererek dambıl kalça menteşesi.",steps:["Ayakları kalça genişliğinde aç; dambılları uylukların önünde tut.","Dizleri hafifçe kır ve bu açıyı büyük ölçüde koru.","Kalçayı geriye gönderirken dambılları bacaklara yakın indir.","Arka bacaklarda gerilme hissedince kalçayı öne getirerek doğrul."],cues:["Belini yuvarlama; hareketi belden eğilerek yapma.","Dambılları vücuttan uzaklaştırma; dizleri kilitleme."],easy:"Ağırlıksız kalça geriye gönderme çalış.",hard:"Tekniğin sabit kaldığı ölçüde küçük ağırlık artışı yap."},
   {id:"wall-push-up",name:"Duvara şınav",muscle:"Göğüs",group:"Göğüs",equipment:"Sandalye",level:"Başlangıç",knee:"Diz dostu",image:"wall-push-up.webp",summary:"Duvara karşı eğimli şınav.",steps:["Duvara dön; elleri omuz hizasında ve omuz genişliğinde yerleştir.","Ayakları geriye al; baş, gövde ve kalça aynı çizgide olsun.","Dirsekleri kontrollü bükerek göğsü duvara yaklaştır.","Avuç içleriyle iterek başlangıca dön."],cues:["Belini çukurlaştırma; kalçayı geride bırakma.","Omuzları kulaklara doğru yükseltme."],easy:"Duvara daha yakın dur.",hard:"Ayakları biraz daha geriye al; yalnızca form korunuyorsa."},
   {id:"seated-shoulder-press",name:"Oturarak Dambıl Omuz İtişi",muscle:"Omuz",group:"Omuz",equipment:"Dambıl",level:"Başlangıç",knee:"Diz dostu",image:"seated-shoulder-press.webp",summary:"Sırt destekli oturarak omuz press.",steps:["Sırt destekli sandalyeye otur; ayakları yere dengeli bas.","Hafif dambılları omuz hizasında, bilekler düz tut.","Kaburgaları öne fırlatmadan dambılları kontrollü yukarı it.","Ağırlıkları yavaşça omuz hizasına indir."],cues:["Belini aşırı çukurlaştırma; başını öne uzatma.","Omuzda ağrı oluşturan aralığı zorlama."],easy:"Çok hafif ağırlık veya ağırlıksız tekrar kullan.",hard:"Tekniği koruyarak tekrar veya ağırlığı kademeli artır."},
   {id:"bird-dog",name:"Çapraz Kol ve Bacak Uzatma",muscle:"Karın ve gövde",group:"Karın ve gövde",equipment:"Mat",level:"Başlangıç",knee:"Diz üzerine basmak rahatsız ederse yapma",image:"bird-dog.webp",summary:"Dört ayak pozisyonunda karşı kol ve bacak uzatma.",steps:["Eller omuzların, dizler kalçaların altında olacak şekilde dört ayak pozisyonu al.","Karnı hafifçe sık; bel ve pelvisin dönmesini engelle.","Bir kolu öne, karşı bacağı geriye doğru uzat.","Kısa süre bekle, kontrollü dön ve taraf değiştir."],cues:["Belini çukurlaştırma veya gövdeyi yana döndürme.","Denge için hareket mesafesini küçültebilirsin."],easy:"Yalnızca kolu veya yalnızca bacağı uzat.",hard:"Uzatılmış pozisyonda 2–3 saniye bekle."},
   {id:"dead-bug",name:"Sırtüstü Çapraz Kol ve Bacak Uzatma",muscle:"Karın ve gövde",group:"Karın ve gövde",equipment:"Mat",level:"Başlangıç",knee:"Diz yükü düşük; ağrısız aralıkta",image:"dead-bug.webp",summary:"Sırtüstü karşı kol ve bacak uzatma.",steps:["Sırtüstü yat; kolları tavana kaldır, kalça ve dizleri rahatça 90 dereceye getir.","Karnı hafifçe sık; belin doğal pozisyonunu koru.","Bir kolu baş üstüne götürürken karşı bacağı kontrollü uzat.","Başlangıca dön ve diğer tarafla tekrarla."],cues:["Belin belirgin şekilde yerden ayrılıyorsa hareket mesafesini azalt.","Hızlanma; nefesini tutma."],easy:"Yalnızca topuğu yere dokundur veya tek kol hareketi yap.",hard:"Kol ve bacağı daha uzun mesafede, yine kontrollü uzat."}
,
{"id":"incline-wall-push","name":"Duvara Yakın Şınav","muscle":"Göğüs","group":"Göğüs","equipment":"Vücut ağırlığı","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"incline-wall-push.webp","emoji":"🏋️","summary":"Duvara karşı yapılan hafif itiş hareketi.","steps":["Duvara dön ve avuçlarını omuz hizasında yerleştir.","Ayaklarını duvara yaklaştır.","Dirseklerini bükerek gövdeni duvara yaklaştır.","Avuçlarınla iterek başlangıca dön."],"cues":["Belini çukurlaştırma.","Omuzlarını kulaklarına yükseltme."],"easy":"Duvara daha yakın dur.","hard":"Ayaklarını biraz geriye al; yalnızca rahat ve kontrollü kalıyorsa."},
{"id":"standing-calf-raise","name":"Ayakta Topuk Yükseltme","muscle":"Baldır","group":"Bacak","equipment":"Vücut ağırlığı","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"standing-calf-raise.webp","emoji":"🦵","summary":"Destek alarak baldır kaslarını çalıştırma.","steps":["Sağlam bir sandalyenin arkasından hafifçe destek al.","Ayaklarını kalça genişliğinde yerleştir.","Topuklarını yavaşça kaldır.","Kontrollü biçimde yere indir."],"cues":["Ayak bileklerini dışa veya içe devirmemeye çalış.","Denge bozulursa hareketi bırak."],"easy":"Daha küçük yükselme yap.","hard":"Üst noktada kısa süre bekle."},
{"id":"seated-knee-extension","name":"Oturarak Diz Açma","muscle":"Ön bacak","group":"Bacak","equipment":"Sandalye","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"seated-knee-extension.webp","emoji":"🦵","summary":"Sandalyede oturarak yapılan hafif diz açma hareketi.","steps":["Sırtın destekli biçimde sandalyeye otur.","Bir ayağını yerden kaldır.","Dizini ağrısız aralıkta yavaşça düzleştir.","Kontrollü biçimde başlangıca dön ve taraf değiştir."],"cues":["Dizi kilitleme.","Ağrı veya takılma olursa bırak."],"easy":"Daha küçük hareket aralığı kullan.","hard":"Tekrarları yavaşlat; ağırlık ekleme konusunda uzman görüşü al."},
{"id":"standing-hip-abduction","name":"Ayakta Yan Bacak Açma","muscle":"Kalça","group":"Kalça","equipment":"Vücut ağırlığı","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"standing-hip-abduction.webp","emoji":"🦵","summary":"Denge desteğiyle kalçanın yan kaslarını çalıştırma.","steps":["Sağlam bir sandalyeden destek al.","Gövdeni dik tut.","Bir bacağını yana doğru az miktarda aç.","Kalçanı döndürmeden yavaşça geri getir."],"cues":["Gövdeni yana yatırma.","Hareketi savurarak yapma."],"easy":"Daha küçük aralıkta uygula.","hard":"Üst noktada kısa süre bekle."},
{"id":"standing-hip-extension","name":"Ayakta Geri Bacak Uzatma","muscle":"Kalça","group":"Kalça","equipment":"Vücut ağırlığı","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"standing-hip-extension.webp","emoji":"🦵","summary":"Ayakta, bacağı geriye götürerek kalçayı çalıştırma.","steps":["Sandalyeden destek al ve dik dur.","Bir bacağını dizini bükmeden hafifçe geriye götür.","Kalça kasını sık.","Bacağını yavaşça başlangıca getir."],"cues":["Belini çukurlaştırma.","Bacağı çok yükseğe kaldırma."],"easy":"Daha küçük aralıkta yap.","hard":"Hareketi yavaşlat."},
{"id":"supported-hip-hinge","name":"Destekli Kalça Germe","muscle":"Arka bacak, kalça","group":"Bacak","equipment":"Sandalye","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"supported-hip-hinge.webp","emoji":"🦵","summary":"Ağırlıksız kalça geriye gönderme alıştırması.","steps":["Ellerini sağlam bir tezgâha koy.","Dizlerini hafifçe yumuşat.","Kalçanı geriye gönderirken gövdeni öne eğ.","Kalçanı öne getirerek dik dur."],"cues":["Belini yuvarlama.","Dizlerini derin bükme."],"easy":"Hareket mesafesini azalt.","hard":"Kontrollü tekrar sayısını artır."},
{"id":"dumbbell-biceps-curl","name":"Dambıl Ön Kol Bükme","muscle":"Kol","group":"Kol","equipment":"Dambıl","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"dumbbell-biceps-curl.webp","emoji":"🏋️","summary":"Dirsekleri gövde yanında tutarak dambıl kaldırma.","steps":["Dik dur veya sırt destekli otur.","Dambılları avuç içleri öne bakacak şekilde tut.","Dirsekleri gövdene yakın tutarak ağırlıkları kaldır.","Yavaşça başlangıca indir."],"cues":["Gövdeni sallama.","Dirsekleri öne taşıma."],"easy":"Tek dambılla veya daha hafif ağırlıkla yap.","hard":"İniş bölümünü yavaşlat."},
{"id":"hammer-curl","name":"Dambıl Çekiç Tutuşuyla Bükme","muscle":"Kol","group":"Kol","equipment":"Dambıl","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"hammer-curl.webp","emoji":"🏋️","summary":"Avuç içleri birbirine bakarken yapılan kol bükme.","steps":["Dambılları yanlarında, avuç içleri birbirine bakacak şekilde tut.","Dirsekleri gövdeye yakın sabitle.","Ağırlıkları omuzlara doğru kaldır.","Kontrollü biçimde indir."],"cues":["Bilekleri bükme.","Gövdeyle ivme verme."],"easy":"Tek kolu sırayla çalıştır.","hard":"İnişi yavaşlat."},
{"id":"seated-triceps-extension","name":"Oturarak Arka Kol Açma","muscle":"Arka kol","group":"Kol","equipment":"Dambıl","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"seated-triceps-extension.webp","emoji":"🏋️","summary":"Hafif dambılla oturarak arka kol çalışması.","steps":["Sırt destekli otur ve tek hafif dambılı iki elinle kavra.","Ağırlığı başının üzerinde, rahat aralıkta tut.","Dirsekleri sabit tutarak dambılı kontrollü indir.","Dirsekleri açarak başlangıca dön."],"cues":["Dirsekleri yana aşırı açma.","Omuzda rahatsızlık olursa bırak."],"easy":"Daha hafif ağırlık veya daha kısa hareket aralığı kullan.","hard":"Tekrarları yavaşlat."},
{"id":"seated-lateral-raise","name":"Oturarak Yana Omuz Açma","muscle":"Omuz","group":"Omuz","equipment":"Dambıl","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"seated-lateral-raise.webp","emoji":"🙆","summary":"Çok hafif dambıllarla omuzları yana açma.","steps":["Sırt destekli otur; çok hafif dambılları yanında tut.","Dirseklerini hafif bük.","Kollarını omuz hizasının altına kadar yana kaldır.","Yavaşça indir."],"cues":["Omuz ağrısına rağmen yükseltme.","Ağırlıkları savurma."],"easy":"Ağırlıksız veya daha küçük aralıkta uygula.","hard":"İnişi yavaşlat."},
{"id":"front-raise","name":"Dambıl Öne Kaldırma","muscle":"Omuz","group":"Omuz","equipment":"Dambıl","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"front-raise.webp","emoji":"🙆","summary":"Hafif ağırlıkla kolları öne kaldırma.","steps":["Dik dur ve çok hafif dambılları uyluk önünde tut.","Kollarını kontrollü biçimde öne kaldır.","Omuz hizasının altında dur.","Yavaşça indir."],"cues":["Belini geriye yatırma.","Omuzda ağrı varsa uygulama."],"easy":"Ağırlıksız dene.","hard":"Tekrarları yavaşlat."},
{"id":"seated-chest-squeeze","name":"Oturarak Avuç Sıkıştırma","muscle":"Göğüs","group":"Göğüs","equipment":"Vücut ağırlığı","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"seated-chest-squeeze.webp","emoji":"🏋️","summary":"Avuç içlerini birbirine bastırarak göğüs kaslarını etkinleştirme.","steps":["Sırt destekli otur.","Avuç içlerini göğüs önünde birleştir.","Ellerini birbirine 5 saniye bastır.","Gevşe ve tekrarla."],"cues":["Omuzlarını yukarı çekme.","Nefesini tutma."],"easy":"Daha hafif basınç uygula.","hard":"Bekleme süresini az miktarda uzat."},
{"id":"scapular-retraction","name":"Kürek Kemiklerini Yaklaştırma","muscle":"Sırt","group":"Sırt","equipment":"Vücut ağırlığı","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"scapular-retraction.webp","emoji":"🏋️","summary":"Dik duruşta kürek kemiklerini kontrollü yaklaştırma.","steps":["Dik otur veya ayakta dur.","Kollarını yanlarda rahat bırak.","Kürek kemiklerini hafifçe birbirine yaklaştır.","Kısa süre bekleyip gevşe."],"cues":["Omuzları kulaklara çekme.","Belini aşırı çukurlaştırma."],"easy":"Daha küçük sıkıştırma yap.","hard":"Bekleme süresini uzat."},
{"id":"seated-row-band","name":"Havlu ile Oturarak Çekiş","muscle":"Sırt","group":"Sırt","equipment":"Havlu","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"seated-row-band.webp","emoji":"🏋️","summary":"Havluya hafif gerilim vererek sırt kaslarını hissetme.","steps":["Dik otur ve havluyu iki ucundan tut.","Kollarını öne uzat.","Havluyu iki yana çeker gibi gererken dirsekleri geriye al.","Kontrollü biçimde gevşe."],"cues":["Omuzlarını yükseltme.","Hareketi ağrısız aralıkta tut."],"easy":"Daha az gerilim uygula.","hard":"Kısa bekleme ekle."},
{"id":"prone-w","name":"Yüzüstü W Açışı","muscle":"Sırt","group":"Sırt","equipment":"Mat","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"prone-w.webp","emoji":"🏋️","summary":"Yüzüstü pozisyonda kürek kemiği kontrolü.","steps":["Yüzüstü yat; alnının altına ince havlu koy.","Dirseklerini bükerek kollarını W şekline getir.","Omuzlarını kulaklardan uzak tutarak ellerini hafifçe kaldır.","Yavaşça indir."],"cues":["Belini aşırı çukurlaştırma.","Boynunu geriye kaldırma."],"easy":"Kolları kaldırmadan kürek kemiklerini yaklaştır.","hard":"Üst noktada kısa bekle."},
{"id":"cat-cow","name":"Kedi-Deve Omurga Hareketi","muscle":"Gövde hareketliliği","group":"Karın ve gövde","equipment":"Mat","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"cat-cow.webp","emoji":"🧘","summary":"Dört ayak pozisyonunda omurgayı nazikçe hareket ettirme.","steps":["Eller omuz, dizler kalça altında olacak şekilde pozisyon al.","Nefes verirken sırtını hafifçe yuvarla.","Nefes alırken göğsünü nazikçe öne aç.","Ağrısız aralıkta yavaşça tekrarla."],"cues":["Hareketi zorlayarak son noktaya götürme.","Bilek veya diz rahatsızsa pozisyonu değiştir veya bırak."],"easy":"Daha küçük hareket aralığı kullan.","hard":"Nefesle uyumlu yavaş tekrar yap."},
{"id":"supine-knee-fallout","name":"Sırtüstü Kontrollü Diz Açma","muscle":"Karın ve gövde","group":"Karın ve gövde","equipment":"Mat","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"supine-knee-fallout.webp","emoji":"🧘","summary":"Sırtüstü pozisyonda gövde sabitken dizi yana açma.","steps":["Sırtüstü yat; dizlerini bük ve ayaklarını yere koy.","Karnını hafifçe sık.","Bir dizini yana doğru az miktarda aç.","Pelvisi oynatmadan geri getir ve taraf değiştir."],"cues":["Belini döndürme.","Dizinde ağrı olursa hareketi bırak."],"easy":"Daha küçük aralık kullan.","hard":"Dönüş bölümünü yavaşlat."},
{"id":"heel-slide","name":"Topuk Kaydırma","muscle":"Karın ve gövde","group":"Karın ve gövde","equipment":"Mat","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"heel-slide.webp","emoji":"🧘","summary":"Sırtüstü yatarken topuğu kontrollü ileri kaydırma.","steps":["Sırtüstü yat; dizler bükülü olsun.","Karnını hafifçe sık.","Bir topuğu yerde kaydırarak bacağını uzat.","Kontrollü biçimde geri çek ve taraf değiştir."],"cues":["Belin pozisyonu belirgin değişiyorsa mesafeyi azalt.","Nefesini tutma."],"easy":"Topuğu kısa mesafe kaydır.","hard":"Uzatılmış konumda kısa bekle."},
{"id":"supine-march","name":"Sırtüstü Sırayla Diz Kaldırma","muscle":"Karın ve gövde","group":"Karın ve gövde","equipment":"Mat","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"supine-march.webp","emoji":"🧘","summary":"Sırtüstü pozisyonda sırayla ayak kaldırma.","steps":["Sırtüstü yat; dizler bükülü, ayaklar yerde olsun.","Karnını hafifçe sık.","Bir ayağını birkaç santimetre kaldır.","Yavaşça indirip diğer tarafla tekrarla."],"cues":["Pelvisin sallanmasına izin verme.","Bel rahatsız olursa dur."],"easy":"Ayağı daha az yükselt.","hard":"Hareketi yavaşlat."},
{"id":"side-lying-clam","name":"Yan Yatarak Diz Açma","muscle":"Kalça","group":"Kalça","equipment":"Mat","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"side-lying-clam.webp","emoji":"🦵","summary":"Yan yatışta kalçanın yan kaslarını çalıştırma.","steps":["Yan yat; dizlerini bük ve ayaklarını üst üste koy.","Kalçalarını üst üste hizala.","Ayaklar birleşik kalırken üstteki dizi aç.","Kontrollü biçimde kapat."],"cues":["Pelvisi geriye yuvarlama.","Hareketi küçük ve kontrollü tut."],"easy":"Daha küçük aralık kullan.","hard":"Üstte kısa süre bekle."},
{"id":"side-lying-leg-raise","name":"Yan Yatarak Bacak Kaldırma","muscle":"Kalça","group":"Kalça","equipment":"Mat","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"side-lying-leg-raise.webp","emoji":"🦵","summary":"Yan yatışta üstteki bacağı kontrollü kaldırma.","steps":["Yan yat ve alt kolunla başını destekle.","Üstteki bacağını düz tutarak hafifçe kaldır.","Ayak parmaklarını öne bakar konumda tut.","Yavaşça indir."],"cues":["Bacağını çok yükseğe kaldırma.","Gövdeni geriye yuvarlama."],"easy":"Daha küçük yükselme yap.","hard":"Üst noktada kısa bekle."},
{"id":"glute-squeeze","name":"Kalça Kaslarını Sıkma","muscle":"Kalça","group":"Kalça","equipment":"Vücut ağırlığı","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"glute-squeeze.webp","emoji":"🦵","summary":"Ayakta veya oturarak kalça kaslarını etkinleştirme.","steps":["Rahat biçimde otur veya ayakta dur.","Kalça kaslarını nazikçe sık.","3–5 saniye tut.","Gevşe ve tekrarla."],"cues":["Belini sıkıştırarak geriye yaslanma.","Nefesini tutma."],"easy":"Daha kısa süre sık.","hard":"Bekleme süresini artır."},
{"id":"seated-march","name":"Oturarak Sırayla Diz Kaldırma","muscle":"Kalça","group":"Kalça","equipment":"Sandalye","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"seated-march.webp","emoji":"🦵","summary":"Sandalyede otururken sırayla diz kaldırma.","steps":["Sırtın destekli biçimde sandalyeye otur.","Ayaklarını yere bas.","Bir dizini rahatça kaldırıp indir.","Diğer tarafla tekrarla."],"cues":["Gövdeni geriye savurma.","Kalça veya diz ağrısı olursa bırak."],"easy":"Daha az yükselt.","hard":"Rahat tempoda süreyi artır."},
{"id":"ankle-pumps","name":"Ayak Bileği Pompalama","muscle":"Baldır","group":"Bacak","equipment":"Vücut ağırlığı","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"ankle-pumps.webp","emoji":"🦵","summary":"Otururken ayak bileklerini hareket ettirme.","steps":["Sandalyeye otur ve ayaklarını yere koy.","Parmak uçlarını kendine doğru çek.","Ardından ayağını nazikçe ileri uzat.","Akıcı biçimde tekrarla."],"cues":["Hareketi zorlayarak yapma.","Kramp olursa ara ver."],"easy":"Daha küçük aralıkta uygula.","hard":"Rahat tempoda tekrar sayısını artır."},
{"id":"seated-torso-rotation","name":"Oturarak Gövde Döndürme","muscle":"Gövde hareketliliği","group":"Karın ve gövde","equipment":"Sandalye","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"seated-torso-rotation.webp","emoji":"🧘","summary":"Dik oturuşta küçük ve kontrollü gövde dönüşü.","steps":["Sırtın dik olacak şekilde sandalyeye otur.","Kollarını göğsünde rahatça birleştir.","Gövdeni küçük bir açıyla sağa çevir.","Ortaya dön ve sola tekrarla."],"cues":["Dizlerini ve kalçanı sabit tut.","Bel ağrısı olursa bırak."],"easy":"Daha küçük açı kullan.","hard":"Hareketi nefesle yavaşlat."},
{"id":"standing-balance","name":"Destekli Tek Ayak Denge","muscle":"Denge","group":"Bacak","equipment":"Sandalye","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"standing-balance.webp","emoji":"🦵","summary":"Sağlam destek yanında kısa süreli denge çalışması.","steps":["Sağlam bir tezgâh veya sandalyenin yanında dur.","Bir elinle destek al.","Bir ayağını yerden çok az kaldır.","Dengeni koruyabildiğin kısa süre bekle ve değiştir."],"cues":["Desteksiz deneme yapma.","Baş dönmesi veya güvensizlikte bırak."],"easy":"Ayağının parmak uçlarını yerde tut.","hard":"Destek elini azaltma kararını aceleye getirme."},
{"id":"wall-slide","name":"Duvara Yaslanarak Kol Kaydırma","muscle":"Omuz","group":"Omuz","equipment":"Duvar","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"wall-slide.webp","emoji":"🙆","summary":"Duvara yaslanarak omuz hareketliliği çalışması.","steps":["Sırtını duvara rahatça yasla.","Dirseklerini büküp kollarını duvara yerleştir; rahat ettiği kadar.","Kollarını yavaşça yukarı kaydır.","Kontrollü biçimde aşağı indir."],"cues":["Belini duvardan zorla bastırma.","Omuz sıkışması hissedersen aralığı küçült."],"easy":"Daha küçük ve rahat hareket aralığında uygula.","hard":"Tekniği bozmadan, ağrısız aralıkta küçük ilerleme yap."},
{"id":"wrist-circles","name":"Bilek Daireleri","muscle":"Hareketlilik","group":"Kol","equipment":"Vücut ağırlığı","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"wrist-circles.webp","emoji":"🏋️","summary":"Bilekleri nazikçe dairesel hareket ettirme.","steps":["Kollarını rahatça öne uzat.","Ellerini gevşet.","Bileklerini küçük dairelerle döndür.","Yön değiştir."],"cues":["Ağrıya rağmen devam etme.","Hareketi küçük tut."],"easy":"Daha küçük daireler çiz.","hard":"Rahat tempoda kısa süre uygula."},
{"id":"shoulder-circles","name":"Omuz Çevirme","muscle":"Hareketlilik","group":"Omuz","equipment":"Vücut ağırlığı","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"shoulder-circles.webp","emoji":"🙆","summary":"Omuzları kontrollü dairesel hareket ettirme.","steps":["Dik otur veya ayakta dur.","Omuzlarını yavaşça öne-yukarı-arkaya çevir.","Birkaç tekrar sonra yön değiştir.","Nefesini doğal tut."],"cues":["Omuzları sertçe savurma.","Ağrı varsa hareketi bırak."],"easy":"Daha küçük ve rahat hareket aralığında uygula.","hard":"Tekniği bozmadan, ağrısız aralıkta küçük ilerleme yap."},
{"id":"neck-turn","name":"Nazik Boyun Çevirme","muscle":"Hareketlilik","group":"Boyun","equipment":"Vücut ağırlığı","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"neck-turn.webp","emoji":"🙆","summary":"Boynu ağrısız aralıkta sağa ve sola çevirme.","steps":["Dik ve rahat otur.","Başını yavaşça sağa çevir.","Ortaya dön.","Aynı hareketi sola yap."],"cues":["Başını geriye düşürme.","Baş dönmesi veya ağrı olursa dur."],"easy":"Daha küçük ve rahat hareket aralığında uygula.","hard":"Tekniği bozmadan, ağrısız aralıkta küçük ilerleme yap."},
{"id":"standing-march","name":"Ayakta Hafif Yerinde Yürüme","muscle":"Dayanıklılık","group":"Bacak","equipment":"Vücut ağırlığı","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"standing-march.webp","emoji":"🦵","summary":"Zıplamadan, rahat tempoda yerinde adımlama.","steps":["Dik dur; gerekirse sağlam bir yerden destek al.","Bir ayağını hafifçe kaldırıp indir.","Diğer ayakla sırayla devam et.","Konuşabilecek rahat tempoyu koru."],"cues":["Dizini yüksek kaldırmak zorunda değilsin.","Ağrı veya baş dönmesinde dur."],"easy":"Daha küçük ve rahat hareket aralığında uygula.","hard":"Tekniği bozmadan, ağrısız aralıkta küçük ilerleme yap."},
{"id":"step-touch","name":"Yanlara Hafif Adım","muscle":"Dayanıklılık","group":"Bacak","equipment":"Vücut ağırlığı","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"step-touch.webp","emoji":"🦵","summary":"Zıplamadan sağa ve sola küçük adımlar.","steps":["Ayaklarını rahat genişlikte aç.","Bir yana küçük adım at.","Diğer ayağını yanına yaklaştır.","Yön değiştirerek devam et."],"cues":["Zıplama ekleme.","Diz rahatsız olursa adım genişliğini azalt."],"easy":"Daha küçük ve rahat hareket aralığında uygula.","hard":"Tekniği bozmadan, ağrısız aralıkta küçük ilerleme yap."},
{"id":"seated-breathing","name":"Otururken Kontrollü Nefes","muscle":"Nefes","group":"Karın ve gövde","equipment":"Sandalye","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"seated-breathing.webp","emoji":"🧘","summary":"Antrenman öncesi veya sonrası sakin nefes çalışması.","steps":["Sırtın destekli biçimde otur.","Burnundan rahatça nefes al.","Nefesi zorlamadan yavaşça ver.","Birkaç döngü boyunca sürdür."],"cues":["Nefesi tutma veya zorla derinleştirme.","Baş dönmesi olursa normal nefese dön."],"easy":"Daha küçük ve rahat hareket aralığında uygula.","hard":"Tekniği bozmadan, ağrısız aralıkta küçük ilerleme yap."},
{"id":"wall-lean-calf-stretch","name":"Duvara Yaslanarak Baldır Esnetme","muscle":"Esneme","group":"Bacak","equipment":"Duvar","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"wall-lean-calf-stretch.webp","emoji":"🦵","summary":"Baldır arkasında hafif gerilme oluşturma.","steps":["Duvara dön ve ellerini duvara koy.","Bir ayağını geriye al; topuğu yerde tut.","Öndeki dizi hafifçe bük.","Arka baldırda hafif gerilme hissedince bırakmadan nefes al."],"cues":["Tekniği bozmadan, ağrısız aralıkta küçük ilerleme yap."],"easy":"Daha küçük ve rahat hareket aralığında uygula.","hard":"Tekniği bozmadan, ağrısız aralıkta küçük ilerleme yap."},
{"id":"seated-hamstring-stretch","name":"Oturarak Arka Bacak Esnetme","muscle":"Esneme","group":"Bacak","equipment":"Sandalye","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"seated-hamstring-stretch.webp","emoji":"🦵","summary":"Sandalyede oturarak arka bacakta hafif esneme.","steps":["Sandalyenin ön kısmına otur.","Bir bacağını öne uzat; topuk yerde olsun.","Sırtını uzun tutarak kalçadan hafifçe öne eğil.","Hafif gerilmede dur ve taraf değiştir."],"cues":["Tekniği bozmadan, ağrısız aralıkta küçük ilerleme yap."],"easy":"Daha küçük ve rahat hareket aralığında uygula.","hard":"Tekniği bozmadan, ağrısız aralıkta küçük ilerleme yap."},
{"id":"chest-opener","name":"Göğüs Açma Esnetmesi","muscle":"Esneme","group":"Göğüs","equipment":"Vücut ağırlığı","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"chest-opener.webp","emoji":"🏋️","summary":"Omuzları zorlamadan göğüs önünü açma.","steps":["Dik otur veya ayakta dur.","Ellerini arkanda rahatça birleştir veya kolları yana aç.","Göğsünü nazikçe öne aç.","Rahat nefes alarak bırak."],"cues":["Tekniği bozmadan, ağrısız aralıkta küçük ilerleme yap."],"easy":"Daha küçük ve rahat hareket aralığında uygula.","hard":"Tekniği bozmadan, ağrısız aralıkta küçük ilerleme yap."},
{"id":"seated-figure-four","name":"Oturarak Kalça Esnetme","muscle":"Esneme","group":"Kalça","equipment":"Sandalye","level":"Başlangıç","knee":"Ağrısız aralıkta uygula; rahatsızlıkta bırak","image":"seated-figure-four.webp","emoji":"🦵","summary":"Kalçayı zorlamadan oturarak esnetme.","steps":["Sırtın destekli biçimde otur.","Bir ayak bileğini diğer bacağın üzerine yalnızca rahat ediyorsa yerleştir.","Sırtını uzun tut.","Kalçada hafif gerilme hissinde bekle ve taraf değiştir."],"cues":["Tekniği bozmadan, ağrısız aralıkta küçük ilerleme yap."],"easy":"Daha küçük ve rahat hareket aralığında uygula.","hard":"Tekniği bozmadan, ağrısız aralıkta küçük ilerleme yap."}
  ];
  const libGrid=document.getElementById("libraryGrid");
  function renderLibrary(items=exerciseLibrary){
   if(!libGrid)return;
   libGrid.innerHTML=items.length?items.map(e=>`<button class="library-card" type="button" onclick="showExerciseDetail('${e.id}')">${e.image ? `<img src="egzersizler/${e.image}" alt="${e.name} hareket görseli" loading="lazy">` : `<span class="art-placeholder" aria-hidden="true">${e.emoji||"💪"}</span>`}<span><b>${e.name}</b><p>${e.summary}</p><span class="pill">${e.group} · ${e.level}</span></span></button>`).join(""):'<div class="card muted">Bu filtrelerle eşleşen hareket bulunamadı.</div>';
  }
  window.filterLibrary=function(){
   const q=(document.getElementById("exerciseSearch")?.value||"").toLocaleLowerCase("tr");
   const muscle=document.getElementById("muscleFilter")?.value||"",equipment=document.getElementById("equipmentFilter")?.value||"";
   renderLibrary(exerciseLibrary.filter(e=>(!muscle||e.group===muscle)&&(!equipment||e.equipment===equipment)&&(!q||(e.name+" "+e.summary+" "+e.muscle).toLocaleLowerCase("tr").includes(q))));
  };
  window.showExerciseDetail=function(id){
   const e=exerciseLibrary.find(x=>x.id===id),box=document.getElementById("exerciseDetail");if(!e||!box)return;
   box.innerHTML=`<div class="row"><h3>${e.name}</h3><button class="btn secondary" type="button" onclick="document.getElementById('exerciseDetail').classList.add('hidden')">Kapat</button></div>${e.image ? `<img src="egzersizler/${e.image}" alt="${e.name} hareket anlatımı">` : `<div class="art-placeholder" style="width:100%;height:130px;font-size:48px" aria-hidden="true">${e.emoji||"💪"}</div>`}<p class="muted">${e.summary}</p><div class="detail-columns"><div><span class="small">Kas grubu</span><br><b>${e.muscle}</b></div><div><span class="small">Ekipman</span><br><b>${e.equipment}</b></div><div><span class="small">Seviye</span><br><b>${e.level}</b></div><div><span class="small">Diz notu</span><br><b>${e.knee}</b></div></div><h3 style="margin-top:14px">Nasıl yapılır?</h3><ol>${e.steps.map(x=>`<li>${x}</li>`).join("")}</ol><h3>Dikkat et</h3><ul>${e.cues.map(x=>`<li>${x}</li>`).join("")}</ul><h3>Kolaylaştırma / ilerletme</h3><p><b>Kolay:</b> ${e.easy}</p><p><b>İlerletme:</b> ${e.hard}</p>`;
   box.classList.remove("hidden");box.scrollIntoView({behavior:"smooth",block:"start"});
  };
  renderLibrary();
  // Add a direct technique link to each matching movement in the workout list.
  const originalRenderWorkout = window.renderWorkout;
  // 1.4: önceki performansı göster ve antrenman geçmişini listele.
  function latestSessionForDay(day){
   return getData().sessions.filter(s=>s.key===day).sort((a,b)=>(b.date||"").localeCompare(a.date||""))[0]||null;
  }
  function renderWorkoutWithHistory(){
   originalRenderWorkout();
   const day=document.getElementById("daySelect").value;
   const previous=latestSessionForDay(day);
   document.querySelectorAll("#exerciseList .exercise").forEach((card,index)=>{
    const title=card.querySelector("h3")?.textContent||"";
    const match=exerciseLibrary.find(e=>e.name.toLocaleLowerCase("tr")===title.toLocaleLowerCase("tr"));
    const prior=previous?.items?.find(item=>item.name===title);
    const controls=card.querySelector(".exercise-controls");
    if(prior && controls){
     const set=controls.querySelector(".setCount"),rep=controls.querySelector(".repCount"),kg=controls.querySelector(".loadCount");
     if(set && prior.sets)set.value=prior.sets;
     if(rep && prior.reps)rep.value=prior.reps;
     if(kg && prior.kg)kg.value=prior.kg;
    }
    const note=document.createElement("p");note.className="small previous-performance";
    note.style.margin="7px 0 0";
    note.textContent=prior?`Önceki: ${prior.sets||"—"} set × ${prior.reps||"—"} · ${prior.kg||0} kg (${previous.date})`:
      "Önceki kayıt bulunmuyor; ilk çalışman olacak.";
    controls?.after(note);
    if(match){
     const btn=document.createElement("button");btn.className="btn secondary library-open";btn.type="button";btn.textContent="Hareketi incele";btn.addEventListener("click",()=>{showTab("library");showExerciseDetail(match.id);});
     note.after(btn);
    }
   });
  }
  window.renderWorkout=renderWorkoutWithHistory;

  const historyCard=document.createElement("div");
  historyCard.className="card";historyCard.style.marginTop="12px";
  historyCard.innerHTML='<h3>Antrenman geçmişi</h3><p class="muted">Tamamladığın antrenmanlar ve kullandığın ağırlıklar burada görünür.</p><div id="sessionHistory"></div>';
  document.getElementById("progress").appendChild(historyCard);
  function renderSessionHistory(){
   const target=document.getElementById("sessionHistory");if(!target)return;
   const sessions=getData().sessions.slice().sort((a,b)=>(b.date||"").localeCompare(a.date||""));
   target.replaceChildren();
   if(!sessions.length){const empty=document.createElement("p");empty.className="small";empty.textContent="Henüz tamamlanmış antrenman yok.";target.appendChild(empty);return;}
   sessions.slice(0,30).forEach(session=>{
    const item=document.createElement("div");item.className="record";
    const heading=document.createElement("b");heading.textContent=`${session.date||"Tarih yok"} · ${session.name||("Antrenman "+(session.key||""))}`;item.appendChild(heading);
    (session.items||[]).forEach(ex=>{
     const line=document.createElement("div");line.className="muted";
     line.textContent=`${ex.name}: ${ex.sets||"—"} set × ${ex.reps||"—"} · ${ex.kg||0} kg`;
     item.appendChild(line);
    });
    target.appendChild(item);
   });
   if(sessions.length>30){const more=document.createElement("p");more.className="small";more.textContent=`Son 30 antrenman gösteriliyor. Toplam kayıt: ${sessions.length}.`;target.appendChild(more);}
  }
  const priorRenderRecords=window.renderRecords;
  window.renderRecords=function(){priorRenderRecords();renderSessionHistory();};

 window.renderWorkout();
 window.renderRecords();
})();
