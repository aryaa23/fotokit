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

