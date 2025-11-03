
// let box = document.getElementById("box")
// let topPos = 0;
// let leftPos = 600;

// document.addEventListener("keydown",(event)=> {

// // if(event.key === "ArrowUp")topPos -=80;
// // if(event.key === "ArrowDown")topPos +=80;
// if(event.key === "ArrowLeft")leftPos -=80;
// if(event.key === "ArrowRight")leftPos +=80;


// box.style.top = topPos + "px";
// box.style.left = leftPos + "px";
// box.style.transition=  "all ease 0.6s"


//     console.log(event.key);
// })


                                                // Second Box 
 
  const box=  document.getElementById("box");
  
  collected = ""
  document.addEventListener("keypress ",(e)=>{
collected += e.key;
box.textContent= collected;


  })

// ❌  document.addEventListener("keydown",(e)=>{

//     if(e.key=== "backspace"){
//         collected = collected.slice(0,-1)
//         box.textContent= collected
//         e.preventDefault();
//     }

//   })