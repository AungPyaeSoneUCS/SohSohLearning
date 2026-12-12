
let ms=0,timer=null;const d=document.getElementById('display');
function fmt(n){const h=String(Math.floor(n/3600000)).padStart(2,'0');const m=String(Math.floor((n%3600000)/60000)).padStart(2,'0');const s=String(Math.floor((n%60000)/1000)).padStart(2,'0');return `${h}:${m}:${s}`;}
function render(){d.textContent=fmt(ms);} 
function start(){if(timer)return;const startAt=Date.now()-ms;timer=setInterval(()=>{ms=Date.now()-startAt;render();},200);} 
function pause(){clearInterval(timer);timer=null;} 
function reset(){pause();ms=0;render();}
document.getElementById('start').onclick=start;document.getElementById('pause').onclick=pause;document.getElementById('reset').onclick=reset;render();
