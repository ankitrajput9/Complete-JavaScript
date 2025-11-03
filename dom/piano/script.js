




 const pianoKeys = {
     "s": "sound/d6.mp3",
     "d": "sound/do.mp3",
     "f": "sound/f6.mp3",
     "a": "sound/c6.mp3",                             // All piano Files
      "j": "sound/fa.mp3",
      "k": "sound/re.mp3",
      "l": "sound/si.mp3",
      ";": "sound/sol.mp3"
    };
    let h1 = document.querySelector("h1")


document.addEventListener("keydown",(e)=>{
    const piaooo = (node)=>{
        let audio = new Audio(node)                 // Use all with the help of function       
        audio.play()

    }
    
    if(pianoKeys[e.key]){
        piaooo(pianoKeys[e.key])                          //Use all with the help of function
    }


// let a = new Audio(pianoKeys[e.key])
// let s = new Audio(pianoKeys[e.key])
// let d = new Audio(pianoKeys[e.key])
// let f = new Audio(pianoKeys[e.key])                          One by One 
// let j = new Audio(pianoKeys[e.key])
// let k = new Audio(pianoKeys[e.key])
// let l = new Audio(pianoKeys[e.key])
// let semicolon = new Audio(pianoKeys[e.key])
    // console.log(e.code)

// if(e.code==="KeyA"){
//     console.log("A clicked")
// piaooo(pianoKeys[e.key])
//     // a.play()
// }if(e.code==="KeyS"){
//     console.log("S clicked")
//     s.play()
// }if(e.code==="KeyD"){
//     console.log("D clicked")
//     d.play()
// }if(e.code==="KeyF"){
//     console.log("F clicked")                              //Use One by One
//     f.play()
// }if(e.code==="KeyJ"){
//     console.log("J clicked")
//     j.play()
// }if(e.code==="KeyK"){
//     console.log("K clicked")
//     k.play()
// }if(e.code==="KeyL"){
//     console.log("L clicked")
//     l.play()
// }if(e.code==="Semicolon"){
//     console.log("; clicked")
//     semicolon.play()
// }
  
})