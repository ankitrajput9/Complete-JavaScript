const card =document.querySelectorAll('.blog-card')
const darkBtn = document.getElementById('dark')
const lightBtn = document.getElementById('light')
const body = document.body
const h1 = document.querySelectorAll('h1')
const p = document.querySelectorAll('p')

const flag = 0 ;

darkBtn.addEventListener('click',()=>{
card.forEach((e)=>{
    e.style.backgroundColor = '#686467ff'
    e.style.color = 'black'
    body.style.backgroundColor = '#333'
    lightBtn.style.color = 'black'
    lightBtn.style.backgroundColor ="#bebebeff"
    lightBtn.style.border='2px solid white'
    darkBtn.style.color = 'black'
    darkBtn.style.backgroundColor ="#208cadff"
    darkBtn.style.border='2px solid #f1f1ffff'
    e.style.border='2px solid white'
    h1.forEach((e)=>{
        e.style.color = '#ffffffa1'

        // if you want hover effect on h1

        // e.addEventListener('mouseleave',()=>{
        //     e.style.color = '#208cadff'
        // })
    })
    p.forEach((e)=>{
        e.style.fontStyle = 'bold'
    })

})

})

lightBtn.addEventListener('click',()=>{
    card.forEach((e)=>{
        e.style.backgroundColor = ''
        e.style.color = 'black'
        body.style.backgroundColor = 'white'
         lightBtn.style.color = 'white'
    lightBtn.style.backgroundColor ="#208cadff"
    lightBtn.style.border='2px solid #000000ff'
        darkBtn.style.color = 'black'
    darkBtn.style.backgroundColor ="#bebebeff"
    darkBtn.style.border='2px solid black'
     h1.forEach((e)=>{
        e.style.color = '#787c7eff'
    })

    })
})