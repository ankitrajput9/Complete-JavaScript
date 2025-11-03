//                                 //    pizza order 

// function OredrPizza() {
//    return new Promise((resolve, reject) => {
//   setTimeout(() => {
//       let success = Math.random() > 0.3 ;
//       if (success) {
//         resolve("pizza ordered sucessfully ✅");
//       } else reject("Sorry shop is closed ❌");
//     },2000);
//   });
// }
// async function placeOrder() {
//   console.log("ordering pizza.....");
//   try {
//     let msg = await OredrPizza();
//     console.log(msg);
//   } catch (error) {
//     console.log(error);
//   }
//   finally{
//     console.log('Thank You for Visit 🙌')
//   }
// }
// placeOrder()

//                                             //  GET USER DETAILS 

// function fetchUser() {
//     return new Promise((resolve)=>{
// setTimeout(()=>{
// resolve({user:"Ankit",age:23})
// },2000)
//     })
// }

// async function getUser() {
// console.log("loading user....")
//     try {
//         let got = await fetchUser()
//         console.log(`Name:${got.user} Age:${got.age}`)
//     } catch (error) {
//         console.log(error)
//     }
//     finally{
//         console.log("Here is user details..")
//     }
    
// }
// getUser()


//                                     //   TRAFFIC LIGHT 

//   function light(color,time) {
//     return new Promise((resolve)=>{
// console.log(color,"light is ON")
// setTimeout(()=>{
//     console.log(color,"Light is OFF")
//     resolve()
// },time)
//     })
//   }                                 
//   async function trafficLight(params) {
//     try {
//         while(true){
//             await light("🔴Red",3000);
//             await light("🟡Yellow",2000);
//             await light("🟢Green",5000);
//         }
//     } catch (error) {
//         console.log(error)
//     }
//   }
//   trafficLight()