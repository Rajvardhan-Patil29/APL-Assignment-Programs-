const os = require('os');

// 1. os.arch()
console.log('CPU architecture:', os.arch());

// 2. os.cpus()
console.log('CPU cores:', os.cpus());

// 3. os.freemem()
console.log('Free memory:', os.freemem());

// 4. os.homedir()
console.log('Home directory:', os.homedir());

// 5. os.platform()
console.log('Platform:', os.platform());
