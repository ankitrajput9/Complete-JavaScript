let users = [
  {
    name: "Rahul Sharma",
    status: "stranger",
    button: "Add Friend",
    profile: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Sneha Verma",
    status: "friend",
    button: "Remove Friend",
    profile: "https://randomuser.me/api/portraits/women/45.jpg"
  },
  {
    name: "Aman Gupta",
    status: "stranger",
    button: "Add Friend",
    profile: "https://randomuser.me/api/portraits/men/55.jpg"
  },
  {
    name: "Priya Singh",
    status: "friend",
    button: "Remove Friend",
    profile: "https://randomuser.me/api/portraits/women/60.jpg"
  },
  {
    name: "Rohit Mehta",
    status: "stranger",
    button: "Add Friend",
    profile: "https://randomuser.me/api/portraits/men/72.jpg"
  }
];
let main = document.querySelector("#main");
sum = '';
users.forEach((user,id) => {
    sum+= ` <div id="card">
            <img src="${user.profile}" alt="">
            <h1>${user.name}</h1>
            <h5 class='${user.status}'>${user.status}</h5>
            <button id="${id}">${user.button}</button>
        </div>`
})
main.innerHTML = sum;

main.addEventListener('click',(dets)=>{
    console.log(users[dets.target.id].name)
})  



