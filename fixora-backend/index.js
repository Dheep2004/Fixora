require('dotenv').config();
const { connectDb } = require('./db');
const app = require('./app');

const PORT = process.env.PORT || 5000;

// Connect to MongoDB first, then start the Express server.
// If the DB connection fails, exit the process so the app doesn't run without a database.
connectDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Fixora server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB', err);
    process.exit(1);
  });
