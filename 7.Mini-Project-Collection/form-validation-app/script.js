
const form=document.getElementById('form');
function set(id,msg){document.getElementById(id).textContent=msg;}
form.addEventListener('submit',e=>{e.preventDefault();let good=true;const name=nameEl.value.trim();const email=emailEl.value.trim();const pass=passEl.value;const confirm=confirmEl.value;set('eName','');set('eEmail','');set('ePass','');set('eConfirm','');set('ok','');const ok=document.getElementById('ok');
 if(name.length<3){set('eName','Name must be at least 3 characters.');good=false;}
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){set('eEmail','Enter a valid email.');good=false;}
 if(pass.length<6){set('ePass','Password must be at least 6 characters.');good=false;}
 if(confirm!==pass||!confirm){set('eConfirm','Passwords do not match.');good=false;}
 if(good){ok.textContent='Account created successfully (demo).';form.reset();}
});
const nameEl=document.getElementById('name');const emailEl=document.getElementById('email');const passEl=document.getElementById('pass');const confirmEl=document.getElementById('confirm');
