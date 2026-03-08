let num1 = 1;
let num2 = 2;

console.log(num2);
console.log(num1++);
console.log(num1);
console.log(++num1);

// numberic
let num3 = "2.2"; // string
console.log("🚀 ~ num3:", num3)
console.log(Number.parseInt(num3));
console.log(Number.parseFloat(num3));
console.log(typeof num3);
console.log(+num3);

let num4 = "a";
console.log(Number.isNaN(+num4)); //Nan Value

let num5 = 1;
let num6 = "1";

console.log(num5 === num6);
