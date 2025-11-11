const net = require('net');

const client = net.createConnection({ port: 3000 }, () => {
  console.log('Connected to server!');
  client.write('Hello, server!');
});

client.on('data', (data) => {
  console.log(`Received from server: ${data}`);
  client.end();
});

client.on('end', () => {
  console.log('Disconnected from server.');
});

client.on('error', (err) => {
  console.error(`Client error: ${err.message}`);
});
