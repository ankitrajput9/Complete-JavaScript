// var user ={
// username: "Ankit",
// age: 23,
// city:"Bhopal",
// isGoodIn:true, 
// skills:['Web developeer','react.js','JavaScript',"Next Js"]

// }
// console.log(user.username,user.age,user.city,user.isGoodIn,user.skills)

// user.skills.forEach(function (elem) {
//     console.log(elem)
    
// })



var obj ={
    username:"ankit",
    city:"Bhopal",
    greet:()=>{
        console.log("hello")
    },
    skills:["Js",'React','Web Dev'],
    isGoodInJs:true
}

console.log(obj.username)
console.log(obj.city)
obj.skills.forEach((elem)=>{
    console.log(elem)

})
console.log(obj.isGoodInJs)
obj.greet()