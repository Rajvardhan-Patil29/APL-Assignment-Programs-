const fs = require('fs');

// 1. fs.stat - get file statistics
fs.stat('package.json', (err, stats) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log('Statistics for package.json:', stats);
});

// Create a file to be used in the next examples
fs.writeFile('test.txt', 'This is a test file.', (err) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log('test.txt created.');

  // 2. fs.rename - rename a file
  fs.rename('test.txt', 'renamed.txt', (err) => {
    if (err) {
      console.error(err);
      return;
    }
    console.log('test.txt renamed to renamed.txt');

    // 3. fs.unlink - delete a file
    fs.unlink('renamed.txt', (err) => {
      if (err) {
        console.error(err);
        return;
      }
      console.log('renamed.txt deleted.');
    });
  });
});

// 4. fs.mkdir - create a directory
fs.mkdir('new-directory', { recursive: true }, (err) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log('new-directory created.');

  // 5. fs.rmdir - remove a directory
  fs.rmdir('new-directory', (err) => {
    if (err) {
      console.error(err);
      return;
    }
    console.log('new-directory removed.');
  });
});
