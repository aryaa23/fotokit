/* Pas foto: aslinya disimpan, versi tanpa background dipakai hanya kalau ganti latar */
let asliP=null,potongP=null,geserX=0,geserY=0,zoomPas=1,modeHapus=false,urutanPas=0;
const cv=$("#canvasPas");
const sumberPas=()=>latar().dataset.bg&&potongP?potongP:asliP;
function tataPas(img){const w=cv.width,h=cv.height,iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height,s=Math.max(w/iw,h/ih)*zoomPas;
 return{s,iw,x:(w-iw*s)/2+geserX,y:(h-ih*s)/2+geserY,dw:iw*s,dh:ih*s}}
function gambarPas(){
 const img=sumberPas();if(!img)return;const u=ukuran();cv.width=+u.dataset.w;cv.height=+u.dataset.h;cv.hidden=false;
 const x=cv.getContext("2d"),t=tataPas(img);x.fillStyle=latar().dataset.bg||"#fff";x.fillRect(0,0,cv.width,cv.height);x.drawImage(img,t.x,t.y,t.dw,t.dh)}
$("#filePas").onchange=async e=>{
 const f=e.target.files[0];if(!f)return;const no=++urutanPas;let siap;
 try{siap=await siapkan(f);const img=await muat(siap);if(no!==urutanPas)return;asliP=img}catch(err){$("#infoPas").textContent=GAGAL_FOTO;return}
 potongP=null;geserX=geserY=0;zoomPas=1;$("#btnPas").disabled=false;$("#unduhPas").hidden=true;gambarPas();
 $("#barPas").hidden=false;$("#infoPas").textContent="Menghapus background. Pertama kali mengunduh model AI sekitar 80 MB.";
 try{
  const {removeBackground}=await import("https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.7.0/+esm");
  const hasil=await Promise.race([
   removeBackground(siap,{model:"isnet_fp16",progress:(k,cur,tot)=>{if(tot&&no===urutanPas){const pc=Math.round(cur/tot*100);$("#infoPas").textContent="Mengunduh model AI "+pc+"% (sekali saja)...";$("#barPas i").style.width=Math.max(8,pc)+"%"}}}),
   new Promise((_,rej)=>setTimeout(()=>rej(new Error("timeout")),180000))
  ]);
  const img=await muat(await bersihkanAlpha(hasil));if(no!==urutanPas)return;potongP=img;
  $("#infoPas").textContent="Background sudah bersih. Geser foto buat atur posisi wajah.";
 }catch(err){if(no!==urutanPas)return;$("#infoPas").textContent="Background belum bisa dihapus otomatis, foto asli tetap bisa dipakai."}
 $("#barPas").hidden=true;gambarPas();
};
$("#ukuranChips").addEventListener("click",()=>{geserX=geserY=0;gambarPas()});
$("#latarChips").addEventListener("click",gambarPas);
$("#btnPas").onclick=async()=>{gambarPas();const a=$("#unduhPas");a.href=URL.createObjectURL(await canvasBlob(cv,"image/jpeg",.92));a.hidden=false;a.click()};

/* Satu jari geser atau hapus, dua jari zoom */
$("#zoomInPas").onclick=()=>{zoomPas=Math.min(3,zoomPas*1.2);gambarPas()};
$("#zoomOutPas").onclick=()=>{zoomPas=Math.max(.4,zoomPas/1.2);gambarPas()};
$("#modeHapusPas").onclick=e=>{modeHapus=!modeHapus;e.currentTarget.classList.toggle("aktif",modeHapus);
 $("#infoPas").textContent=modeHapus?"Mode hapus objek: gosok bagian foto yang mau dibuang.":"Geser foto buat atur posisi wajah."};
function hapusDi(e){
 let img=sumberPas();if(!img)return;
 if(!img.getContext){const c=gambar(img,img.naturalWidth,img.naturalHeight,"");potongP===img?potongP=c:asliP=c;img=c}
 const r=cv.getBoundingClientRect(),t=tataPas(img),k=img.getContext("2d");
 k.globalCompositeOperation="destination-out";k.beginPath();
 k.arc(((e.clientX-r.left)/r.width*cv.width-t.x)/t.s,((e.clientY-r.top)/r.height*cv.height-t.y)/t.s,t.iw*.045,0,7);k.fill();gambarPas();
}
const jariPas=new Map();let jarakPas=0,zoomAwalPas=1;
const jarak=()=>{const [a,b]=[...jariPas.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
cv.addEventListener("pointerdown",e=>{cv.setPointerCapture(e.pointerId);jariPas.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(jariPas.size===2){jarakPas=jarak();zoomAwalPas=zoomPas}else if(modeHapus)hapusDi(e)});
cv.addEventListener("pointermove",e=>{
 const lama=jariPas.get(e.pointerId);if(!lama)return;jariPas.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(jariPas.size===2){if(jarakPas){zoomPas=Math.min(3,Math.max(.4,zoomAwalPas*jarak()/jarakPas));gambarPas()}return}
 if(modeHapus)return hapusDi(e);
 const k=cv.width/cv.getBoundingClientRect().width;geserX+=(e.clientX-lama.x)*k;geserY+=(e.clientY-lama.y)*k;gambarPas()});
const lepasPas=e=>{jariPas.delete(e.pointerId);if(jariPas.size<2)jarakPas=0};
cv.addEventListener("pointerup",lepasPas);cv.addEventListener("pointercancel",lepasPas);
