const mongoose = require('mongoose');

// Database connection helper using Mongoose.
// Reads MONGO_URI from .env (defaults to local MongoDB on port 27017).
function connectDb() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/fixora';
  return mongoose.connect(uri, {
    dbName: 'fixora',
  });
}

module.exports = { connectDb };
