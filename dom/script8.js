// const h1 = document.querySelector(' h1 span');
// const h2 = document.querySelector('h2 span');
// const h3 = document.querySelector('h3 span');


// document.addEventListener('mousemove', (e) => {
// h1.innerHTML = e.x
// h2.innerHTML =e.y
// console.log(e)

// });

const cursor = document.getElementById('cursor');
const h1 = document.querySelector("h1")
document.addEventListener('mousemove', (e) => {
cursor.style.left = e.x + 'px';
cursor.style.top  = e.y+"px"

})

h1.addEventListener("mouseenter",(e)=>{
    cursor.style.scale = 3.5

})
h1.addEventListener("mouseleave",(e)=>{
    cursor.style.scale = 1

})