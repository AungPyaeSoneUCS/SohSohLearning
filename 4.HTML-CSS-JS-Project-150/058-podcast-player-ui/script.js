const tracks=[{title:'SoundHelix Song 1',src:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'},{title:'SoundHelix Song 2',src:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'},{title:'SoundHelix Song 3',src:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'}];
let current=0; const player=document.getElementById('player'); const now=document.getElementById('nowPlaying'); const list=document.getElementById('playlist');
function load(i){current=i; player.src=tracks[i].src; now.textContent='Now Playing: '+tracks[i].title; render(); player.play().catch(()=>{});} 
function render(){list.innerHTML=tracks.map((t,i)=>`<li><span>${i===current?'▶ ':''}${t.title}</span><button onclick="load(${i})">Play</button></li>`).join('');}
document.getElementById('nextBtn').onclick=()=>load((current+1)%tracks.length);
document.getElementById('prevBtn').onclick=()=>load((current-1+tracks.length)%tracks.length);
player.onended=()=>load((current+1)%tracks.length);
render(); player.src=tracks[0].src; now.textContent='Now Playing: '+tracks[0].title;