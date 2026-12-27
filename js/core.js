const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const kb=n=>n>=1048576?(n/1048576).toFixed(2)+" MB":Math.round(n/1024)+" KB";
const SEMUA=["kompres","pasfoto","format","bg","pdf","potong","gabung","kecilpdf","ocr","ttd"];
const VIEW=["beranda","foto","dokumen"];

/* Navigasi lewat #hash supaya tombol Kembali di HP tidak keluar aplikasi */
function tampil(){
 const h=location.hash.slice(1),nama=SEMUA.includes(h)||VIEW.includes(h)?h:"beranda";
 SEMUA.forEach(t=>$("#tab-"+t).hidden=t!==nama);
 $("#beranda").hidden=nama!=="beranda";
 $("#view-foto").hidden=nama!=="foto";
 $("#view-dokumen").hidden=nama!=="dokumen";
 $$("[data-strip]").forEach(x=>x.classList.toggle("aktif",x.dataset.strip===nama));
 window.scrollTo(0,0);
}
function buka(nama){if(location.hash.slice(1)!==nama)history.pushState({dalam:true},"","#"+nama);tampil()}
window.addEventListener("popstate",tampil);
$$("[data-buka]").forEach(b=>b.onclick=()=>buka(b.dataset.buka));
$$("[data-strip]").forEach(b=>b.onclick=()=>buka(b.dataset.strip));
$$("[data-kembali]").forEach(b=>b.onclick=()=>history.state&&history.state.dalam?history.back():buka("beranda"));
tampil();

function chips(id){const el=$(id);el.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;[...el.children].forEach(x=>x.classList.toggle("aktif",x===b))});return()=>el.querySelector(".aktif")}
const target=chips("#targetChips"), ukuran=chips("#ukuranChips"), latar=chips("#latarChips"), fmt=chips("#formatChips");
function muatScript(src){return new Promise((res,rej)=>{const s=document.createElement("script");s.src=src;s.onload=res;s.onerror=()=>{s.remove();rej(new Error("gagal memuat"))};document.head.append(s)})}
/* HEIC iPhone diubah ke JPG dulu, dipakai semua alat foto */
async function siapkan(file){
 if(!/heic|heif/i.test(file.type)&&!/\.(heic|heif)$/i.test(file.name))return file;
 if(!window.heic2any)await muatScript("https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js");
 const blob=await heic2any({blob:file,toType:"image/jpeg",quality:.92});
 return new File([Array.isArray(blob)?blob[0]:blob],file.name.replace(/\.(heic|heif)$/i,".jpg"),{type:"image/jpeg"});
}
async function muat(file){
 const url=URL.createObjectURL(await siapkan(file));
 return new Promise((res,rej)=>{const img=new Image();img.onload=()=>res(img);img.onerror=rej;img.src=url});
}
function canvasBlob(c,type,q){return new Promise(r=>c.toBlob(r,type,q))}
function gambar(img,w,h,bg){const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");if(bg){x.fillStyle=bg;x.fillRect(0,0,w,h)}x.drawImage(img,0,0,w,h);return c}
function unduh(blob,nama){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=nama;a.click()}
const GAGAL_FOTO="Foto ini tidak bisa dibuka. Coba foto lain (JPG atau PNG).";
function pesan(el,teks){let p=el.querySelector(".salahfile");if(!p){p=document.createElement("p");p.className="info salahfile";el.querySelector(".drop").after(p)}p.textContent=teks}
/* Daftar file yang bisa ditambah dan dibuang satu-satu */
function daftarFile(input,list,berubah){
 let isi=[];
 const gambarUlang=()=>{
  $(list).replaceChildren(...isi.map((f,i)=>{const li=document.createElement("li"),s=document.createElement("span"),b=document.createElement("button");
   s.textContent=f.name;b.textContent="×";b.type="button";b.setAttribute("aria-label","Buang "+f.name);b.onclick=()=>{isi.splice(i,1);gambarUlang()};li.append(s,b);return li}));
  berubah(isi);
 };
 $(input).addEventListener("change",e=>{isi.push(...e.target.files);e.target.value="";gambarUlang()});
 return()=>isi;
}

/* Rapikan mask: alpha lemah dibuang, alpha kuat dipadatkan, hilangkan bintik bocor */
async function bersihkanAlpha(blob){
 const img=await muat(blob),c=document.createElement("canvas");
 c.width=img.naturalWidth;c.height=img.naturalHeight;
 const x=c.getContext("2d");x.drawImage(img,0,0);
 const d=x.getImageData(0,0,c.width,c.height),p=d.data;
 for(let i=3;i<p.length;i+=4){
  const a=p[i];
  p[i]=a<110?0:a>190?255:Math.round((a-110)/80*255);
 }
 x.putImageData(d,0,0);
 return canvasBlob(c,"image/png");
}
