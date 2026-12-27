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

/* Kompres: bisa banyak foto sekaligus, termasuk HEIC dari iPhone */
let daftarK=[];
async function siapkan(file){
 if(/heic|heif/i.test(file.type)||/\.(heic|heif)$/i.test(file.name)){
  if(!window.heic2any)await new Promise((res,rej)=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js";s.onload=res;s.onerror=rej;document.head.append(s)});
  const blob=await heic2any({blob:file,toType:"image/jpeg",quality:.92});
  return new File([Array.isArray(blob)?blob[0]:blob],file.name.replace(/\.(heic|heif)$/i,".jpg"),{type:"image/jpeg"});
 }
 return file;
}
$("#fileKompres").onchange=async e=>{
 daftarK=[...e.target.files];if(!daftarK.length)return;
 const p=$("#prevKompres");p.hidden=true;$("#daftarHasil").innerHTML="";$("#hasilKompres").textContent="";
 $("#infoKompres").textContent=daftarK.length===1?`1 foto dipilih · ${kb(daftarK[0].size)}`:`${daftarK.length} foto dipilih · total ${kb(daftarK.reduce((t,f)=>t+f.size,0))}`;
 $("#btnKompres").disabled=false;$("#unduhKompres").hidden=true;
};
async function kecilkan(file,maks){
 const siap=await siapkan(file),img=await muat(siap);
 let skala=1,q=.85,blob=null;
 for(let i=0;i<24;i++){const w=Math.max(1,Math.round(img.naturalWidth*skala)),h=Math.max(1,Math.round(img.naturalHeight*skala));blob=await canvasBlob(gambar(img,w,h,"#fff"),"image/jpeg",q);if(blob.size<=maks)break;if(q>.35)q-=.1;else skala*=.8}
 return blob;
}
$("#btnKompres").onclick=async()=>{
 const btn=$("#btnKompres"),maks=+target().dataset.kb*1024,wadah=$("#daftarHasil");
 btn.disabled=true;wadah.innerHTML="";
 let selesai=0;
 for(const file of daftarK){
  btn.textContent=`Memproses ${selesai+1}/${daftarK.length}...`;
  try{
   const blob=await kecilkan(file,maks);
   const a=document.createElement("a");
   a.href=URL.createObjectURL(blob);
   a.download=file.name.replace(/\.[^.]+$/,"")+"-kecil.jpg";
   const hemat=Math.max(0,Math.round((1-blob.size/file.size)*100));
   a.innerHTML=`<img alt=""><span>${file.name}</span><span class="hemat"><b>${kb(file.size)} → ${kb(blob.size)}</b><small>hemat ${hemat}% · unduh</small></span>`;
   a.querySelector("img").src=a.href;
   wadah.append(a);selesai++;
   if(daftarK.length===1)a.click();
  }catch(err){
   const d=document.createElement("a");d.innerHTML=`<span>${file.name}</span><b>gagal, coba foto lain</b>`;wadah.append(d);
  }
 }
 $("#hasilKompres").textContent=selesai?`Berhasil, ${selesai} foto sudah dikecilkan.`:"Gagal, coba foto lain ya.";
 $("#btnSemua").hidden=selesai<2;
 btn.disabled=false;btn.textContent="Kecilkan foto";
};

/* Pas foto */
let imgP=null,geserX=0,geserY=0,filePasAsli=null;
async function gambarPas(){if(!imgP)return;const u=ukuran(),w=+u.dataset.w,h=+u.dataset.h,c=$("#canvasPas");c.width=w;c.height=h;c.hidden=false;const x=c.getContext("2d");const bg=latar().dataset.bg;
 if(bg){x.fillStyle=bg;x.fillRect(0,0,w,h)}
 const s=Math.max(w/imgP.naturalWidth,h/imgP.naturalHeight),dw=imgP.naturalWidth*s,dh=imgP.naturalHeight*s;
 x.drawImage(imgP,(w-dw)/2+geserX,(h-dh)/2+geserY,dw,dh)}
$("#filePas").onchange=async e=>{const f=e.target.files[0];if(!f)return;filePasAsli=f;imgP=await muat(f);geserX=geserY=0;$("#btnPas").disabled=false;$("#unduhPas").hidden=true;gambarPas()};
$("#ukuranChips").addEventListener("click",gambarPas);$("#latarChips").addEventListener("click",gambarPas);
let seret=null;const cv=$("#canvasPas");
cv.addEventListener("pointerdown",e=>{seret={x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)});
cv.addEventListener("pointermove",e=>{if(!seret)return;const r=cv.getBoundingClientRect(),k=cv.width/r.width;geserX+=(e.clientX-seret.x)*k;geserY+=(e.clientY-seret.y)*k;seret={x:e.clientX,y:e.clientY};gambarPas()});
cv.addEventListener("pointerup",()=>seret=null);
$("#btnPas").onclick=async()=>{
 const btn=$("#btnPas"),bg=latar().dataset.bg,a=$("#unduhPas");
 if(bg&&filePasAsli){
  btn.disabled=true;btn.textContent="Menghapus latar lama...";
  try{
   const {removeBackground}=await import("https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.7.0/+esm");
   const bersih=await removeBackground(filePasAsli,{model:"isnet_quint8"});
   imgP=await muat(bersih);
  }catch(e){/* gagal: pakai foto asli */}
  btn.disabled=false;btn.textContent="Buat pas foto";
 }
 await gambarPas();const blob=await canvasBlob(cv,"image/jpeg",.92);a.href=URL.createObjectURL(blob);a.hidden=false;a.click()};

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
  const blob=await removeBackground(fileBg,{model:"isnet_quint8",progress:(k,cur,tot)=>{if(tot)info.textContent=`Mengunduh model ${Math.round(cur/tot*100)}%`}});
  const url=URL.createObjectURL(blob),img=$("#hasilBg");img.src=url;img.hidden=false;
  const a=$("#unduhBg");a.href=url;a.hidden=false;info.textContent="Berhasil, background sudah transparan.";
 }catch(err){info.textContent="Gagal memproses. Cek koneksi lalu coba lagi, atau pakai foto yang lebih kecil."}
 btn.disabled=false;btn.textContent="Hapus background"};

$("#btnSemua").onclick=()=>{[...$("#daftarHasil").querySelectorAll("a[download]")].forEach((a,i)=>setTimeout(()=>a.click(),i*400))};
$$(".drop").forEach(d=>{
 d.addEventListener("dragover",e=>{e.preventDefault();d.classList.add("sereting")});
 d.addEventListener("dragleave",()=>d.classList.remove("sereting"));
 d.addEventListener("drop",e=>{e.preventDefault();d.classList.remove("sereting");const input=d.querySelector("input[type=file]");if(input&&e.dataTransfer.files.length){input.files=e.dataTransfer.files;input.dispatchEvent(new Event("change"))}});
});

/* Foto jadi PDF */
let daftarPdf=[];
$("#filePdf").onchange=e=>{daftarPdf=[...e.target.files];$("#infoPdf").textContent=daftarPdf.length?daftarPdf.length+" foto dipilih":"";$("#btnPdf").disabled=!daftarPdf.length;$("#unduhPdf").hidden=true};
$("#btnPdf").onclick=async()=>{
 const btn=$("#btnPdf");btn.disabled=true;btn.textContent="Membuat PDF...";
 try{
  if(!window.jspdf)await new Promise((res,rej)=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js";s.onload=res;s.onerror=rej;document.head.append(s)});
  const {jsPDF}=window.jspdf,doc=new jsPDF({unit:"mm",format:"a4"});
  for(let i=0;i<daftarPdf.length;i++){
   const img=await muat(daftarPdf[i]),c=gambar(img,img.naturalWidth,img.naturalHeight,"#fff");
   const url=c.toDataURL("image/jpeg",.9),r=Math.min(190/img.naturalWidth,277/img.naturalHeight);
   if(i)doc.addPage();
   doc.addImage(url,"JPEG",(210-img.naturalWidth*r)/2,(297-img.naturalHeight*r)/2,img.naturalWidth*r,img.naturalHeight*r);
  }
  const a=$("#unduhPdf");a.href=URL.createObjectURL(doc.output("blob"));a.hidden=false;a.click();
  $("#infoPdf").textContent="Berhasil, PDF "+daftarPdf.length+" halaman sudah dibuat.";
 }catch(e){$("#infoPdf").textContent="Gagal membuat PDF, cek koneksi lalu coba lagi."}
 btn.disabled=false;btn.textContent="Buat PDF";
};

/* Putar & potong */
let imgPotong=null,sudut=0,cermin=false,kotak=false,zoomP=1,geserPX=0,geserPY=0;
function gambarPotong(){
 if(!imgPotong)return;
 const c=$("#canvasPotong"),x=c.getContext("2d");
 let sw=imgPotong.naturalWidth/zoomP,sh=imgPotong.naturalHeight/zoomP,sx=(imgPotong.naturalWidth-sw)/2+geserPX,sy=(imgPotong.naturalHeight-sh)/2+geserPY;
 if(kotak){const s=Math.min(sw,sh);sx+=(sw-s)/2;sy+=(sh-s)/2;sw=sh=s}
 const putar=sudut%180!==0;
 c.width=putar?sh:sw;c.height=putar?sw:sh;c.hidden=false;
 x.save();x.translate(c.width/2,c.height/2);x.rotate(sudut*Math.PI/180);x.scale(cermin?-1:1,1);
 x.drawImage(imgPotong,sx,sy,sw,sh,-sw/2,-sh/2,sw,sh);x.restore();
}
$("#filePotong").onchange=async e=>{const f=e.target.files[0];if(!f)return;imgPotong=await muat(f);sudut=0;cermin=false;kotak=false;zoomP=1;geserPX=geserPY=0;$("#zoomPotong").value=100;$("#btnPotong").disabled=false;gambarPotong()};
$("#btnPutarKiri").onclick=()=>{sudut=(sudut+270)%360;gambarPotong()};
$("#btnPutarKanan").onclick=()=>{sudut=(sudut+90)%360;gambarPotong()};
$("#btnBalik").onclick=()=>{cermin=!cermin;gambarPotong()};
$("#btnKotak").onclick=()=>{kotak=true;gambarPotong()};
$("#btnAsli").onclick=()=>{sudut=0;cermin=false;kotak=false;zoomP=1;geserPX=geserPY=0;$("#zoomPotong").value=100;gambarPotong()};
$("#zoomPotong").oninput=e=>{zoomP=e.target.value/100;gambarPotong()};
$("#btnZoomIn").onclick=()=>{const z=$("#zoomPotong");z.value=Math.min(300,+z.value+25);zoomP=z.value/100;gambarPotong()};
$("#btnZoomOut").onclick=()=>{const z=$("#zoomPotong");z.value=Math.max(50,+z.value-25);zoomP=z.value/100;gambarPotong()};
$("#btnPotong").onclick=async()=>{const blob=await canvasBlob($("#canvasPotong"),"image/jpeg",.92);const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="kecilfoto-potong.jpg";a.click()};

function muatScript(src){return new Promise((res,rej)=>{const s=document.createElement("script");s.src=src;s.onload=res;s.onerror=rej;document.head.append(s)})}

/* Gabung PDF */
let daftarGabung=[];
$("#fileGabung").onchange=e=>{daftarGabung=[...e.target.files];$("#infoGabung").textContent=daftarGabung.length?daftarGabung.length+" PDF dipilih":"";$("#btnGabung").disabled=daftarGabung.length<2;$("#unduhGabung").hidden=true};
$("#btnGabung").onclick=async()=>{
 const btn=$("#btnGabung");btn.disabled=true;btn.textContent="Menggabungkan...";
 try{
  if(!window.PDFLib)await muatScript("https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js");
  const out=await PDFLib.PDFDocument.create();
  for(const f of daftarGabung){
   const src=await PDFLib.PDFDocument.load(await f.arrayBuffer());
   (await out.copyPages(src,src.getPageIndices())).forEach(p=>out.addPage(p));
  }
  const a=$("#unduhGabung");a.href=URL.createObjectURL(new Blob([await out.save()],{type:"application/pdf"}));a.hidden=false;a.click();
  $("#infoGabung").textContent="Berhasil, "+daftarGabung.length+" PDF sudah jadi satu.";
 }catch(e){$("#infoGabung").textContent="Gagal menggabungkan, cek file PDF-nya ya."}
 btn.disabled=false;btn.textContent="Gabung jadi satu PDF";
};

/* Perkecil PDF */
let fileKecil=null;
$("#fileKecilPdf").onchange=e=>{fileKecil=e.target.files[0];if(!fileKecil)return;$("#infoKecilPdf").textContent=fileKecil.name+" · "+kb(fileKecil.size);$("#btnKecilPdf").disabled=false;$("#unduhKecilPdf").hidden=true};
$("#btnKecilPdf").onclick=async()=>{
 const btn=$("#btnKecilPdf");btn.disabled=true;btn.textContent="Memperkecil...";
 try{
  if(!window.pdfjsLib){await muatScript("https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js");pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js"}
  if(!window.jspdf)await muatScript("https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js");
  const doc=await pdfjsLib.getDocument({data:await fileKecil.arrayBuffer()}).promise;
  const {jsPDF}=window.jspdf,out=new jsPDF({unit:"mm",format:"a4"});
  for(let i=1;i<=doc.numPages;i++){
   btn.textContent="Memperkecil halaman "+i+"/"+doc.numPages+"...";
   const page=await doc.getPage(i),vp=page.getViewport({scale:1.6});
   const c=document.createElement("canvas");c.width=vp.width;c.height=vp.height;
   await page.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;
   if(i>1)out.addPage();
   out.addImage(c.toDataURL("image/jpeg",.72),"JPEG",0,0,210,297);
  }
  const blob=out.output("blob"),a=$("#unduhKecilPdf");
  a.href=URL.createObjectURL(blob);a.hidden=false;a.click();
  $("#infoKecilPdf").textContent="Berhasil, "+kb(fileKecil.size)+" jadi "+kb(blob.size)+".";
 }catch(e){$("#infoKecilPdf").textContent="Gagal memperkecil, coba PDF lain ya."}
 btn.disabled=false;btn.textContent="Perkecil PDF";
};

/* OCR foto jadi teks */
let fileOcr=null;
$("#fileOcr").onchange=e=>{fileOcr=e.target.files[0];if(!fileOcr)return;const p=$("#prevOcr");p.src=URL.createObjectURL(fileOcr);p.hidden=false;$("#btnOcr").disabled=false};
$("#btnOcr").onclick=async()=>{
 const btn=$("#btnOcr");btn.disabled=true;btn.textContent="Membaca teks...";
 try{
  if(!window.Tesseract)await muatScript("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js");
  const {data}=await Tesseract.recognize(fileOcr,"ind+eng",{logger:m=>{if(m.status==="recognizing text")btn.textContent="Membaca teks "+Math.round(m.progress*100)+"%"}});
  const t=$("#hasilOcr");t.value=data.text.trim();t.hidden=false;$("#btnSalinOcr").hidden=false;
  $("#infoOcr").textContent=t.value?"Berhasil, teks sudah dibaca.":"Tidak ada teks terbaca, coba foto lebih jelas.";
 }catch(e){$("#infoOcr").textContent="Gagal membaca, cek koneksi lalu coba lagi."}
 btn.disabled=false;btn.textContent="Baca teks";
};
$("#btnSalinOcr").onclick=async()=>{await navigator.clipboard.writeText($("#hasilOcr").value);$("#btnSalinOcr").textContent="Tersalin";setTimeout(()=>$("#btnSalinOcr").textContent="Salin teks",1500)};

/* Tanda tangan */
const cvT=$("#canvasTtd"),xT=cvT.getContext("2d");
xT.lineWidth=5;xT.lineCap="round";xT.lineJoin="round";xT.strokeStyle="#172033";
let gambarTtd=false;
function posTtd(e){const r=cvT.getBoundingClientRect();return{x:(e.clientX-r.left)*cvT.width/r.width,y:(e.clientY-r.top)*cvT.height/r.height}}
cvT.addEventListener("pointerdown",e=>{gambarTtd=true;const p=posTtd(e);xT.beginPath();xT.moveTo(p.x,p.y);cvT.setPointerCapture(e.pointerId)});
cvT.addEventListener("pointermove",e=>{if(!gambarTtd)return;const p=posTtd(e);xT.lineTo(p.x,p.y);xT.stroke()});
cvT.addEventListener("pointerup",()=>gambarTtd=false);
$("#btnHapusTtd").onclick=()=>xT.clearRect(0,0,cvT.width,cvT.height);
$("#btnTtd").onclick=async()=>{const blob=await canvasBlob(cvT,"image/png");const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="tanda-tangan.png";a.click()};

/* Cubit zoom + geser pakai tangan di Putar & Potong */
const cvP=$("#canvasPotong"),jari=new Map();let jarakAwal=0,zoomAwal=1,seretP=null;
cvP.style.touchAction="none";
cvP.addEventListener("pointerdown",e=>{jari.set(e.pointerId,{x:e.clientX,y:e.clientY});cvP.setPointerCapture(e.pointerId);
 if(jari.size===2){const p=[...jari.values()];jarakAwal=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);zoomAwal=zoomP;seretP=null}
 else seretP={x:e.clientX,y:e.clientY}});
cvP.addEventListener("pointermove",e=>{
 if(!jari.has(e.pointerId))return;jari.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(jari.size===2&&jarakAwal){
  const p=[...jari.values()],j=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);
  zoomP=Math.min(3,Math.max(.5,zoomAwal*j/jarakAwal));$("#zoomPotong").value=Math.round(zoomP*100);gambarPotong();
 }else if(seretP&&imgPotong){
  const r=cvP.getBoundingClientRect(),k=cvP.width/r.width;
  geserPX-=(e.clientX-seretP.x)*k/zoomP;geserPY-=(e.clientY-seretP.y)*k/zoomP;
  seretP={x:e.clientX,y:e.clientY};gambarPotong();
 }});
const lepasP=e=>{jari.delete(e.pointerId);if(jari.size<2)jarakAwal=0;if(!jari.size)seretP=null};
cvP.addEventListener("pointerup",lepasP);cvP.addEventListener("pointercancel",lepasP);

$$("[data-strip]").forEach(b=>b.onclick=()=>{
 SEMUA.forEach(t=>$("#tab-"+t).hidden=true);$("#beranda").hidden=false;
 $$("[data-strip]").forEach(x=>x.classList.toggle("aktif",x===b));
 const tujuan=b.dataset.strip==="foto"?$$(".kategori")[0]:b.dataset.strip==="dokumen"?$$(".kategori")[1]:null;
 window.scrollTo({top:tujuan?tujuan.offsetTop-16:0,behavior:"smooth"});
});

/* Beranda: pilih file, tampilkan alat cocok, file terbawa */
const ALAT_FILE={
 foto:[["kompres","Kompres","fileKompres"],["pasfoto","Pas Foto","filePas"],["bg","Hapus Background","fileBg"],["format","Ubah Format","fileFormat"],["pdf","Foto jadi PDF","filePdf"],["potong","Putar & Potong","filePotong"],["ocr","Foto jadi Teks","fileOcr"]],
 pdf:[["gabung","Gabung PDF","fileGabung"],["kecilpdf","Perkecil PDF","fileKecilPdf"]]
};
let fileBerandaPilihan=null;
$("#fileBeranda").onchange=e=>{
 const f=e.target.files[0];if(!f)return;fileBerandaPilihan=f;
 const jenis=f.type==="application/pdf"||f.name.toLowerCase().endsWith(".pdf")?"pdf":"foto";
 $("#namaFileBeranda").textContent=f.name+" · "+kb(f.size)+" — pilih alatnya:";
 const g=$("#cocokGrid");g.innerHTML="";
 ALAT_FILE[jenis].forEach(([alat,label,inputId])=>{
  const b=document.createElement("button");b.textContent=label;
  b.onclick=()=>{
   buka(alat);
   const input=document.getElementById(inputId);
   if(input){const dt=new DataTransfer();dt.items.add(fileBerandaPilihan);input.files=dt.files;input.dispatchEvent(new Event("change"))}
  };
  g.append(b);
 });
 $("#alatCocok").hidden=false;
};
$$("[data-siap]").forEach(b=>b.onclick=()=>{
 const panel=$("#langkah-"+b.dataset.siap),bukaPanel=panel.hidden;
 $$(".langkah").forEach(p=>p.hidden=true);panel.hidden=!bukaPanel;
});
