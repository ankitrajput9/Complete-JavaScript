let users = [
  {
    dp: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=200",
    status:
      "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?w=200",
    username: "rahul sharma",
  },
  {
    dp: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200",
    status:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200",
    username: "priya verma",
  },
  {
    dp: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=200",
    status:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
    username: "aman gupta",
  },
  {
    dp: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200",
    status:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200",
    username: "sneha rao",
  },
  {
    dp: "https://images.unsplash.com/photo-1546961329-78bef0414d7c?w=200",
    status: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=200",
    username: "vikram patel",
  },
];

sum = "";
users.forEach((elem, idx) => {
  sum += ` <div id="${idx}" class="status">
            <img src="${elem.dp}" alt="">
            <h3>${elem.username}</h3>
        </div>`;
});
let allStatus = document.getElementById("allStatus");
allStatus.innerHTML = sum;
let full = document.getElementById("full");
let inner = document.getElementById("inner");
let statusImg = document.querySelector(".status img")


allStatus.addEventListener("click", (dets) => {
  let grow = 0;
  let man = users[dets.target.id];
  
  let handleFull = ()=>{
    full.style.backgroundImage = `url(${man.status})`;
    full.style.display = "none";
    
  }

  let int = setInterval(() => {
    grow++;
    full.style.display = "block";
    inner.style.width = `${grow}%`;
  }, 50);

  setTimeout(() => {
  handleFull()
    clearInterval(int);
  }, 5000);
});
