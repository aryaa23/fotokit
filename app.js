const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const kb=n=>n>=1048576?(n/1048576).toFixed(2)+" MB":Math.round(n/1024)+" KB";
$$(".tabs button").forEach(b=>b.onclick=()=>{$$(".tabs button").forEach(x=>x.classList.toggle("aktif",x===b));["kompres","pasfoto","format","bg"].forEach(t=>$("#tab-"+t).hidden=t!==b.dataset.tab)});
function chips(id){const el=$(id);el.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;[...el.children].forEach(x=>x.classList.toggle("aktif",x===b))});return()=>el.querySelector(".aktif")}
const target=chips("#targetChips"), ukuran=chips("#ukuranChips"), latar=chips("#latarChips"), fmt=chips("#formatChips");
function muat(file){return new Promise((res,rej)=>{const img=new Image();img.onload=()=>res(img);img.onerror=rej;img.src=URL.createObjectURL(file)})}
function canvasBlob(c,type,q){return new Promise(r=>c.toBlob(r,type,q))}
function gambar(img,w,h,bg){const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");if(bg){x.fillStyle=bg;x.fillRect(0,0,w,h)}x.drawImage(img,0,0,w,h);return c}

/* Kompres */
let imgK=null,fileK=null;
$("#fileKompres").onchange=async e=>{fileK=e.target.files[0];if(!fileK)return;imgK=await muat(fileK);const p=$("#prevKompres");p.src=imgK.src;p.hidden=false;$("#infoKompres").textContent=`Ukuran sekarang ${kb(fileK.size)} · ${imgK.naturalWidth}×${imgK.naturalHeight}px`;$("#btnKompres").disabled=false;$("#unduhKompres").hidden=true;$("#hasilKompres").textContent=""};
$("#btnKompres").onclick=async()=>{const maks=+target().dataset.kb*1024;let skala=1,q=.85,blob=null;
 for(let i=0;i<24;i++){const w=Math.max(1,Math.round(imgK.naturalWidth*skala)),h=Math.max(1,Math.round(imgK.naturalHeight*skala));blob=await canvasBlob(gambar(imgK,w,h,"#fff"),"image/jpeg",q);if(blob.size<=maks)break;if(q>.35)q-=.1;else skala*=.8}
 const a=$("#unduhKompres");a.href=URL.createObjectURL(blob);a.hidden=false;$("#hasilKompres").textContent=`Hasil ${kb(blob.size)} (dari ${kb(fileK.size)})`;a.click()};

/* Pas foto */
let imgP=null,geserX=0,geserY=0;
async function gambarPas(){if(!imgP)return;const u=ukuran(),w=+u.dataset.w,h=+u.dataset.h,c=$("#canvasPas");c.width=w;c.height=h;c.hidden=false;const x=c.getContext("2d");const bg=latar().dataset.bg;
 if(bg){x.fillStyle=bg;x.fillRect(0,0,w,h)}
 const s=Math.max(w/imgP.naturalWidth,h/imgP.naturalHeight),dw=imgP.naturalWidth*s,dh=imgP.naturalHeight*s;
 x.drawImage(imgP,(w-dw)/2+geserX,(h-dh)/2+geserY,dw,dh)}
$("#filePas").onchange=async e=>{const f=e.target.files[0];if(!f)return;imgP=await muat(f);geserX=geserY=0;$("#btnPas").disabled=false;$("#unduhPas").hidden=true;gambarPas()};
$("#ukuranChips").addEventListener("click",gambarPas);$("#latarChips").addEventListener("click",gambarPas);
let seret=null;const cv=$("#canvasPas");
cv.addEventListener("pointerdown",e=>{seret={x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)});
cv.addEventListener("pointermove",e=>{if(!seret)return;const r=cv.getBoundingClientRect(),k=cv.width/r.width;geserX+=(e.clientX-seret.x)*k;geserY+=(e.clientY-seret.y)*k;seret={x:e.clientX,y:e.clientY};gambarPas()});
cv.addEventListener("pointerup",()=>seret=null);
$("#btnPas").onclick=async()=>{await gambarPas();const blob=await canvasBlob(cv,"image/jpeg",.92);const a=$("#unduhPas");a.href=URL.createObjectURL(blob);a.hidden=false;a.click()};

/* Format */
let imgF=null;
$("#fileFormat").onchange=async e=>{const f=e.target.files[0];if(!f)return;imgF=await muat(f);const p=$("#prevFormat");p.src=imgF.src;p.hidden=false;$("#btnFormat").disabled=false;$("#unduhFormat").hidden=true};
$("#btnFormat").onclick=async()=>{const f=fmt(),blob=await canvasBlob(gambar(imgF,imgF.naturalWidth,imgF.naturalHeight,f.dataset.ext==="jpg"?"#fff":""),f.dataset.fmt,.92);const a=$("#unduhFormat");a.href=URL.createObjectURL(blob);a.download="kecilfoto."+f.dataset.ext;a.hidden=false;a.click()};

if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js");

/* Hapus background: model AI jalan di HP, diunduh sekali saat pertama dipakai */
let fileBg=null;
$("#fileBg").onchange=e=>{fileBg=e.target.files[0];if(!fileBg)return;const p=$("#prevBg");p.src=URL.createObjectURL(fileBg);p.hidden=false;$("#btnBg").disabled=false;$("#hasilBg").hidden=true;$("#unduhBg").hidden=true};
$("#btnBg").onclick=async()=>{const btn=$("#btnBg"),info=$("#infoBg");btn.disabled=true;btn.textContent="Memproses...";
 try{info.textContent="Mengunduh model AI (sekali saja)...";
  const {removeBackground}=await import("https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.7.0/+esm");
  info.textContent="Menghapus background...";
  const blob=await removeBackground(fileBg,{progress:(k,cur,tot)=>{if(tot)info.textContent=`Mengunduh model ${Math.round(cur/tot*100)}%`}});
  const url=URL.createObjectURL(blob),img=$("#hasilBg");img.src=url;img.hidden=false;
  const a=$("#unduhBg");a.href=url;a.hidden=false;info.textContent="Berhasil, background sudah transparan.";
 }catch(err){info.textContent="Gagal memproses. Cek koneksi lalu coba lagi, atau pakai foto yang lebih kecil."}
 btn.disabled=false;btn.textContent="Hapus background"};
