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

