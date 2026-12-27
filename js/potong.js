/* Putar & potong */
let imgPotong=null,sudut=0,cermin=false,kotak=false,zoomP=1,geserPX=0,geserPY=0;
function gambarPotong(){
 if(!imgPotong)return;
 const c=$("#canvasPotong"),x=c.getContext("2d");
 let sw=imgPotong.naturalWidth/zoomP,sh=imgPotong.naturalHeight/zoomP,sx=(imgPotong.naturalWidth-sw)/2+geserPX,sy=(imgPotong.naturalHeight-sh)/2+geserPY;
 if(kotak){const s=Math.min(sw,sh);sx+=(sw-s)/2;sy+=(sh-s)/2;sw=sh=s}
 const putar=sudut%180!==0;
 c.width=putar?sh:sw;c.height=putar?sw:sh;c.hidden=false;
 x.save();x.translate(c.width/2,c.height/2);x.rotate(sudut*Math.PI/180);x.scale(cermin?-1:1,1);
 x.drawImage(imgPotong,sx,sy,sw,sh,-sw/2,-sh/2,sw,sh);x.restore();
}
$("#filePotong").onchange=async e=>{const f=e.target.files[0];if(!f)return;imgPotong=await muat(f);sudut=0;cermin=false;kotak=false;zoomP=1;geserPX=geserPY=0;$("#zoomPotong").value=100;$("#btnPotong").disabled=false;gambarPotong()};
$("#btnPutarKiri").onclick=()=>{sudut=(sudut+270)%360;gambarPotong()};
$("#btnPutarKanan").onclick=()=>{sudut=(sudut+90)%360;gambarPotong()};
$("#btnBalik").onclick=()=>{cermin=!cermin;gambarPotong()};
$("#btnKotak").onclick=()=>{kotak=true;gambarPotong()};
$("#btnAsli").onclick=()=>{sudut=0;cermin=false;kotak=false;zoomP=1;geserPX=geserPY=0;$("#zoomPotong").value=100;gambarPotong()};
$("#zoomPotong").oninput=e=>{zoomP=e.target.value/100;gambarPotong()};
$("#btnZoomIn").onclick=()=>{const z=$("#zoomPotong");z.value=Math.min(300,+z.value+25);zoomP=z.value/100;gambarPotong()};
$("#btnZoomOut").onclick=()=>{const z=$("#zoomPotong");z.value=Math.max(50,+z.value-25);zoomP=z.value/100;gambarPotong()};
$("#btnPotong").onclick=async()=>{const blob=await canvasBlob($("#canvasPotong"),"image/jpeg",.92);const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="kecilfoto-potong.jpg";a.click()};

/* Cubit zoom + geser pakai tangan di Putar & Potong */
const cvP=$("#canvasPotong"),jari=new Map();let jarakAwal=0,zoomAwal=1,seretP=null;
cvP.style.touchAction="none";
cvP.addEventListener("pointerdown",e=>{jari.set(e.pointerId,{x:e.clientX,y:e.clientY});cvP.setPointerCapture(e.pointerId);
 if(jari.size===2){const p=[...jari.values()];jarakAwal=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);zoomAwal=zoomP;seretP=null}
 else seretP={x:e.clientX,y:e.clientY}});
cvP.addEventListener("pointermove",e=>{
 if(!jari.has(e.pointerId))return;jari.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(jari.size===2&&jarakAwal){
  const p=[...jari.values()],j=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);
  zoomP=Math.min(3,Math.max(.5,zoomAwal*j/jarakAwal));$("#zoomPotong").value=Math.round(zoomP*100);gambarPotong();
 }else if(seretP&&imgPotong){
  const r=cvP.getBoundingClientRect(),k=cvP.width/r.width;
  geserPX-=(e.clientX-seretP.x)*k/zoomP;geserPY-=(e.clientY-seretP.y)*k/zoomP;
  seretP={x:e.clientX,y:e.clientY};gambarPotong();
 }});
const lepasP=e=>{jari.delete(e.pointerId);if(jari.size<2)jarakAwal=0;if(!jari.size)seretP=null};
cvP.addEventListener("pointerup",lepasP);cvP.addEventListener("pointercancel",lepasP);

$$("[data-strip]").forEach(b=>b.onclick=()=>{
 SEMUA.forEach(t=>$("#tab-"+t).hidden=true);$("#beranda").hidden=false;
 $$("[data-strip]").forEach(x=>x.classList.toggle("aktif",x===b));
 const tujuan=b.dataset.strip==="foto"?$$(".kategori")[0]:b.dataset.strip==="dokumen"?$$(".kategori")[1]:null;
 window.scrollTo({top:tujuan?tujuan.offsetTop-16:0,behavior:"smooth"});
});

