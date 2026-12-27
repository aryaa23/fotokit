/* Format */
let imgF=null;
$("#fileFormat").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{imgF=await muat(f)}catch(err){imgF=null;$("#prevFormat").hidden=true;$("#btnFormat").disabled=true;pesan($("#tab-format"),GAGAL_FOTO);return}pesan($("#tab-format"),"");const p=$("#prevFormat");p.src=imgF.src;p.hidden=false;$("#btnFormat").disabled=false;$("#unduhFormat").hidden=true};
$("#btnFormat").onclick=async()=>{const f=fmt(),blob=await canvasBlob(gambar(imgF,imgF.naturalWidth,imgF.naturalHeight,f.dataset.ext==="jpg"?"#fff":""),f.dataset.fmt,.92);const a=$("#unduhFormat");a.href=URL.createObjectURL(blob);a.download="fotokit."+f.dataset.ext;a.hidden=false;a.click()};

if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js");

