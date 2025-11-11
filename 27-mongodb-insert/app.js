const { MongoClient } = require('mongodb');

// Connection URI
const uri = 'mongodb://localhost:27017';

// Database Name
const dbName = 'myProject';

async function main() {
  // Create a new MongoClient
  const client = new MongoClient(uri);

  try {
    // Connect the client to the server
    await client.connect();

    console.log('Connected successfully to server');

    const db = client.db(dbName);
    const collection = db.collection('documents');

    // Insert a single document
    const insertResult = await collection.insertOne({ a: 1 });
    console.log('Inserted documents =>', insertResult);

  } finally {
    // Ensures that the client will close when you finish/error
    await client.close();
  }
}

main().catch(console.error);
