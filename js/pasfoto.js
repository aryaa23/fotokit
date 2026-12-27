/* Pas foto */
let imgP=null,geserX=0,geserY=0,filePasAsli=null,zoomPas=1,modeHapus=false,kanvasBersih=null;
async function gambarPas(){if(!imgP)return;const u=ukuran(),w=+u.dataset.w,h=+u.dataset.h,c=$("#canvasPas");c.width=w;c.height=h;c.hidden=false;const x=c.getContext("2d");const bg=latar().dataset.bg;
 if(bg){x.fillStyle=bg;x.fillRect(0,0,w,h)}
 const s=Math.max(w/(imgP.naturalWidth||imgP.width),h/(imgP.naturalHeight||imgP.height))*zoomPas,dw=(imgP.naturalWidth||imgP.width)*s,dh=(imgP.naturalHeight||imgP.height)*s;
 x.drawImage(imgP,(w-dw)/2+geserX,(h-dh)/2+geserY,dw,dh)}
$("#filePas").onchange=async e=>{
 const f=e.target.files[0];if(!f)return;filePasAsli=f;imgP=await muat(f);geserX=geserY=0;zoomPas=1;kanvasBersih=null;
 $("#btnPas").disabled=false;$("#unduhPas").hidden=true;gambarPas();
 $("#barPas").hidden=false;$("#infoPas").textContent="Mengunduh model AI pertama kali sekitar 40 MB, tunggu ya. Foto tetap bisa dibuat tanpa nunggu.";
 try{
  const {removeBackground}=await import("https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.7.0/+esm");
  const hasilBg=await Promise.race([
   removeBackground(f,{model:"isnet",progress:(k,cur,tot)=>{if(tot){const pc=Math.round(cur/tot*100);$("#infoPas").textContent="Mengunduh model AI "+pc+"% (sekali saja, sekitar 40 MB)...";$("#barPas i").style.width=Math.max(8,pc)+"%"}}}),
   new Promise((_,rej)=>setTimeout(()=>rej(new Error("timeout")),180000))
  ]);
  imgP=await muat(await bersihkanAlpha(hasilBg));
  $("#barPas").hidden=true;$("#infoPas").textContent="Background sudah bersih. Geser foto buat atur posisi wajah, lalu buat pas foto.";
 }catch(err){$("#barPas").hidden=true;$("#infoPas").textContent="Background belum bisa dihapus otomatis, foto asli tetap bisa dipakai."}
 gambarPas();$("#btnPas").disabled=false;
};
$("#ukuranChips").addEventListener("click",gambarPas);$("#latarChips").addEventListener("click",gambarPas);
let seret=null;const cv=$("#canvasPas");
cv.addEventListener("pointerdown",e=>{seret={x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)});
cv.addEventListener("pointermove",e=>{if(!seret)return;const r=cv.getBoundingClientRect(),k=cv.width/r.width;geserX+=(e.clientX-seret.x)*k;geserY+=(e.clientY-seret.y)*k;seret={x:e.clientX,y:e.clientY};gambarPas()});
cv.addEventListener("pointerup",()=>seret=null);
$("#btnPas").onclick=async()=>{
 const btn=$("#btnPas"),bg=latar().dataset.bg,a=$("#unduhPas");
 await gambarPas();const blob=await canvasBlob(cv,"image/jpeg",.92);a.href=URL.createObjectURL(blob);a.hidden=false;a.click()};


/* Zoom cubit + tombol, hapus objek gosok */
$("#zoomInPas").onclick=()=>{zoomPas=Math.min(3,zoomPas*1.2);gambarPas()};
$("#zoomOutPas").onclick=()=>{zoomPas=Math.max(.4,zoomPas/1.2);gambarPas()};
$("#modeHapusPas").onclick=e=>{modeHapus=!modeHapus;e.target.classList.toggle("aktif",modeHapus);
 $("#infoPas").textContent=modeHapus?"Mode hapus objek: gosok bagian foto yang mau dibuang.":"Geser foto buat atur posisi wajah."};
const jariPas=new Map();let jarakPas=0,zoomAwalPas=1;
cv.style.touchAction="none";
cv.addEventListener("pointerdown",e=>{jariPas.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(jariPas.size===2){const p=[...jariPas.values()];jarakPas=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);zoomAwalPas=zoomPas}});
cv.addEventListener("pointermove",e=>{
 if(jariPas.has(e.pointerId))jariPas.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(jariPas.size===2&&jarakPas){const p=[...jariPas.values()];
  zoomPas=Math.min(3,Math.max(.4,zoomAwalPas*Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)/jarakPas));gambarPas();return}
 if(modeHapus&&seret&&imgP){
  if(!kanvasBersih){kanvasBersih=document.createElement("canvas");
   kanvasBersih.width=(imgP.naturalWidth||imgP.width);kanvasBersih.height=(imgP.naturalHeight||imgP.height);
   kanvasBersih.getContext("2d").drawImage(imgP,0,0)}
  const r=cv.getBoundingClientRect(),u=ukuran(),w=+u.dataset.w,h=+u.dataset.h;
  const s=Math.max(w/(imgP.naturalWidth||imgP.width),h/(imgP.naturalHeight||imgP.height))*zoomPas;
  const dw=(imgP.naturalWidth||imgP.width)*s,dh=(imgP.naturalHeight||imgP.height)*s;
  const px=((e.clientX-r.left)/r.width*w-((w-dw)/2+geserX))/s;
  const py=((e.clientY-r.top)/r.height*h-((h-dh)/2+geserY))/s;
  const kx=kanvasBersih.getContext("2d");kx.globalCompositeOperation="destination-out";
  kx.beginPath();kx.arc(px,py,(imgP.naturalWidth||imgP.width)*.045,0,7);kx.fill();
  imgP=kanvasBersih;gambarPas();
 }});
const lepasPas=e=>{jariPas.delete(e.pointerId);if(jariPas.size<2)jarakPas=0};
cv.addEventListener("pointerup",lepasPas);cv.addEventListener("pointercancel",lepasPas);
