// createCounter = ()=>{
// let count = 0
// return{
//  increase:function(){
//     count++;
//     return count;
//     },
//      decrease:function(){
//     count--;
//     return count;
//     },
//      reset:function(){
//     count=0;
//     return count;
//     },
//      getcount:function(){
//     return count;
//     },
// }
// }
// const counters=createCounter() 
// let getCount = document.querySelector("#card h1")

// let incBtn= document.getElementById("Inc")
// let resetBtn= document.getElementById("reset")
// let decBtn= document.getElementById("Dec")


// incBtn.addEventListener("click",()=>{
// getCount.textContent= counters.increase()

// })
// decBtn.addEventListener('click',()=>{
// getCount.textContent= counters.decrease()

// })

// resetBtn.addEventListener('click',()=>{
// getCount.textContent= counters.reset()

// })


function createCounter() {
  let count = 0; // private variable

  return {
    increase: function () {
      count++;
      return count;
    },
    decrease: function () {
      count--;
      return count;
    },
    reset: function () {
      count = 0;
      return count;
    },
    getValue: function () {
      return count;
    }
  };
}

// Create our private counter instance
const counter = createCounter();

const countDisplay = document.querySelector("#card h1");
const incBtn = document.getElementById("Inc");
const decBtn = document.getElementById("Dec");
const resetBtn = document.getElementById("reset");

// Update UI whenever a button is clicked
incBtn.addEventListener("click", () => {
  countDisplay.textContent = counter.increase();
  console.log('hello')
});

decBtn.addEventListener("click", () => {
  countDisplay.textContent = counter.decrease();
});

resetBtn.addEventListener("click", () => {
  countDisplay.textContent = counter.reset();
});
