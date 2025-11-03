// ✅ count  vowel in string 

// let str = "javascript"
// count=0
// str.toLowerCase()

// for(let i =0;i<=str.length;i++){

//     let vo = str[i]
//     if(vo==="a"|| vo==="i"||vo==="o"||vo==="u"||vo==="e"){
//         count++ ;
//     }
// }
// console.log(count)


// Q2. Find the Largest Number in an Array (use of inbuilt method is not allowed)
// Write a function that takes an array of numbers and returns the largest number.
// 👉 Example:

// Input: [5, 9, 2, 15, 3]
// Output: 15


// ✅let fuc = ()=>{

//     let arr=[5, 9, 2, 15, 3]
//     let max = arr[0]
//     arr.forEach((e)=>{
//      if(e>max)
//       max=e

//     })
//     console.log(max)
// }

// fuc()



// Q3. Odd-Even Organizer

// Write a function that takes an array of numbers and returns an object with two keys:

// - odd → array of odd numbers
// - even → array of even numbers

// 👉 Example Input:

// let nums = [1, 2, 3, 4, 5, 6];


// 👉 Expected Output:

// {
//   odd: [1, 3, 5],
//   even: [2, 4, 6]
// }

// let fuc = ()=>{
//     let arr = [ 1, 2, 3, 4, 5, 6]
// let odd =[]
// let even=[]
// for(let i=0;i<arr.length;i++){
//     if(arr[i]%2==0){
//         even.push(arr[i])
//     }else{
//         odd.push(arr[i])
//     }
// }
// console.log(odd)
// console.log(even)

// }
// fuc()


// for(let i=1;i<=arr;i++){

//     if(arr[i]%2==0){
//         console.log(`Even No: ${arr[i]}`)
//     }
//     else{
//         console.log(`Odd No: ${arr[i]}`)
//     }
// }






// Q4. Student Marks Analysis

// You are given an array of student objects in JSON format. Each student has a name and marks.
// Write a function that:

// Prints the names of all students who scored more than 50.

// Returns the average marks of the class.

// 👉 Example Input:

// let students = [
//   { name: "Aman", marks: 70 },
//   { name: "Riya", marks: 45 },
//   { name: "Kabir", marks: 85 }
// ];


// 👉 Expected Output:

// Aman
// Kabir
// Average: 66.66

let student =[{
    name: "Aman",
     marks: 70
},

{
     name: "Riya", 
    marks: 45 
},
{ 
    name: "Kabir",
     marks: 85 
},
{ 
    name: "Neha",
     marks: 65 
},{ 
    name: "naman",
     marks: 40 
},{ 
    name: "Yash",
     marks: 95 
},
{ 
    name: "Hero",
     marks: 92 
},
];


student.forEach((e)=>{
if(e.marks> 50){
    console.log(`Mark's Abobe 50 = ${e.name}`)
    
}
else{
    console.log(`Below 50 = ${e.name}`)

}

})
let sum  = 0
let av = 0
student.forEach((e)=>{
sum  = sum + e.marks
av = sum / student.length
})
console.log(`Average of Whole Class =`+ av);