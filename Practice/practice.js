//   ✅1. Ask the user for a number and print all numbers down to 1 in descending order.
//    If the number is negative, print "Invalid input" and exit.



// var user = Number(prompt(" Enter a  number ")) ;
// // console.log(user)
// if(user<0){
//     console.log("Invalid input")
// }
// else{
//         for(var a=user ; a>=1 ; a--){
//     console.log(a)
//     }
// }




//✅ 2. Ask the user for a number. If it's even, print all even numbers up
// to that number. If it's odd, display "Bye" once and exit.




// var user = Number(prompt("Enter a number"))
// // console.log(user)

// for(var a=1 ;a<=user;a++){
//     if(a%2==0){
//         console.log(a)
//     }
//    else if(user%2!=0){
//     console.log("Bye")
//     break;
//    }

// }


//   🛑 3. Ask the user for an email and password. If they enter "admin@mail.com" and "1234", show a success message.
//       Otherwise, allow up to 3 attempts before showing "Access Denied".

//  var a =0;
//  var b= 3;

//  while(a<3){

//     var email = prompt("Enter your email")
//     var password = prompt("Enter your password")
//     if(email =="admin@mail.com" && password == "1234"){
//         alert("Login Successful")
//     break;
//     }
//   else{
//     a++;
//     if(a>=3){
//         alert("You have "+ (2-a) + " attempts left")
//     }
//     else{
//        alert("Access Denied")
//     }
//   }

//  }



//✅ 4. Ask the user for a number and print numbers up to that number. If a number is a multiple of 3,
// print "Sheryians", if a multiple of 5, print "Coding", and if both, print "Sheryians Coding School".




// var user = Number(prompt("Enter a number"))

// for (var a=1; a<=user;a++){

//   if(a%3==0*3 && a%5==0*5){
//     console.log("Sheryians Coading School")
//   }
//   else if(a%3 ==0*3){
//     console.log("Sheryians")
//   }
//   else if(a%5==0*5){
//     console.log('Coading')
//   }
//   else{
//     console.log(a)
//   }
// }



// ❌  5. Ask the user for a number and print all prime numbers up to that number.

// var user = Number(prompt("Enter a number"));

// for(var a = 2; a<=user;a++){
//    var isPrime = true;

//    for(var b=2; a<=b;b++){
//     if(a%b ===0){
//       var isPrime =false
//     }
//    }

// }
// if(isPrime){
//   console.log(a)
// }



// ✅6. Ask the user for a string and print it in reverse (e.g., "hello" → "olleh").




// var user = prompt("Enter anything")
// var reverse = ""
// for(var a = user.length - 1;a>=0; a-- ){

// reverse = reverse + user[a];
// }
// console.log(reverse)



// ✅ 7. Ask the user for a word and check if it is a palindrome (reads the same forward and backward).



// var user = prompt("Enter anything")
// var reverse = ""
// for(var a = user.length - 1;a>=0; a-- ){

// reverse = reverse + user[a];
// if(reverse == user){
//   console.log(" Yes it's palindrom")
// }
// }
// console.log(`Reverse string is ${reverse}`)




//  ✅  8. Ask the user for a number and print the sum of its digits (e.g., 456 → 4+5+6 = 15).




// var user = Number(prompt("Ener  a Number"));

// var sum = 0;

// for(var a= 1;a<=user;a++){

//  sum = sum +a

// }
// console.log(sum)



//✅ 9. Ask the user for a number and print its factorial (e.g., 5! = 5×4×3×2×1 = 120).


// var user = Number(prompt("Enter a Number"));
//  var mul =  1
//  for(var a = 1;a<=user;a++){

//   mul = mul * a
//  }
// //  console.log(mul)
//  alert(`Factorial of ${a -1} is ${mul}`);


// ✅10. Ask the user for a sentence and count how many vowels (a, e, i, o, u) are present.

// var user = prompt("Enter a name");
// var vowel = "aieouAEIOU"
// var count = 0
// for(var char of user){
//     if(vowel.includes(char)){
//         count++
//     }
// }
// console.log(count)
  
                                //   11. ✅ Table of any Number asked by user

// var user =Number(prompt("Enter any number for table"));
// for(var i =1 ; i<=10; i++){
// console.log(i*user)
// } 

                                   //✅ Q12. Skip Multiple of 3 



//  for(var i =1 ; i<=20; i++){
//      if(i%3 === 0){
//         console.log("divisible by 3")
//          continue;
//         }
//         console.log(i)                  
//     }

                                    // ✅Q13. Print First 5 odd Numbers
// var count =0;
// for(var i=1;i<=100;i++){

//     if(i%2 !== 0){
//         count++;
//         console.log(i)
// } 
// if(count === 5) break;
// }                    
                

                    // 14.✅ User se ek number lo aur wapas reverse countdown karo (for example: 5 → 5,4,3,2,1).

//    var user = Number(prompt('enter a number'));
   
//    for(var i = user; i>=1;i--){

//     console.log(i)
//    }

                 

                    //  ✅15.User se ek number lo aur uska factorial calculate karo (e.g., 5 → 120).

    
//    var user = Number(prompt('enter a number'));
//     var sum =1
// for(var i = 1;i<=user ; i++){

//     sum = sum*i
// }
//                console.log(`factorial of ${user} is ${sum}`)    



//                 //  ✅ 16.User se ek number lo aur check karo ki wo prime number hai ya nahi.


//  var  user = Number(prompt("Enter a number"))
 
//  for(var i =1 ; i<=user ; i++){

//      if(i%2==0){
//          console.log(i)
//     }

//     }
    



                // ✅ 17. Ek secret number set karo (e.g., 7), user se guess karne ko bolo. Agar sahi guess kare to "You Win!" warna "Try Again!" print karo.
// var user = Number(prompt('Guess A Number'))
//                 var num = 7

//                 if(user == num){
//                     console.log("You Win")
//                 }else{
//                     console.log("Try Again")
//                 }


                      
                //    18.✅ // User se ek number n lo aur first n terms of Fibonacci series print karo.
                    // (Example: n = 5 → 0, 1, 1, 2, 3)


// var user = Number(prompt("Enter a Number"));

// var first = 0;
// var second = 1;


// console.log(first);
// console.log(second);
// for(var i =3 ; i<=user; i++){

//     var next = first + second ;
//     console.log(next)

//     first = second
//     second=next

// }



                //✅ 19.   User se ek number lo aur check karo ki wo palindrome hai ya nahi.
                //      (Palindrome = ulta padhne pe same, e.g., 121, 545)

                // var user = prompt("Enter a number")
                // var reverse = ''
                // for(var a = user.length-1;a>=0; a--){

                //     reverse = reverse + user[a]
                //     if(reverse == user ){
                //         console.log(`${user }is Palidrome`)
                //     }
                // }
                
                // console.log(reverse)



                  
            //  ✅✅ 20. User se do numbers lo (start aur end), aur unke beech ke saare numbers ke tables print karo.

        


// var start = Number(prompt('Enter start number'))
// var end = Number(prompt('Enter second Number'))

// for(var i= start ; i<=end;i++){

//     var tab = i ;
//     if(true){

//         for(var a =1;a<=10;a++ ){
//             console.log(`${i} x ${a} = ${i*a}`)

//         }
//     }
// }


                 
         // 21.  User se ek number lo aur uske digits ka sum tab tak nikalte raho jab tak ek single digit na bache.
        // (Example: 987 → 9+8+7=24 → 2+4=6)

//         var user = Number(prompt("Enter A Number"));
//         console.log(long) 
// var sum =0;
//         for(var i = 10 ; i>user ; i++){


//         }

// var str = "I am Ankit Rajput"

// console.log(str.reverse())


                                  
                                            //    ARRAYS 

 

       // ✅ Ek number array banao aur `forEach` ka use karke har element ka square nikal ke console me print karo.



//   var arr = [2,3,4,5,6,7,8] 

//   arr.forEach(function(elem) {

//  console.log((elem*elem))

//   })


                // ✅ Ek string array banao aur `forEach` ka use karke har string ki length print karo.


    // var str = ["Ankit",'Rahull',"Gudu","Ramesh",'gajanaan','laxmi']
    // var newArr = []
    // str.forEach(function (elem) {
    //     // console.log(elem.length)
    //     newArr.push(elem.length)
        
    // })
    // console.log(str)
    // console.log(newArr)


                     // ✅Ek number array banao jisme positive aur negative numbers ho.
                    // `forEach` ka use karke sirf positive numbers ka sum print karo.


    //       var arr = [10,-12,20,-14,30,-16,40] 
    //       var sum = 0;
          
    //       arr.forEach(function (elem) 
    //       {
           
    //         if(elem > 0)
    //        sum += elem
    // })
    // console.log(sum)       


                        // ✅Ek array banao jisme true/false values mix ho.
                        // `forEach` ka use karke true ki total count print karo.



//       var arr = [true,false,true,true,,false,true,false ]
// var arrPrint = 0;

//       arr.forEach(function (elem) {

//         if(elem === true){
//             arrPrint++
//         }
        
//     })
//     console.log(`Your True count is ${arrPrint}`)



        // ✅   Ek string array banao jisme names ho.
        //   `forEach` ka use karke har name ko uppercase me convert karo aur ek naye array me store karke print karo.


        // var user = ["Ankit",'Rahul','Amit','naman','jay']
        // var newArr= []
        
        // user.forEach(function (elem) {
  
        // //   var upp =elem.toUpperCase()
        //   newArr.push(elem.toUpperCase())
            
        // })
        // console.log(newArr)



                                        //  Remove Duplicates from Array

                                        //   Ek array banao jisme kuch duplicate values ho.
                                        //   Loop ka use karke unique values ka ek naya array banao



    //   var arr= [10,'Ankit',11,22,23,'Ankit',32,22,10,63,53,63]                                  

    //   arr.forEach(function(elem){
    //     if(elem === elem){
    //         console.log('same number',elem)
    //     }else{
    //         console.log("note same")
    //     }
        
    // })


    

