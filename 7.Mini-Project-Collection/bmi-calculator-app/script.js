
function calc(){const w=+document.getElementById('weight').value;const h=+document.getElementById('height').value/100;const out=document.getElementById('bmi');const status=document.getElementById('status');if(!w||!h){out.textContent='0';status.textContent='Enter values';return;}const bmi=w/(h*h);out.textContent=bmi.toFixed(1);let s='Normal';if(bmi<18.5)s='Underweight';else if(bmi<25)s='Normal';else if(bmi<30)s='Overweight';else s='Obese';status.textContent=s;}
document.getElementById('calc').addEventListener('click',calc);
