// var city = "delhi";
// let age = 22;
// const country = "india";

// function introduce(name){
//     return "my name is " + name;
// }

// const add = (a,b) => a+b;

// console.log(city);
// console.log(age);
// console.log(country);
// console.log(introduce("shubham"));
// console.log(add(5,10));

// console.log(5 == '5');
// console.log(5 === '5');

// console.log(typeof null);
// console.log(typeof undefined);

const numbers = [1, 2, 3, 4, 5];

const double = numbers.map(n => n * 2);
const even = numbers.filter(n => n % 2 === 0);
const sum = numbers.reduce((a,b) => a+b, 0);

console.log(sum);
console.log(even);
console.log(double);
