const fs = require('fs');

const writableStream = fs.createWriteStream('output.txt');

writableStream.write('This is the first line.\n');
writableStream.write('This is the second line.\n');
writableStream.write('This is the third line.\n');

writableStream.end();

writableStream.on('finish', () => {
  console.log('Finished writing to the stream.');
});

writableStream.on('error', (err) => {
  console.error('Stream error:', err);
});

