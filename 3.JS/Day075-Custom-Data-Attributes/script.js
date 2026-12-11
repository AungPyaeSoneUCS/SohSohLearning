// Day 075 - Custom Data Attributes (Advanced)
document.addEventListener("DOMContentLoaded", function () {
  const button = document.getElementById("actionBtn");
  const output = document.getElementById("output");

  if (button && output) {
    button.addEventListener("click", function () {
      output.textContent = "Day 075 (Custom Data Attributes) is working. JavaScript is connected!";
    });
  }

  // Canvas demo
  const canvas = document.getElementById("demoCanvas");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#dbeafe";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#2563eb";
    ctx.fillRect(20, 20, 120, 70);
    ctx.fillStyle = "#16a34a";
    ctx.beginPath();
    ctx.arc(230, 70, 35, 0, Math.PI * 2);
    ctx.fill();
  }

  // Dialog demo
  const openDialogBtn = document.getElementById("openDialogBtn");
  const closeDialogBtn = document.getElementById("closeDialogBtn");
  const demoDialog = document.getElementById("demoDialog");
  if (openDialogBtn && demoDialog) {
    openDialogBtn.addEventListener("click", function () { demoDialog.showModal(); });
  }
  if (closeDialogBtn && demoDialog) {
    closeDialogBtn.addEventListener("click", function () { demoDialog.close(); });
  }

  // Template demo
  const template = document.getElementById("cardTemplate");
  const target = document.getElementById("templateTarget");
  if (template && target && target.children.length === 0) {
    const clone = template.content.cloneNode(true);
    target.appendChild(clone);
  }
});
