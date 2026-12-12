
const movies=[{title:'The Adventure Begins',year:2021,genre:'Action'},{title:'Quiet River',year:2019,genre:'Drama'},{title:'Laugh Out Loud',year:2022,genre:'Comedy'},{title:'Space Journey',year:2023,genre:'Sci-Fi'},{title:'Mystery House',year:2020,genre:'Mystery'},{title:'Ocean Life',year:2018,genre:'Documentary'},{title:'Fast Wheels',year:2024,genre:'Action'},{title:'Family Picnic',year:2021,genre:'Family'}];
const grid=document.getElementById('grid');const q=document.getElementById('q');
function render(){const term=q.value.trim().toLowerCase();const list=movies.filter(m=>m.title.toLowerCase().includes(term)||m.genre.toLowerCase().includes(term));grid.innerHTML=list.length?list.map(m=>`<div class="movie"><h3>${m.title}</h3><p>${m.year} · ${m.genre}</p></div>`).join(''):'<p class="muted">No movies found.</p>';}
document.getElementById('btn').addEventListener('click',render);q.addEventListener('input',render);render();
