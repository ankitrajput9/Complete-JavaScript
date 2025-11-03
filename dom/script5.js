let box = document.getElementById("box");
const create = document.createElement("h1");
create.textContent = "Hello Ankit!";
const p = document.createElement("p");
p.textContent = " lets Make A paragraph using append child";
const btn = document.createElement("button");
btn.innerHTML = "Click";

box.appendChild(create);
box.appendChild(p);
box.appendChild(btn);

btn.addEventListener("click", () => {
  let a = Math.floor(Math.random() * 255);
  let b = Math.floor(Math.random() * 255);
  let c = Math.floor(Math.random() * 255);
  let d = Math.floor(Math.random() * 360);
  let e = Math.floor(Math.random() * 90);
  let f = Math.floor(Math.random() * 90);

  p.style.backgroundColor = `rgb(${a},${b},${c})`;
  p.style.rotate = d + "deg";
  p.style.top = e + "%";
  p.style.left = f + "%";

  p.style.borderRadius = "6px";
  p.style.padding = "8px 10px";
  p.style.color = "white";
});
