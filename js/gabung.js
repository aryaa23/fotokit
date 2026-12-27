/* Gabung PDF */
const daftarGabung=daftarFile("#fileGabung","#listGabung",isi=>{$("#infoGabung").textContent=isi.length===1?"1 PDF dipilih, tambah minimal 1 lagi":isi.length?isi.length+" PDF, digabung sesuai urutan di bawah":"";$("#btnGabung").disabled=isi.length<2;$("#unduhGabung").hidden=true});
$("#btnGabung").onclick=async()=>{
 const btn=$("#btnGabung"),isi=daftarGabung();btn.disabled=true;btn.textContent="Menggabungkan...";
 try{
  if(!window.PDFLib)await muatScript("https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js");
  const out=await PDFLib.PDFDocument.create();
  for(const f of isi){
   const src=await PDFLib.PDFDocument.load(await f.arrayBuffer());
   (await out.copyPages(src,src.getPageIndices())).forEach(p=>out.addPage(p));
  }
  const a=$("#unduhGabung");a.href=URL.createObjectURL(new Blob([await out.save()],{type:"application/pdf"}));a.hidden=false;a.click();
  $("#infoGabung").textContent="Berhasil, "+isi.length+" PDF sudah jadi satu.";
 }catch(e){$("#infoGabung").textContent="Gagal menggabungkan, cek file PDF-nya ya."}
 btn.disabled=false;btn.textContent="Gabung jadi satu PDF";
};

