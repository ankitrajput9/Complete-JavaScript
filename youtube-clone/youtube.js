const Sider = document.getElementById("Sider");
const logo = document.getElementById("toggle");
const sider = document.getElementById("sider");
const you = document.getElementById("you");
const siderCenter =document.getElementById("sider-center")
const Line1 = document.querySelectorAll(".Line1")
flag = 0;

console.log(Line1)
logo.addEventListener("click", () => {
  if (flag === 0) {
    Sider.style.left = "0";
    sider.style.display = "none";
    Sider.style.position = 'fixed'

    Line1.forEach(line=>{
      line.style.paddingLeft ="140px "
      line.style.marginLeft ="65px"

    })
    flag = 1;
  } else {
    Sider.style.left = "-17%";
    sider.style.display = "";

    Line1.forEach(line=>{
      line.style.padding ="5px 55px"
    line.style.marginLeft ="35px"

    })
    flag = 0;
  }
});

you.addEventListener("click",()=>{

  if(flag==0){
    siderCenter.style.display= 'none'
    you.innerHTML= 'You<i class="ri-arrow-right-s-line"></i>'
    flag =1
  }else{
    siderCenter.style.display= ''
      you.innerHTML='You<i class="ri-arrow-down-s-line"></i>'
    flag =0

  }
})
