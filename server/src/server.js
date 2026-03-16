require('dotenv').config();

const app = require('./app');
const connectDatabase = require('./config/db');

const PORT = Number(process.env.PORT || 5000);

const boot = async () => {
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`SmartDM server listening on port ${PORT}`);
  });
};

boot();