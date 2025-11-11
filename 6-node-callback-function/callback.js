function greet(name, callback) {
  console.log('Hello, ' + name);
  callback();
}

function sayGoodbye() {
  console.log('Goodbye!');
}

greet('Alice', sayGoodbye);

console.log('---');

function processUserInput(callback) {
  const name = 'Bob';
  callback(name);
}

processUserInput(function(name) {
  console.log('Hello, ' + name);
});
