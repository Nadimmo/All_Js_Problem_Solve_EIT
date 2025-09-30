//Problem -1
function checkType(value) {
  return typeof value;
}
console.log("Type of Data",checkType("JavaScript"))


//Problem -2
const num = 143;
if (num % 2 == 0) {
  console.log("This is Even Number")
} else {
  console.log("This is Odd Number")
}


//Problem -3
for (let i = 1; i <= 10; i++) {
  console.log("All Number From 1 to 10:", i)
}


//Problem -4
let x = 0;
let sum = 0;
while (x < 5) {
  x++
  sum += x
}
console.log("Sum of number 1-5:", sum)


//Problem -5
const fruits = ['apple', 'banana', 'cherry']
fruits.forEach((fruit)=>{
  console.log(fruit)
})




//Problem -6
function CountPassFail(score) {
  let count = 0;
  let failed = 0;
  for (let i = 0; i < score.length; i++) {
    if (score[i] >= 60) {
       count++;
    } else {
       failed++;
    }
  }
  return {count, failed};
}

let marks = [50,60,70,75,30]
let {count, failed} = CountPassFail(marks)
console.log({"Pass": count, "Fail": failed})
