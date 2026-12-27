/* Foto jadi PDF */
const daftarPdf=daftarFile("#filePdf","#listPdf",isi=>{$("#infoPdf").textContent=isi.length?isi.length+" foto, tiap foto satu halaman":"";$("#btnPdf").disabled=!isi.length;$("#unduhPdf").hidden=true});
$("#btnPdf").onclick=async()=>{
 const btn=$("#btnPdf"),isi=daftarPdf();btn.disabled=true;btn.textContent="Membuat PDF...";
 try{
  if(!window.jspdf)await muatScript("https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js");
  const {jsPDF}=window.jspdf,doc=new jsPDF({unit:"mm",format:"a4"});
  for(let i=0;i<isi.length;i++){
   const img=await muat(isi[i]),c=gambar(img,img.naturalWidth,img.naturalHeight,"#fff");
   const url=c.toDataURL("image/jpeg",.9),r=Math.min(190/img.naturalWidth,277/img.naturalHeight);
   if(i)doc.addPage();
   doc.addImage(url,"JPEG",(210-img.naturalWidth*r)/2,(297-img.naturalHeight*r)/2,img.naturalWidth*r,img.naturalHeight*r);
  }
  const a=$("#unduhPdf");a.href=URL.createObjectURL(doc.output("blob"));a.hidden=false;a.click();
  $("#infoPdf").textContent="Berhasil, PDF "+isi.length+" halaman sudah dibuat.";
 }catch(e){$("#infoPdf").textContent="Gagal membuat PDF, cek koneksi dan fotonya lalu coba lagi."}
 btn.disabled=false;btn.textContent="Buat PDF";
};
