const fs = require('fs');

fs.readdir('.', (err, files) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log('Contents of the directory:');
  files.forEach(file => {
    console.log(file);
  });
});
