//closure property

function outer() {
  let salary = 10;
  function inner() {
    salary += 20;
    console.log(salary);
  }
  return inner;
}

let mysalary = outer();
mysalary();
mysalary();
mysalary();

// arrow function
let ram = (a, b) => a + b;
console.log(ram(2, 3));

//multiple line arrow function

let ramu = (a, b) => {
  return a * 5 + b * a;
};
console.log(ramu(4, 7));

//reversed string

let string = "1245";
let reversed = "";

for (let i = 0; i < string.length; i++) {
  reversed = reversed + string[string.length - i - 1];
}
console.log(reversed);

//palindrome
//string

let string2 = "madam";
let reversed4 = "";

for (i = 0; i < string2.length; i++) {
  reversed4 += string2[string2.length - i - 1];
}
console.log(reversed4);

// reverse a number
let num = 12345;

let reversed1 = 0;
for (let i = 0; i < num.length; i++) {
  let ld = num % 10;
  reversed1 = reversed1 * 10 + ld;
  num = Math.floor(num / 10);
}
console.log(reversed1);

//careem
function add(a, b, c) {
  return a + b + c;
}
console.log(add(5, 5, 5));
function add1(a) {
  function add2(b) {
    return (c) => {
      return a + b + c;
    };
  }
  return add2;
}
console.log(add1(9)(6)(8));
console.log(add1(7)(468)(9));
let numm = add1(8)(9);
console.log(numm(6));
console.log(numm(1));
let munish = add1(6)(7);
console.log(munish(500));
console.log(munish(8));

//promise

// const promise = new Promise((resolve, reject) => {
//   let age = Math.floor(Math.random() * 100);
//   if (age >= 18) {
//     resolve("allowed to vote");
//   } else {
//     reject("bhg ja yha se");
//   }
// });
// promise.then((op) => console.log(op)).catch((e) => console.log(e));
// console.log(promise)

// set timeout


const promise1 = new Promise((resolve, reject) => {
  let age = Math.floor(Math.random() * 100);
  setTimeout(()=>{
    if (age >= 18) {
    resolve("allowed to vote");
  } else {
    reject(console.log("bhg ja yha se"));
  }
  },2000)
});
let a= (promise1.then((op) => console.log(op)).catch((e) => console.log(e)));
console.log(a)

setTimeout(()=>{
    console.log(a)
},5000)
