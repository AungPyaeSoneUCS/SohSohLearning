
const slides=[{src:'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=60',cap:'Mountain Landscape'},{src:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=60',cap:'Beach Sunset'},{src:'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=60',cap:'Nature View'},{src:'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1200&q=60',cap:'Green Valley'}];
let i=0;const img=document.getElementById('img');const cap=document.getElementById('caption');
function render(){img.src=slides[i].src;cap.textContent=(i+1)+' / '+slides.length+' - '+slides[i].cap;}
document.getElementById('next').onclick=()=>{i=(i+1)%slides.length;render();};
document.getElementById('prev').onclick=()=>{i=(i-1+slides.length)%slides.length;render();};
setInterval(()=>{i=(i+1)%slides.length;render();},4000);render();
