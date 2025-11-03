// let selectAll = document.querySelectorAll(".text")
// let output = document.querySelector(".change")


// selectAll.forEach((elem) => {
//     elem.addEventListener("click", (e) => {

//         output.innerHTML= elem.innerHTML
//     })

// })

let all = document.querySelectorAll("img")
let play = document.querySelector(".pool")
all.forEach((elem)=>{ 
  elem.addEventListener("click",(det)=>{
    let Up=  Math.random()*80
    let rt=  Math.random()*90
    let rot = Math.random()*360
    let get1 = elem.getAttribute("src")
    let img = document.createElement("img")
    img.setAttribute("src",get1)  
    img.style.position="absolute"
    img.style.top= Up+"%"
    img.style.left= rt+"%"
    img.style.rotate= rot+"deg"
    play.appendChild(img)})
})


