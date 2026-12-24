const $=s=>document.querySelector(s), D=DATA;
const HARI=["Ahad","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
const wib=()=>new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Jakarta"}));
const esc=t=>String(t).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const h=wib().getDay(), rp=n=>n.toLocaleString("id-ID");

$("#week").innerHTML="<tr><th>Hari</th><th>Ba'da Subuh</th><th>Ba'da Maghrib</th></tr>"+[1,2,3,4,5,6,0].map(i=>`<tr class="${i===h?"now":""}"><th>${HARI[i]}</th><td>${D.subuh[i]}</td><td>${D.maghrib[i]||"-"}</td></tr>`).join("");
const total=D.porsi.reduce((a,p)=>a+p[2],0);
$("#porsi").innerHTML=D.porsi.map(p=>`<tr><td>${p[0]}<br><small>${p[1]}</small></td><td>${rp(p[2])} porsi</td></tr>`).join("")+`<tr><th>Total</th><th>${rp(total)} porsi<br><small>± Rp${rp(total*D.hargaPorsi)} (Rp${rp(D.hargaPorsi)}/porsi)</small></th></tr>`;
$("#kc").textContent=D.kencleng;$("#watxt").textContent=D.waTampil;
document.querySelectorAll("[data-wa]").forEach(a=>a.href=`https://wa.me/${D.wa}?text=${encodeURIComponent(a.dataset.wa)}`);
const BLN=d=>d.toLocaleDateString("id-ID",{month:"short"});
let ag="";
for(let i=0;i<5;i++){const d=wib();d.setDate(d.getDate()+i);const x=d.getDay();
 for(const [w,n] of [["Ba'da Subuh",D.subuh[x]],["Ba'da Maghrib",D.maghrib[x]]]) if(n) ag+=`<article class="ag"><time><b>${d.getDate()}</b>${BLN(d)}</time><div><small>${HARI[x]}, ${w}${i?"":" (hari ini)"}</small><h3>${n}</h3></div></article>`}
$("#agenda").innerHTML=ag;
$("#target").innerHTML=D.donasi.filter(p=>p.terkumpul!==null&&p.target).map(p=>{const v=Math.min(100,Math.round(p.terkumpul/p.target*100));return`<p>${esc(p.nama)}: ${v}%<progress max="100" value="${v}"></progress><small>Terkumpul Rp${rp(p.terkumpul)} dari Rp${rp(p.target)} (${esc(p.per)})</small></p>`}).join("");
if(D.qris){$("#qris").src=D.qris;$("#qris").hidden=false}
if(D.berita.length)$("#berita").hidden=false,$("#news").innerHTML=D.berita.map(b=>`<article class="ag">${b.foto?`<img src="${esc(b.foto)}" alt="">`:""}<div><small>${esc(b.tanggal)}</small><h3>${esc(b.judul)}</h3><p>${esc(b.isi)}</p></div></article>`).join("");
if(D.galeri.length)$("#galeri").hidden=false,$("#gal").innerHTML=D.galeri.map(g=>`<figure><img src="${esc(g.foto)}" alt="${esc(g.ket)}"><figcaption>${esc(g.ket)}</figcaption></figure>`).join("");
document.querySelectorAll(".prog").forEach(b=>b.onclick=()=>{const {t,d}=b.dataset;$("#dlg h3").textContent=t;$("#dlg p").textContent=d;$("#tanya").href=`https://wa.me/${D.wa}?text=${encodeURIComponent("Assalamu'alaikum, saya ingin bertanya tentang "+t+".")}`;$("#dlg").showModal()});
$("#salin").onclick=async()=>{try{await navigator.clipboard.writeText($("#norek").textContent);$("#status").textContent="Nomor rekening tersalin."}catch{$("#status").textContent="Gagal menyalin. Tekan lama nomor untuk menyalin."}};
const NAMA={Fajr:"Subuh",Sunrise:"Terbit",Dhuhr:"Dzuhur",Asr:"Ashar",Maghrib:"Maghrib",Isha:"Isya"};
async function shalat(){
  const n=wib(), tg=`${n.getDate()}-${n.getMonth()+1}-${n.getFullYear()}`;
  try{
    const r=await fetch(`https://api.aladhan.com/v1/timings/${tg}?latitude=-7.8651&longitude=111.4696&method=20&timezonestring=Asia/Jakarta`);
    const {data}=await r.json();
    const list=Object.keys(NAMA).map(k=>{const [j,m]=data.timings[k].split(":").map(Number);const t=j*60+m+D.koreksiShalat[k];return{k,t,s:String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")}});
    const hj=data.date.hijri;
    $("#tgl").textContent=n.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"})+`, ${hj.day} ${hj.month.en} ${hj.year} H`;
    const tick=()=>{const w=wib(),now=w.getHours()*60+w.getMinutes();const nx=list.find(x=>x.k!=="Sunrise"&&x.t>now)||list[0];
      $("#next").textContent=`Berikutnya: ${NAMA[nx.k]} pukul ${nx.s}`;
      $("#shalat").innerHTML=list.map(x=>`<div class="${x===nx?"on":""}"><dt>${NAMA[x.k]}</dt><dd>${x.s}</dd></div>`).join("")};
    tick();setInterval(tick,30000);
  }catch{$("#next").textContent="Jadwal shalat belum bisa dimuat. Muat ulang halaman saat internet tersambung."}
}
shalat();
