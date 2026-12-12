
const data={"Yangon":{temp:32,condition:"Partly Cloudy",humidity:68,wind:12},"Mandalay":{temp:35,condition:"Sunny",humidity:45,wind:10},"Naypyidaw":{temp:34,condition:"Hot",humidity:50,wind:8},"Taunggyi":{temp:24,condition:"Cool Breeze",humidity:60,wind:9},"Sittwe":{temp:30,condition:"Rainy",humidity:82,wind:15}};
const city=document.getElementById('city');const out=document.getElementById('out');
city.innerHTML=Object.keys(data).map(c=>`<option value="${c}">${c}</option>`).join('');
function show(){const c=city.value;const w=data[c];out.innerHTML=`<div class="badge" style="margin-bottom:10px">${c}</div><div style="font-size:3rem;font-weight:800">${w.temp}°C</div><p style="margin:6px 0 14px;font-size:1.1rem">${w.condition}</p><div class="grid"><div class="panel"><small class="muted">Humidity</small><div class="total">${w.humidity}%</div></div><div class="panel"><small class="muted">Wind</small><div class="total">${w.wind} km/h</div></div></div>`;}
document.getElementById('show').addEventListener('click',show);city.addEventListener('change',show);show();
