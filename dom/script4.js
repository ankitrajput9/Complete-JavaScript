//  const btn = document.querySelector("button");
// const box = document.getElementById("box");

// btn.addEventListener("click", () => {
//   let a = Math.random() * 90;
//   let b = Math.random() * 90;
//   let c = Math.random() * 360;

//   var r = Math.floor(Math.random() * 255);
//   var g = Math.floor(Math.random() * 255);
//   var d = Math.floor(Math.random() * 255);
//   box.style.backgroundColor = `rgb(${r},${g},${d})`;

//   box.style.top = a + "%";
//   box.style.left = b + "%";
//   box.style.rotate = c + "deg";
// });

const teams = [
  {
    shortname: "RCB",
    fullName: "Royal challenger Banglor",
    primary: "red",
    secondary: "black",
    img: "./img/RCB.jpeg",
    trophy: 1,
  },
  {
    shortname: "MI",
    fullName: "Mumbai Indians",
    primary: "Blue",
    secondary: "white",
    img: "./img/MI.jpeg",
    trophy: 5,
  },
  {
    shortname: "GT",
    fullName: "Gujrat Titan",
    primary: "rgb(28, 33, 55)",
    secondary: "rgb(255, 215, 0)",
    img: "./img/GT.jpeg",
    trophy: 1,
  },
  {
    shortname: "RCB",
    fullName: "Royal challenger Banglor",
    primary: "red",
    secondary: "black",
    img: "./img/RCB.jpeg",
    trophy: 1,
  },
  {
    shortname: "KKR",
    fullName: "Kolkata night riders",
    primary: "rgb(60, 22, 81)",
    secondary: "rgb(255, 215, 0)",
    img: "./img/KKR.jpeg",
    trophy: 2,
  },
  {
    shortname: "SRH",
    fullName: "Sunrises Hayedrabad",
    primary: "rgb(242, 101, 34)",
    secondary: "black",
    img: "./img/SRH.jpeg",
    trophy: 1,
  },
  {
    shortname: "CSK",
    fullName: "Chennai super Kings",
    primary: "rgba(255, 238, 0, 1)",
    secondary: "blue",
    img: "./img/csk.jpeg",
    trophy: 0,
  },
  {
    shortname: "RCB",
    fullName: "Royal challenger Banglor",
    primary: "red",
    secondary: "black",
    img: "./img/RCB.jpeg",
    trophy: 1,
  },
  {
    shortname: "DC",
    fullName: "Delhi Capital",
    primary: "rgb(23, 68, 155)",
    secondary: "white",
    img: "./img/DC.jpeg",
    trophy: 0,
  },
  {
    shortname: "LSG",
    fullName: "Lucknow Super Gaints",
    primary: "rgb(28, 154, 214)",
    secondary: "rgb(255, 153, 51)",
    img: "./img/LSG.jpeg",
    trophy: 0,
  },
  {
    shortname: "RCB",
    fullName: "Royal challenger Banglor",
    primary: "red",
    secondary: "black",
    img: "./img/RCB.jpeg",
    trophy: 1,
  },
  {
    shortname: "RR",
    fullName: "Rajsthan Royals ",
    primary: "rgb(234, 26, 142)",
    secondary: "rgb(4, 31, 140)",
    img: "./img/RR.jpeg",
    trophy: 1,
  },
  {
    shortname: "PBKS",
    fullName: "Punjab Kings",
    primary: "rgb(221, 31, 45)",
    secondary: "white",
    img: "./img/PBKS.jpeg",
    trophy: 0,
  },
];

const fuName = document.getElementById("user");
const achivment = document.getElementById("Achiv");
const btn = document.querySelector("button");
const rdm = document.getElementById("ran");
const who = document.getElementById("who");
const body = document.body;

btn.addEventListener("click", () => {
  let kon = Math.floor(Math.random() * teams.length);
  let guess = teams[kon].shortname;
  rdm.textContent = guess;
  fuName.innerHTML = teams[kon].fullName;
  Achiv.innerHTML = "Achivment : " + teams[kon].trophy + " trophies";
  rdm.style.backgroundColor = teams[kon].primary;
  rdm.style.color = teams[kon].secondary;
  fuName.style.backgroundColor = teams[kon].primary;
  fuName.style.color = teams[kon].secondary;
  body.style.backgroundImage = `url(${teams[kon].img})`;
  body.style.backgroundRepeat = "no-repeat";
  body.style.backgroundPosition = "center";
  body.style.backgroundSize = "cover";
});

// who.style.webkitBackgroundClip = "text";
// who.style.color = "transparent";
// who.style.backgroundImage = "linear-gradient(to right, red, orange, yellow, green, blue, indigo, violet,blue)";
who.style.color = "white"