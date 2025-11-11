const fs = require('fs');

const readableStream = fs.createReadStream('sample.txt', 'utf8');

readableStream.on('data', (chunk) => {
  console.log('Received chunk:');
  console.log(chunk);
});

readableStream.on('end', () => {
  console.log('End of stream.');
});

readableStream.on('error', (err) => {
  console.error('Stream error:', err);
});
