const arithmetic = require('./arithmetic');

const a = 10;
const b = 5;

console.log(`Addition: ${a} + ${b} = ${arithmetic.add(a, b)}`);
console.log(`Subtraction: ${a} - ${b} = ${arithmetic.subtract(a, b)}`);
console.log(`Multiplication: ${a} * ${b} = ${arithmetic.multiply(a, b)}`);
console.log(`Division: ${a} / ${b} = ${arithmetic.divide(a, b)}`);
