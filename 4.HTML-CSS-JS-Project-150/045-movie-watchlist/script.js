const movies=[{id:1,title:'Inception',year:2010,genre:'Sci-Fi'},{id:2,title:'Interstellar',year:2014,genre:'Sci-Fi'},{id:3,title:'The Dark Knight',year:2008,genre:'Action'},{id:4,title:'Spirited Away',year:2001,genre:'Animation'},{id:5,title:'Parasite',year:2019,genre:'Thriller'},{id:6,title:'Coco',year:2017,genre:'Animation'}];
let watchlist=[];
const moviesEl=document.getElementById('movies'); const watchEl=document.getElementById('watchlist'); const search=document.getElementById('search');
function renderMovies(list=movies){moviesEl.innerHTML=list.map(m=>`<div class="panel"><h3>${m.title}</h3><p class="muted">${m.year} • ${m.genre}</p><button onclick="addWatch(${m.id})">Add to Watchlist</button></div>`).join('')||'<p class="muted">No movies found.</p>';}
function addWatch(id){const m=movies.find(x=>x.id===id); if(!watchlist.find(x=>x.id===id)) watchlist.push(m); renderWatch();}
function removeWatch(id){watchlist=watchlist.filter(x=>x.id!==id); renderWatch();}
function renderWatch(){watchEl.innerHTML=watchlist.length?watchlist.map(m=>`<li><span>${m.title} (${m.year})</span><button class="danger" onclick="removeWatch(${m.id})">Remove</button></li>`).join(''):'<li class="muted">No movies in watchlist.</li>';}
function doSearch(){const q=search.value.toLowerCase(); renderMovies(movies.filter(m=>m.title.toLowerCase().includes(q)||m.genre.toLowerCase().includes(q)));}
document.getElementById('searchBtn').onclick=doSearch; search.oninput=doSearch; renderMovies(); renderWatch();