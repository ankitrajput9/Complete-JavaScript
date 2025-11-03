                                              //    setAttribute And getAttribute
                                    
                                              
                                              
//   const img1 =document.getElementById("img1")
//   const img2 =document.getElementById("img2")
//   const btn = document.querySelector("button")
//   flag=0
  
//   btn.addEventListener("click", () => {
//    let imgSrc1 = img1.getAttribute('src')
//    let imgSrc2 = img2.getAttribute('src')

// img1.setAttribute("src",imgSrc2)
// img2.setAttribute("src",imgSrc1)

// img1.style.transition = "all ease 0.4s"
// img2.style.transition = "all ease 0.4s"

// if(flag==0){
//     img1.style.boxShadow="-10px 12px 10px grey"
//     img2.style.boxShadow="-10px 12px 10px grey"
// flag=1
// }
// else{
//     img1.style.boxShadow="10px 12px 10px grey"
//     img2.style.boxShadow="10px 12px 10px grey"
//     flag=0
// }

   

//     }
// )
      
                                                 //  CREATE ELEMENT And Append child


const btn = document.querySelector("button");
const body = document.body;
btn.addEventListener("click", () => {
    const img = document.createElement("img");
    body.appendChild(img);
  let hig = Math.random() * 100;
  let x = Math.random() * 90;
  let y = Math.random() * 200;
  let rot = Math.random() * 360;
  img.setAttribute(
    "src",
    "https://imgs.search.brave.com/gAZRoBXgj9yhXUTq787Kv1a-N7gbnWWz0L0mI0AXP4A/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/bmljZXBuZy5jb20v/cG5nL2Z1bGwvNDU4/LTQ1ODY4MzBfZG9y/YS10aGUtZXhwbG9y/ZXItYm9vdHMtZG9y/YS1wbmcucG5n"
  );
  img.style.height = "hig" + "px";
  img.style.width = y + "px";
  img.style.rotate = rot + "deg";
  img.style.position = "absolute";
  img.style.top = x + "%";
  img.style.left = hig + "%";
});
