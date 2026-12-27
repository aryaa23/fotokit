const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const kb=n=>n>=1048576?(n/1048576).toFixed(2)+" MB":Math.round(n/1024)+" KB";
const SEMUA=["kompres","pasfoto","format","bg","pdf","potong","gabung","kecilpdf","ocr","ttd"];
function tampilView(nama){
 $("#beranda").hidden=nama!=="beranda";
 const vf=$("#view-foto"),vd=$("#view-dokumen");
 if(vf)vf.hidden=nama!=="foto"; if(vd)vd.hidden=nama!=="dokumen";
 SEMUA.forEach(t=>$("#tab-"+t).hidden=true);
 $$("[data-strip]").forEach(b=>b.classList.toggle("aktif",b.dataset.strip===nama));
 window.scrollTo({top:0,behavior:"smooth"});
}
function buka(alat){$("#beranda").hidden=true;
 const vf=$("#view-foto"),vd=$("#view-dokumen"); if(vf)vf.hidden=true; if(vd)vd.hidden=true;
 SEMUA.forEach(t=>$("#tab-"+t).hidden=t!==alat);window.scrollTo({top:0,behavior:"smooth"})}
$$("[data-buka]").forEach(b=>b.onclick=()=>buka(b.dataset.buka));
$$("[data-kembali]").forEach(b=>b.onclick=()=>tampilView("beranda"));
$$("[data-strip]").forEach(b=>b.onclick=()=>tampilView(b.dataset.strip));
function chips(id){const el=$(id);el.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;[...el.children].forEach(x=>x.classList.toggle("aktif",x===b))});return()=>el.querySelector(".aktif")}
const target=chips("#targetChips"), ukuran=chips("#ukuranChips"), latar=chips("#latarChips"), fmt=chips("#formatChips");
function muat(file){return new Promise((res,rej)=>{const img=new Image();img.onload=()=>res(img);img.onerror=rej;img.src=URL.createObjectURL(file)})}
function canvasBlob(c,type,q){return new Promise(r=>c.toBlob(r,type,q))}
function gambar(img,w,h,bg){const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");if(bg){x.fillStyle=bg;x.fillRect(0,0,w,h)}x.drawImage(img,0,0,w,h);return c}

function muatScript(src){return new Promise((res,rej)=>{const s=document.createElement("script");s.src=src;s.onload=res;s.onerror=rej;document.head.append(s)})}


/* Rapikan mask: alpha lemah dibuang, alpha kuat dipadatkan, hilangkan bintik bocor */
async function bersihkanAlpha(blob){
 const img=await muat(blob),c=document.createElement("canvas");
 c.width=img.naturalWidth;c.height=img.naturalHeight;
 const x=c.getContext("2d");x.drawImage(img,0,0);
 const d=x.getImageData(0,0,c.width,c.height),p=d.data;
 for(let i=3;i<p.length;i+=4){
  const a=p[i];
  p[i]=a<110?0:a>190?255:Math.round((a-110)/80*255);
 }
 x.putImageData(d,0,0);
 return canvasBlob(c,"image/png");
}
