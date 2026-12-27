const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const kb=n=>n>=1048576?(n/1048576).toFixed(2)+" MB":Math.round(n/1024)+" KB";
const SEMUA=["kompres","pasfoto","format","bg","pdf","potong","gabung","kecilpdf","ocr","ttd"];
function buka(alat){$("#beranda").hidden=true;SEMUA.forEach(t=>$("#tab-"+t).hidden=t!==alat);window.scrollTo({top:0,behavior:"smooth"})}
$$("[data-buka]").forEach(b=>b.onclick=()=>{$("#beranda").hidden=true;SEMUA.forEach(t=>$("#tab-"+t).hidden=t!==b.dataset.buka);window.scrollTo({top:0,behavior:"smooth"})});
$$("[data-kembali]").forEach(b=>b.onclick=()=>{SEMUA.forEach(t=>$("#tab-"+t).hidden=true);$("#beranda").hidden=false;window.scrollTo({top:0,behavior:"smooth"})});
function chips(id){const el=$(id);el.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;[...el.children].forEach(x=>x.classList.toggle("aktif",x===b))});return()=>el.querySelector(".aktif")}
const target=chips("#targetChips"), ukuran=chips("#ukuranChips"), latar=chips("#latarChips"), fmt=chips("#formatChips");
function muat(file){return new Promise((res,rej)=>{const img=new Image();img.onload=()=>res(img);img.onerror=rej;img.src=URL.createObjectURL(file)})}
function canvasBlob(c,type,q){return new Promise(r=>c.toBlob(r,type,q))}
function gambar(img,w,h,bg){const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");if(bg){x.fillStyle=bg;x.fillRect(0,0,w,h)}x.drawImage(img,0,0,w,h);return c}

function muatScript(src){return new Promise((res,rej)=>{const s=document.createElement("script");s.src=src;s.onload=res;s.onerror=rej;document.head.append(s)})}

