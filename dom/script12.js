                                            //    SCSS 
 //  Live Saas
// Nesting - @include
// Partials - create using _button and then import it in our scss file,
let arr = [
  {
    user: "Ankit",
    age: 24,
    city: "Bhopal",
    dec: "Hello,I Am ankit",
  },
  {
    user: "Naman",
    age: 20,
    city: "Bhopal",
    dec: "Hello,I Am Naman",
  },
  {
    user: "Yug",
    age: 24,
    city: "Bhopal",
    dec: "Yuu jug,jug,jiyo",
  },
  {
    user: "Yash",
    age: 24,
    city: "Bhopal",
    dec: "Yash is a blooded coder",
  },
];
let box = document.querySelector("#box");
let crd = document.querySelector(".card");
let card = "";
arr.forEach((e) => {
  card += ` <div class="card">
                <img src="../Images/card1.webp" alt="">
                <h1>${e.user},${e.age}</h1>
                <h3>${e.city}</h3>
                <p>${e.dec}</p>
            </div>`;
});
box.innerHTML = card;
let cards = document.querySelectorAll(".card");
cards.forEach((c) => {
  c.addEventListener("click", () => {
    c.style.backgroundColor = "lightblue";
  });
});
