/* Pas foto */
let imgP=null,geserX=0,geserY=0,filePasAsli=null;
async function gambarPas(){if(!imgP)return;const u=ukuran(),w=+u.dataset.w,h=+u.dataset.h,c=$("#canvasPas");c.width=w;c.height=h;c.hidden=false;const x=c.getContext("2d");const bg=latar().dataset.bg;
 if(bg){x.fillStyle=bg;x.fillRect(0,0,w,h)}
 const s=Math.max(w/imgP.naturalWidth,h/imgP.naturalHeight),dw=imgP.naturalWidth*s,dh=imgP.naturalHeight*s;
 x.drawImage(imgP,(w-dw)/2+geserX,(h-dh)/2+geserY,dw,dh)}
$("#filePas").onchange=async e=>{
 const f=e.target.files[0];if(!f)return;filePasAsli=f;imgP=await muat(f);geserX=geserY=0;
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

