// 1. console.log()
console.log('This is a log message.');

// 2. console.error()
console.error('This is an error message.');

// 3. console.warn()
console.warn('This is a warning message.');

// 4. console.time() and console.timeEnd()
console.time('my-timer');
let sum = 0;
for (let i = 0; i < 1000000; i++) {
  sum += i;
}
console.timeEnd('my-timer');

// 5. console.table()
const data = [
  { name: 'Alice', age: 30 },
  { name: 'Bob', age: 25 },
  { name: 'Charlie', age: 35 },
];
console.table(data);
