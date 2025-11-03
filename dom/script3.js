// var a = Math.random()*100;
// var num = Math.floor(a)
var h1 = document.querySelector("h1");
var btn = document.querySelector("#btn2");
var box = document.getElementById("box");
var numBtn = document.getElementById("btn1");
const bd = document.body;

// var r = Math.floor(Math.random()*255);
// var g = Math.floor(Math.random()*255);
// var b = Math.floor(Math.random()*255);

btn.addEventListener("click", () => {
  var r = Math.floor(Math.random() * 255);
  var g = Math.floor(Math.random() * 255);
  var b = Math.floor(Math.random() * 255);
  bd.style.backgroundColor = `rgb(${r},${g},${b})`;
  box.style.backgroundColor = `rgb(${r},${g},${b})`;
  box.innerHTML = `(${r},${g},${b})`;
});

numBtn.addEventListener("click", () => {
  h1.innerHTML = Math.floor(Math.random() * 100);
});
