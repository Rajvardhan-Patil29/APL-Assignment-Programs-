const dns = require('dns');

// 1. dns.lookup()
dns.lookup('google.com', (err, address, family) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log('google.com IP address:', address);
  console.log('IP family:', family);
});

// 2. dns.resolve()
dns.resolve('google.com', 'MX', (err, records) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log('google.com MX records:', records);
});

// 3. dns.reverse()
dns.reverse('8.8.8.8', (err, hostnames) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log('Reverse lookup for 8.8.8.8:', hostnames);
});
