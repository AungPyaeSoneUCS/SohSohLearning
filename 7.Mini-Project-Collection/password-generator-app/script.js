
const out=document.getElementById('out');const len=document.getElementById('len');const lenVal=document.getElementById('lenVal');
len.addEventListener('input',()=>lenVal.textContent=len.value);
function gen(){const sets=[];if(upper.checked)sets.push('ABCDEFGHJKLMNPQRSTUVWXYZ');if(lower.checked)sets.push('abcdefghijkmnopqrstuvwxyz');if(nums.checked)sets.push('23456789');if(syms.checked)sets.push('!@#$%&*?');if(!sets.length){out.value='';msg.textContent='Select at least one option.';return;}const all=sets.join('');let pass='';for(let i=0;i<+len.value;i++)pass+=all[Math.floor(Math.random()*all.length)];out.value=pass;msg.textContent='Password generated.';}
document.getElementById('gen').addEventListener('click',gen);
document.getElementById('copy').addEventListener('click',async()=>{if(!out.value)return;try{await navigator.clipboard.writeText(out.value);msg.textContent='Copied!';}catch(e){msg.textContent='Copy failed.';}});
gen();
