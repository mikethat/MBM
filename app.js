const $=s=>document.querySelector(s), D=DATA;
const HARI=["Ahad","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
const wib=()=>new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Jakarta"}));
const esc=t=>String(t).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const h=wib().getDay(), rp=n=>n.toLocaleString("id-ID");

$("#today").innerHTML=`<div><h3>Ba'da Subuh</h3>${D.subuh[h]}</div>`+(D.maghrib[h]?`<div><h3>Ba'da Maghrib</h3>${D.maghrib[h]}</div>`:"");
$("#week").innerHTML="<tr><th>Hari</th><th>Ba'da Subuh</th><th>Ba'da Maghrib</th></tr>"+[1,2,3,4,5,6,0].map(i=>`<tr class="${i===h?"now":""}"><th>${HARI[i]}</th><td>${D.subuh[i]}</td><td>${D.maghrib[i]||"-"}</td></tr>`).join("");
const total=D.porsi.reduce((a,p)=>a+p[2],0);
$("#porsi").innerHTML=D.porsi.map(p=>`<tr><td>${p[0]}<br><small>${p[1]}</small></td><td>${rp(p[2])} porsi</td></tr>`).join("")+`<tr><th>Total</th><th>${rp(total)} porsi<br><small>± Rp${rp(total*D.hargaPorsi)} (Rp${rp(D.hargaPorsi)}/porsi)</small></th></tr>`;
$("#kc").textContent=D.kencleng;$("#watxt").textContent=D.waTampil;
document.querySelectorAll("[data-wa]").forEach(a=>a.href=`https://wa.me/${D.wa}?text=${encodeURIComponent(a.dataset.wa)}`);
if(D.foto){$("#beranda").style.background=`linear-gradient(90deg,#003b75e6,#003b7566),url("${D.foto}") center/cover`}
if(D.foto){$("#beranda").classList.add("berfoto")}
if(D.qris){$("#qris").src=D.qris;$("#qris").hidden=false}
if(D.berita.length){$("#berita").hidden=false;$('nav a[href="#berita"]').hidden=false;$("#news").innerHTML=D.berita.map(b=>`<article>${b.foto?`<img loading="lazy" src="${esc(b.foto)}" alt="">`:""}<h3>${esc(b.judul)}</h3><small>${esc(b.tanggal)}</small><p>${esc(b.isi)}</p><a href="https://wa.me/?text=${encodeURIComponent(b.judul+" "+location.href)}">Bagikan ke WhatsApp</a></article>`).join("")}
if(D.galeri.length){$("#galeri").hidden=false;$("#gal").innerHTML=D.galeri.map(g=>`<figure><img loading="lazy" src="${esc(g.foto)}" alt="${esc(g.ket)}"><figcaption>${esc(g.ket)}</figcaption></figure>`).join("")}

$("#menu").onclick=e=>e.target.setAttribute("aria-expanded",$("#nav").classList.toggle("open"));
$("#nav").onclick=()=>{$("#nav").classList.remove("open");$("#menu").setAttribute("aria-expanded",false)};
$("#salin").onclick=async()=>{try{await navigator.clipboard.writeText($("#norek").textContent);$("#status").textContent="Nomor rekening tersalin."}catch{$("#status").textContent="Gagal menyalin. Tekan lama nomor di atas untuk menyalin."}};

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
