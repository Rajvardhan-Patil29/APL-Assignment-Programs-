// 1. process.argv
console.log('process.argv:', process.argv);

// 2. process.cwd()
console.log('Current working directory:', process.cwd());

// 3. process.env
console.log('PATH environment variable:', process.env.PATH);

// 5. process.memoryUsage()
console.log('Memory usage:', process.memoryUsage());

// 4. process.exit()
console.log('This message will be printed.');
setTimeout(() => {
    console.log('This message will NOT be printed.');
}, 1000)
process.exit(0);
console.log('This message will also NOT be printed.');
