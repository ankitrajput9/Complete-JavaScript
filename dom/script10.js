// const h1 =document.querySelector("h1")

// document.addEventListener("keydown",(e)=>{


//     h1.textContent= e.key
// })

const img =document.querySelector("img")

let numX= 0
let numY =0

document.addEventListener('keydown',(e)=>{
// console.log(e.code)
    if(e.code === "ArrowRight"){    }
    if(e.code === "ArrowLeft"){
        numX -=10
    }if(e.code === "ArrowUp"){
        numY -=10
    }if(e.code === "ArrowDown"){
        numY +=10
    }
    img.style.left= numX+'px'
    img.style.top= numY+'px'

})