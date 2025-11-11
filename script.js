
const btn = document.getElementById("bottone");
const textOn = "accendi";
const textOff = "spegni";
const spenta = document.getElementById("spenta");
    

btn.addEventListener('click', function () {
  if (btn.textContent.trim() === textOn) {
      btn.textContent = textOff;
  } else {
      btn.textContent = textOn;
  }
});
    
btn.addEventListener('click', function(){
  if (spenta.src.includes("white_lamp.png")){
      spenta.src = "./img/yellow_lamp.png";
  } else {
      spenta.src = "./img/white_lamp.png";
  }
});
