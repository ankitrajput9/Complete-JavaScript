let users = [
  {
    user: "Rahul Sharma",
    status: "stranger",
    button: "Add Friend",
    profile:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bW9kZWx8ZW58MHx8MHx8fDA%3D",
    dec: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
  },
  {
    user: "Sneha Verma",
    status: "friend",
    button: "Remove Friend",
    profile: "https://randomuser.me/api/portraits/women/45.jpg",
    dec: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
  },
  {
    user: "Aman Gupta",
    status: "stranger",
    button: "Add Friend",
    profile: "https://randomuser.me/api/portraits/men/55.jpg",
    dec: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
  },
  {
    user: "Priya Singh",
    status: "friend",
    button: "Remove Friend",
    profile: "https://randomuser.me/api/portraits/women/60.jpg",
    dec: "lLorem ipsum dolor sit amet consectetur fdsfsfsf fefeweddffdd ",
  },
  {
    user: "Rohit Mehta",
    status: "stranger",
    button: "Add Friend",
    profile: "https://randomuser.me/api/portraits/men/72.jpg",
    dec: " sit amet consectetur adipisicing elit. Quisquam, quod",
  },
];

const makeCard = () => {
  cardSum = "";

  users.forEach((elem, idx) => {
    cardSum += ` <div class="card">
            <img src="${elem.profile}" alt="">
            <h1 id="title">${elem.user}</h1>
            <h5 id='${idx}' class="${elem.status}">${elem.status}</h5>
            <p id="${idx}">${elem.dec}</p>
            <button id="${idx}">${elem.button}</button>
        </div>`;
  });
  document.getElementById("main").innerHTML = cardSum;
};
makeCard();
const removeCard = () => {
  let main = document.querySelector("#main");
  main.addEventListener("click", (dets) => {
    let temp = users[dets.target.id];
    if (temp.status === "stranger") {
      temp.status = "friend";
      temp.button = "Remove friend";
      temp.dec.color = "green";
    } else {
      temp.status = "stranger";
      temp.button = "Add friend";
    }
    makeCard();
  });
};
removeCard();
