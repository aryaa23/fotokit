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

