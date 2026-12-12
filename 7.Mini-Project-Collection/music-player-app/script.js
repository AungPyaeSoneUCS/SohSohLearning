
const tracks=[{title:'Sunny Morning',artist:'Demo Artist',src:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'},{title:'Calm Evening',artist:'Demo Artist',src:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'},{title:'Night Drive',artist:'Demo Artist',src:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'}];
let i=0;const audio=new Audio();const title=document.getElementById('title');const artist=document.getElementById('artist');const playBtn=document.getElementById('play');const progress=document.getElementById('progress');const playlist=document.getElementById('playlist');
function load(idx){i=idx;audio.src=tracks[i].src;title.textContent=tracks[i].title;artist.textContent=tracks[i].artist;renderList();}
function renderList(){playlist.innerHTML=tracks.map((t,idx)=>`<li class="${idx===i?'active':''}" data-i="${idx}" style="cursor:pointer"><span>${t.title}</span><small class="muted">${t.artist}</small></li>`).join('');}
function playPause(){if(audio.paused){audio.play();playBtn.textContent='Pause';}else{audio.pause();playBtn.textContent='Play';}}
document.getElementById('play').onclick=playPause;
document.getElementById('next').onclick=()=>{load((i+1)%tracks.length);audio.play();playBtn.textContent='Pause';};
document.getElementById('prev').onclick=()=>{load((i-1+tracks.length)%tracks.length);audio.play();playBtn.textContent='Pause';};
playlist.addEventListener('click',e=>{const li=e.target.closest('[data-i]');if(!li)return;load(+li.dataset.i);audio.play();playBtn.textContent='Pause';});
audio.addEventListener('timeupdate',()=>{if(audio.duration)progress.value=(audio.currentTime/audio.duration)*100;});
progress.addEventListener('input',()=>{if(audio.duration)audio.currentTime=(progress.value/100)*audio.duration;});
audio.addEventListener('ended',()=>document.getElementById('next').click());
load(0);
