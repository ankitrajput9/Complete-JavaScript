const menu =document.getElementById("menu")
const full = document.getElementById("full")
flag = 0

menu.addEventListener("click",()=>{

    if(flag == 0){
   full.style.left ='0'

   flag =1


}
    else{
        full.style.left ='-30%'
        flag =0
    }
})