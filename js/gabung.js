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

