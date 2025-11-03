let form = document.querySelector("form");
let addInput = document.querySelector("#input")
user = []

form.addEventListener("submit",(e)=>{
e.preventDefault()
newArr = [addInput.value]
user.push(newArr)
makeCart()
console.log(user)
addInput.value = ""

})
makeCart =()=>{
    let clutter = ""
    user.forEach((elem)=>{
        clutter+=` <li>${elem}<span>\u00d7</span></li>`
    })
    document.querySelector(".item").innerHTML = clutter
    let sapn = document.querySelectorAll("span");

    sapn.forEach((elem,idx)=>{
        elem.addEventListener("click",()=>{
       user.splice(idx , 1)
       makeCart()
        })
    })
}
