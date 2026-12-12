
function calc(){const bill=+document.getElementById('bill').value||0;const tipPct=+document.getElementById('tip').value;const people=Math.max(1,Math.floor(+document.getElementById('people').value||1));const tip=bill*tipPct/100;const total=bill+tip;document.getElementById('tipOut').textContent='$'+tip.toFixed(2);document.getElementById('totalOut').textContent='$'+total.toFixed(2);document.getElementById('perOut').textContent='$'+(total/people).toFixed(2);} 
document.getElementById('calc').addEventListener('click',calc);
['bill','tip','people'].forEach(id=>document.getElementById(id).addEventListener('input',calc));
