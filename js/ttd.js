/* Tanda tangan */
const cvT=$("#canvasTtd"),xT=cvT.getContext("2d");
xT.lineWidth=5;xT.lineCap="round";xT.lineJoin="round";xT.strokeStyle="#172033";
let gambarTtd=false,adaTtd=false;
function posTtd(e){const r=cvT.getBoundingClientRect();return{x:(e.clientX-r.left)*cvT.width/r.width,y:(e.clientY-r.top)*cvT.height/r.height}}
cvT.addEventListener("pointerdown",e=>{gambarTtd=true;const p=posTtd(e);xT.beginPath();xT.moveTo(p.x,p.y);cvT.setPointerCapture(e.pointerId)});
cvT.addEventListener("pointermove",e=>{if(!gambarTtd)return;const p=posTtd(e);xT.lineTo(p.x,p.y);xT.stroke();adaTtd=true});
["pointerup","pointercancel"].forEach(n=>cvT.addEventListener(n,()=>gambarTtd=false));
$("#btnHapusTtd").onclick=()=>{xT.clearRect(0,0,cvT.width,cvT.height);adaTtd=false};
$("#btnTtd").onclick=async()=>{if(!adaTtd){$("#infoTtd").textContent="Tanda tangan dulu di kotak, baru unduh.";return}const blob=await canvasBlob(cvT,"image/png");const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="tanda-tangan.png";a.click()};

