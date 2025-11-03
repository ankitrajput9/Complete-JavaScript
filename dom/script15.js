let form = document.querySelector("form")
let input = document.querySelector("#user")
let email = document.querySelector('#email')
user =[{username: 'Ankit',email:"ankit9630@gmail.com"}]
form.addEventListener("submit",(e)=>{
e.preventDefault()
newArr ={
    username: input.value,
    email : email.value
}
user.push(newArr)
makeUser()
input.value = ''
console.log(user)
    });
    makeUser = ()=>{
        sum = ""
        user.forEach((elem)=>{
sum +=`<li>${elem.username}<span>${elem.email}</span></li>`
        })
            document.querySelector("ul").innerHTML=sum
    }
    makeUser()