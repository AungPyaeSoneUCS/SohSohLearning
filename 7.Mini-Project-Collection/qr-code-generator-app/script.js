
const text=document.getElementById('text');const qr=document.getElementById('qr');
function gen(){const v=text.value.trim();if(!v){qr.removeAttribute('src');qr.alt='Enter text first';return;}qr.src='https://api.qrserver.com/v1/create-qr-code/?size=220x220&data='+encodeURIComponent(v);qr.alt='QR code';}
document.getElementById('gen').addEventListener('click',gen);
document.getElementById('clear').addEventListener('click',()=>{text.value='';qr.removeAttribute('src');});
text.addEventListener('keydown',e=>{if(e.key==='Enter')gen();});
