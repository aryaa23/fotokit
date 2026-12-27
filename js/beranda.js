/* Beranda: pilih file, tampilkan alat cocok, file terbawa */
const ALAT_FILE={
 foto:[["kompres","Kompres","fileKompres"],["pasfoto","Pas Foto","filePas"],["bg","Hapus Background","fileBg"],["format","Ubah Format","fileFormat"],["pdf","Foto jadi PDF","filePdf"],["potong","Putar & Potong","filePotong"],["ocr","Foto jadi Teks","fileOcr"]],
 pdf:[["gabung","Gabung PDF","fileGabung"],["kecilpdf","Perkecil PDF","fileKecilPdf"]]
};
let fileBerandaPilihan=null;
$("#fileBeranda").onchange=e=>{
 const files=[...e.target.files];const f=files[0];if(!f)return;fileBerandaPilihan=f;
 const jenis=f.type==="application/pdf"||f.name.toLowerCase().endsWith(".pdf")?"pdf":"foto";
 $("#namaFileBeranda").textContent=(files.length>1?files.length+" file dipilih":f.name+" · "+kb(f.size))+" — pilih alatnya:";
 const g=$("#cocokGrid");g.innerHTML="";
 ALAT_FILE[jenis].forEach(([alat,label,inputId])=>{
  const b=document.createElement("button");b.textContent=label;
  b.onclick=()=>{
   buka(alat);
   const input=document.getElementById(inputId);
   if(input){const dt=new DataTransfer();files.forEach(x=>dt.items.add(x));input.files=dt.files;input.dispatchEvent(new Event("change"))}
  };
  g.append(b);
 });
 $("#alatCocok").hidden=false;
};
$$("[data-siap]").forEach(b=>b.onclick=()=>{
 const panel=$("#langkah-"+b.dataset.siap),bukaPanel=panel.hidden;
 $$(".langkah").forEach(p=>p.hidden=true);panel.hidden=!bukaPanel;
});
