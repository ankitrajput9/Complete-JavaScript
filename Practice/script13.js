// var arr =[
// {
//     model : "iPhone 14",
//     color:["white","black","blue",'lavender',"yello"],
//     camera:"20 MP",
//     price: 80000,
//     chip:"M 16",
//     isAvilable:true
// },
// {
//     model : "Samsung 24 ultra",
//     color:["white","black","blue",'lavender',"yello"],
//     camera:"100 MP",
//     price: 150000,
//     chip:"Snapdragon 24",
//     isAvilable:false

// },
// {
//     model : "Realme",
//     color:["white","black","blue",'lavender',"yello"],
//     camera:"43 MP",
//     price: 18000,
//     chip:"snapdragon 14",
//     isAvilable:true

// },
// {
//     model : "Vivo",
//     color:["white","black","blue",'lavender',"yello"],
//     camera:"50 MP",
//     price: 20000,
//     chip:"Unknown",
//     isAvilable:false

// },
// {
//     model : "Motorola",
//     color:["white","black","blue",'lavender',"yello"],
//     camera:"40 MP",
//     price: 26000,
//     chip:"Snapdragon 45",
//     isAvilable:true

// }

// ]
// console.log(arr[0])
// // console.log(arr[0].price)
// // console.log(arr[0].model)
// // console.log(arr[0].camera)

// console.log(arr[1])
// // console.log(arr[1].model)
// // console.log(arr[1].price)

// console.log(arr[2])
// console.log(arr[3])
// console.log(arr[4])

// arr.forEach((elem)=>{

// console.log(elem.model)
// console.log(elem.price)
// console.log(elem.color)
// console.log(elem.chip)
// console.log(elem.isAvilable)


// })



var arr =[
{
    user : "Salmon",
    skills:["hunting","driving",'fighting'],
    spouce:{
        user:"kat",
        age:45,
        skill:["modeling",'slice ad']
    },
    dialogue:function(params) {
        return "swagat nahi karoge  hamara"
        
    }
    
},
    {user : "sharuk",
    skills:["dancing","accting","hath kholna",'business'],
    spouce:{
        user:"gauri",
        age:54,
        skill:["designer",'production']

    },
    dialogue:function(params) {
        return "k k k kiran"
    }
},
     {  user : "virat ",
    skills:["cricket","sledging","ads",'bat kiss','dance'],
    spouce:{
        user:"anushka",
        age:45,
        skill:["act",'dancing']


    },
    dialogue:function(params) {
        return "benstokes"

    }
    
},
    
]

arr.forEach((elem,idx)=>{
    console.log(elem.skills[elem.skills.length-1])
    console.log(elem.dialogue())
    console.log(elem.spouce.skill[0])
})