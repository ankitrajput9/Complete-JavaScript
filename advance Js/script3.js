                                            //   CLOUSERS 
                                           
//  function outer() {
//     let user = "Ankit";
//     return function inner() {
//         console.log("Hello "+ user)  
//     }
    
//  }                                           

//  let greet = outer()
//  greet()


                            // Example of Banks How handle bank balance 
// createAccount = ()=>{
// let balance = 1000 ;

// return deposit=(amount)=>{
// balance += amount

// console.log(`Current Balance is ${balance}`)
// }}

// let myBalance= createAccount()

// myBalance(1000)
// myBalance(1000)
// myBalance(-500)
// myBalance(-100)


                                //   Example 2 

clickButton =()=>{
    let count = 0;
document.querySelector("button").addEventListener("click",()=>{
    count++
    console.log(`button clicked ${count} times`)
})

}
clickButton()