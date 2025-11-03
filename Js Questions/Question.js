


// // 1. Print "Hello, JavaScript!" in the console.

// console.log("Hello JavaScript!")

// // 4. Store a number in a variable and check its type using typeof.

// var a = 23
// console.log(typeof a)

// // 5. Reassign a variable’s value and print both the old and new value.

// var a = 23 ;
// console.log(a)

// var a = 25;

// console.log(a)

// // 6. Create a constant PI with value 3.14. Try reassigning it. What happens?

// const pi = 3.14
// console.log(pi)
// pi = 4.12

                                        //   LEVEL 2 


// //  1. Write a program that takes an age and checks if the person is eligible to vote (18+).

// let age = 17
// if (age >= 18){
//     console.log("Eligible to vote")
// }else{
//     console.log("Not Eligible to vote")   
// }

//  // 2. Given two numbers, print the larger one.

// let a =38
// let b = 30
// if(a>b){
//     console.log(a)
// }else{
//     console.log(b)
// }


// // 3. Write a program that checks if a number is even or odd.

// let num = 25;

// if(num%2 == 0 ){
//     console.log(`${num} is even`)
// }else{
//     console.log(`${num} is odd`)
// }


// // 4. You are given marks of a student. Print the grade according to rules:
// // - 90+ = A
// // - 75–89 = B
// // - 50–74 = C
// // - Below 50 = Fail

// let marks = Number(prompt("Enter your Marks"))
// if(marks>=90){
//     console.log(`You got ${marks},Grade is A`)
// }else  if(marks>= 75){
//     console.log(`You got ${marks},Grade is B`)
// }
// else if(marks>50){
//     console.log(`You got ${marks},Grade is C`)
// }
// else if(marks<=50){
//     console.log("Fail")
// }


// // 1. Create a simple calculator using variables a, b, and an operator (+, -, \*, /).


// let a = 8
// let b = 4
// let opr = '-'
// if(opr === "+"){
//     console.log(a+b)
// }else if(opr === "*"){
//     console.log(a*b)
// }else if(opr === "/"){
//     console.log(a/b)
// }else if(opr=== "-"){
//     console.log(a-b)
// }

// // switch use karke user se month number (1–12) lo aur uska naam print karo.

// let month = 1;

// switch (month) {
//     case 1:
//         console.log("January")
//         break;
//          case 2:
//         console.log("February")
//         break;
//          case 3:
//         console.log("March")
//         break;
//          case 4:
//         console.log("April")
//         break;
//          case 5:
//         console.log("May")
//         break;
//          case 6:
//         console.log("June")
//         break;
//          case 7:
//         console.log("July")
//         break;
//          case 8:
//         console.log("August")
//         break;
//          case 9:
//         console.log("September")
//         break;
//          case 10:
//         console.log("October")
//         break;
//          case 11:
//         console.log("November")
//         break;
//          case 12:
//         console.log("December")
//         break;

//     default:{console.log("Invalid Month")}
//         break;
// }


                                            //   LEVEL 3 
// // 1. Print numbers from 1 to 10 using a for loop.


// for(let i =0; i<=10;i++){
//     console.log(i)
// }

// 2. Print the multiplication table of 5.

// let mul = 5;
// for(let a =1;a<=10;a++){

//     console.log(`${mul} x ${a} = ${mul*a}`)
// }

// // 3. Print the sum of numbers from 1 to 100.
// let num = 100
// let sum = 0
// for(let a=0;a<=num;a++ ) {

//     sum = sum+ a ;
// }
// console.log(sum)

// // 4. Print all even numbers between 1 and 50.

// for(let a =1 ; a<=50;a++){

// if(a%2==0){
//     console.log("Even",a)
// }else if(a%2!= 0){
//     console.log("odd",a)
// }
// }

// // 5. Given a number n, print its factorial using a loop.

// let num = 5
// let fac = 1
// for(let a= 1;a<=num;a++){

//     fac = fac*a
// }
// console.log(`Factorial of ${num} is ${fac}`)


// // 6. Print Fibonacci series up to n terms.

// let n = 30;
// let a= 0,b=1;
// for(let i = 0 ; i<=n;i++){
//     console.log(a)
//    let next =a+b
//    a=b;
//    b=next;
// }

                                                    // LEVEL 4 

// // 1. Take a string and print its length.

// let str = "Ankit"
// console.log(str.length)

//❌ // 2. Reverse a string without using built-in functions.

// let str= 'ankit';
// let rev = ""

// for(let i =str.length-1;i>=0;i--){

//     rev = rev + str[i]
// }
// console.log(rev)

// 3. Count the number of vowels in a string.

// let str = "Ankit Rajput"
// let count = 0

// str=str.toLocaleLowerCase();

// for(let i = 0;i<=str.length;i++){

//     let ch = str[i]
//     if(ch==="a"||ch==="i"||ch==="o"||ch==="u"||ch==="e"){
//         count++;
//     }
    
// }
// console.log(`string is ${str}`)
// console.log(`Number of vowels in string is ${count}`)

// // 4. Check if a given string is a palindrome (same forwards and backwards).

// let str = 'naman'
// let rev = ''
// str.toLowerCase();

// for(let i = str.length-1;i>=0;i-- ){

//     // console.log(i)
//     rev = rev + str[i]
//     if(str === rev){
//         console.log(`${str} is a palindrome word`)
//     }else if(str !== rev){
//         console.log("Its not palindrome")
//     }
// }

// // 5. Replace all spaces in a sentence with -.

// let str = "Hello my Name is Ankit"
// let spl = str.split(' ')
// let jo = spl.join('-')

// console.log(jo)


                                                    //   LEVEL 5 


// //   1. Create an array of 5 numbers and print each number using a loop.

// let arr = [10,20,30,40,50]

// arr.forEach((elem)=>{
//     console.log(elem)
// })
                                                  

// // 2. Find the maximum number in an array.

// let arr = [3,6,8,10,7,12,99]
// let max= [0]
// arr.forEach((e)=>{
//     if(e>max){
//         max=e
//     }
// })
// console.log(max)


// // 3. Find the minimum number in an array.

// let arr = [3,6,8,10,7,12,3,99]
// let min =arr[0]

// arr.forEach((e)=>{
//     if(e<min){
//       min=e
//     }

// })
// console.log(min)

// // 4. Calculate the sum of all numbers in an array.

// let arr = [2,4,6,,8,10]
// let sum = 0

// arr.forEach((e)=>{

//     sum  = sum+e
// })
// console.log(sum)

// // 5. Count how many times a number appears in an array.

// let arr =[2,4,2,2,2,2,4]
// let target =4
// let count = 0

// arr.forEach((e)=>{

// if( e === target){
//     count++
// }
// })
// console.log(count)

// // 6. Reverse an array manually (without reverse()).

// let arr = [2,3,4,5,6,7]

// let newarr =[]

// for(let i= arr.length-1;i>=0;i--)
// {
// newarr.push(arr[i])

// }
// console.log(newarr)

                                                // LEVEL 6 

// //  1. Write a function greet(name) that prints "Hello, name!".

// let greet = function( user){
//     return ` Hello ${user}`
    

// }
// console.log(greet("name!"))

// // 2. Write a function to calculate the square of a number.

// let sqr = function(a){

// return a*a
// }
// console.log(sqr(5))
   

// // 3. Write a function to check if a number is prime.

// let prime = (a)=>{
//   if (a<=1)
//     return false
// for(let i =2 ;i<a;i++){
//     if(a%i===0){
//         return "Its not a prime number"
//     }
// }
// return "Its a prime number"
// }
// console.log(prime(4))

// // 4. Write a function that takes an array and returns the sum of its elements.

// let fun = ()=>{
// let arr = [10,20 ,30 ,40,50]
// let sum = 0
// arr.forEach((e)=>{

//     sum = sum +e
// })
// return sum
// }
// console.log(fun())

                                                // level 7 

// // 1. Create an object student with properties name, age, and marks. Print them.

// let obj ={
//     name:'Ankit',
//     age:23,
//     marks:82
// }
// console.log(obj)


// // 2. Add a method greet() to the student object that prints "Hello, I am name".

// let obj ={
//     name:'Ankit',
//     age:23,
//     marks:82,
//     greet: ()=>{
//         console.log(`Hello i am ${obj.name}`) 

//     }

// }
// obj.greet()

// // 3. Create an array of student objects (with name and marks) and print the name of the student with the highest marks.


// let student = [
// {
// user:"Naman",
// marks:88

// },
// {
// user:"Yash",
// marks:67

// },
// {
// user:"Yug",
// marks:86

// },
// {
// user:"Pawan",
// marks:90

// }

// ]

// console.log(`${student[3].user} gets the heighst marks in class`)


// // 4. Create an object representing a bank account with methods deposit() and withdraw().


// let bank = {
//     User: "Ankit",
//     AccountNo:6883999922773,
//     IFSC : "SBIN0002496",
//     deposit:(dep)=>{
// console.log(`Deposit amount is ${dep}`)
//     },
//     withdraw:(wit)=>{
// console.log(`Withdraw Amount is ${wit}`)
//     }
// }
// bank.deposit(20000)
// bank.withdraw(10000)



                                                //   level 8

// //   1. You have a shop selling apples for ₹20 each. Write a program that takes the number of apples a customer buys and prints the total cost.                                              


// let numOfApple= Number(prompt("Number of apple"))

// console.log(`Total price of ${numOfApple} Apple is ${numOfApple*20} `)