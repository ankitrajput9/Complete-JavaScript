
                                        // REVERSE STRING USING SPLIT,REVERSE AND JOIN 
                                        // FROM BOTH TERM (IN SINGLE LINE OR DIFFERENT WAYS)


var user = prompt('Enter your name');

// Split the string when we use split it convert into splited array (isko tod liya) 
var spl = user.split("")
console.log(spl)

// reverse that array we get by split string using .reverse(array ko reverse karr diya)
var revName= spl.reverse()
console.log(revName)

// Join reversed array by .Join() method and make string again(waps jodd kar reverse string bana  liya) 
var jo = revName.join('')

// ans print kar liya 
console.log(jo)


if(user == jo){
    console.log("Ypu won !")
}else{
    console.log("You Loose")
}

                                // IN SINGLE LINE 

// var revName = user.split('').reverse().join('');

// if(user == revName){
//     console.log("Hurray You Won a lottary !")
// }else{
//     console.log("You lose bbuddy !")
// }