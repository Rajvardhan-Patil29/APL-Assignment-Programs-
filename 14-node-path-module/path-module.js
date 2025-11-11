const path = require('path');

const filePath = '/users/test/documents/file.txt';

// 1. path.basename()
console.log('Basename:', path.basename(filePath));

// 2. path.dirname()
console.log('Dirname:', path.dirname(filePath));

// 3. path.extname()
console.log('Extension:', path.extname(filePath));

// 4. path.join()
const joinedPath = path.join('/users', 'test', 'documents', 'file.txt');
console.log('Joined path:', joinedPath);

// 5. path.resolve()
const resolvedPath = path.resolve('file.txt');
console.log('Resolved path:', resolvedPath);
