console.log("hello world");


let h1 = document.querySelector("h1")
 
h1.innerHTML ="Hello Naman"
h1.style.color="red"

h1.addEventListener("click",function (params) {
    h1.innerHTML="Hello llllll"
    h1.style.color="green"
    
})

var bulb =document.querySelector('#bulb')
var btn = document.querySelector('button')
var bulbh = document.querySelector("#bulb h1")

var flag = 0
btn.addEventListener("click",()=>{
    if(flag===0){
        bulb.style.backgroundColor= "yellow"
        btn.innerHTML ="On"
        bulbh.innerHTML = "Bulb On"
        btn.style.color = "yellow"
        flag = 1
    }else{
           bulb.style.backgroundColor= "transparent"
        bulbh.innerHTML = "Bulb off "
        btn.style.color = "black"
        bulbh.style.color="gold"

        btn.innerHTML ="Off"
        flag = 0
    }
    

})


