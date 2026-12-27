/* Beranda: pilih file, tampilkan alat cocok, file terbawa */
const ALAT_FILE={
 foto:[["kompres","Kompres","fileKompres"],["pasfoto","Pas Foto","filePas"],["bg","Hapus Background","fileBg"],["format","Ubah Format","fileFormat"],["pdf","Foto jadi PDF","filePdf"],["potong","Putar & Potong","filePotong"],["ocr","Foto jadi Teks","fileOcr"]],
 pdf:[["gabung","Gabung PDF","fileGabung"],["kecilpdf","Perkecil PDF","fileKecilPdf"]]
};
const BANYAK=["kompres","pdf","gabung"];
$("#fileBeranda").onchange=e=>{
 const files=[...e.target.files];if(!files.length)return;e.target.value="";
 const pdf=files.filter(f=>f.type==="application/pdf"||/\.pdf$/i.test(f.name)).length;
 const g=$("#cocokGrid");g.replaceChildren();$("#alatCocok").hidden=false;
 if(pdf&&pdf<files.length){$("#namaFileBeranda").textContent="Pilih foto saja atau PDF saja, jangan dicampur.";return}
 $("#namaFileBeranda").textContent=(files.length===1?files[0].name:files.length+" file")+" · pilih alatnya:";
 ALAT_FILE[pdf?"pdf":"foto"].filter(a=>files.length===1||BANYAK.includes(a[0])).forEach(([alat,label,inputId])=>{
  const b=document.createElement("button");b.textContent=label;
  b.onclick=()=>{
   buka(alat);
   const input=document.getElementById(inputId),dt=new DataTransfer();
   files.forEach(f=>dt.items.add(f));input.files=dt.files;input.dispatchEvent(new Event("change"));
  };
  g.append(b);
 });
};
$$("[data-siap]").forEach(b=>{b.setAttribute("aria-expanded","false");b.onclick=()=>{
 const panel=$("#langkah-"+b.dataset.siap),bukaPanel=panel.hidden;
 $$(".langkah").forEach(p=>p.hidden=true);$$("[data-siap]").forEach(x=>x.setAttribute("aria-expanded","false"));
 panel.hidden=!bukaPanel;b.setAttribute("aria-expanded",bukaPanel);
}});
