/* OCR foto jadi teks */
let fileOcr=null;
$("#fileOcr").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{fileOcr=await siapkan(f)}catch(err){$("#infoOcr").textContent=GAGAL_FOTO;return}$("#hasilOcr").hidden=true;$("#btnSalinOcr").hidden=true;$("#infoOcr").textContent="";const p=$("#prevOcr");p.src=URL.createObjectURL(fileOcr);p.hidden=false;$("#btnOcr").disabled=false};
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

