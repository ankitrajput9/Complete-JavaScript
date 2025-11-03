let btn =document.querySelector("button")
let h3 = document.querySelector("h3")
let inner = document.querySelector("#inner")

grow = 0

setHandle= ()=>{
     let int = setInterval(()=>{
        grow++
        h3.innerHTML = grow+"%"
        inner.style.width = grow+"%"
    },50)
    setTimeout(()=>{
    clearInterval(int)
},5000)
btn.removeEventListener("click",setHandle);
}
 let stop =btn.addEventListener("click",setHandle)
