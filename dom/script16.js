let form =document.querySelector("form")
let user =document.querySelector("#value1")
let dec =document.querySelector("#value2")
let ImageInp =document.querySelector("#value3")
let main = document.querySelector("#main")
let arr=[{
    username: 'Ankit',
    dec:"Hello I Am Ankit",
    image:"https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWVuJTIwbW9kZWx8ZW58MHx8MHx8fDA%3D"

},]

form.addEventListener('submit',(e)=>{
e.preventDefault()
newObj= {
    username:user.value,
    dec:dec.value,
    image:ImageInp.value,
}
if(user.value=== ''){
    alert("Enter Details")
}else{
    arr.push(newObj)
}
makeCard()
form.reset()
})

let makeCard = ()=>{
    sum = ''
    arr.forEach((elem,idx)=>{   
        sum +=`  <div class="card">
                <img src='${elem.image}' alt="">
                <h2>${elem.username}</h2>
                <p>${elem.dec}</p>
                <button id ="${idx}">delete</button>
            </div>`

        console.log(elem.image)
        console.log(elem.dec)
        console.log(elem.username)
    })
    main.innerHTML= sum
}
makeCard()

main.addEventListener("click",(dets)=>{
arr.splice(dets.target.id,1)
makeCard(0)
})