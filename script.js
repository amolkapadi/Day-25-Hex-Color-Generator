
function generateColor() {
  const hex = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");

  document.body.style.backgroundColor = hex;
  document.getElementById("colorBox").style.backgroundColor = hex;
  document.getElementById("hexCode").textContent = hex;
}
