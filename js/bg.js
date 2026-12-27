/* Hapus background: model AI jalan di HP, diunduh sekali saat pertama dipakai */
let fileBg=null;
$("#fileBg").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{fileBg=await siapkan(f)}catch(err){$("#infoBg").textContent=GAGAL_FOTO;return}const p=$("#prevBg");p.src=URL.createObjectURL(fileBg);p.hidden=false;$("#btnBg").disabled=false;$("#hasilBg").hidden=true;$("#unduhBg").hidden=true};
$("#btnBg").onclick=async()=>{const btn=$("#btnBg"),info=$("#infoBg");btn.disabled=true;btn.textContent="Memproses...";
 try{$("#barBg").hidden=false;info.textContent="Mengunduh model AI (sekali saja, sekitar 80 MB)...";
  const {removeBackground}=await import("https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.7.0/+esm");
  info.textContent="Menghapus background...";
  const blob=await bersihkanAlpha(await removeBackground(fileBg,{model:"isnet_fp16",progress:(k,cur,tot)=>{if(tot){const pc=Math.round(cur/tot*100);info.textContent=`Mengunduh model AI ${pc}% (sekali saja)...`;$("#barBg i").style.width=Math.max(8,pc)+"%"}}}));
  const url=URL.createObjectURL(blob),img=$("#hasilBg");img.src=url;img.hidden=false;
  const a=$("#unduhBg");a.href=url;a.hidden=false;$("#barBg").hidden=true;info.textContent="Berhasil, background sudah transparan.";
 }catch(err){$("#barBg").hidden=true;info.textContent="Gagal memproses. Cek koneksi lalu coba lagi, atau pakai foto yang lebih kecil."}
 btn.disabled=false;btn.textContent="Hapus background"};

$("#btnSemua").onclick=()=>{[...$("#daftarHasil").querySelectorAll("a[download]")].forEach((a,i)=>setTimeout(()=>a.click(),i*400))};
$$(".drop").forEach(d=>{
 d.addEventListener("dragover",e=>{e.preventDefault();d.classList.add("sereting")});
 d.addEventListener("dragleave",()=>d.classList.remove("sereting"));
 d.addEventListener("drop",e=>{e.preventDefault();d.classList.remove("sereting");const input=d.querySelector("input[type=file]");if(input&&e.dataTransfer.files.length){input.files=e.dataTransfer.files;input.dispatchEvent(new Event("change"))}});
});

