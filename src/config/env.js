const dotenv = require('dotenv');
dotenv.config();

const list = (value, fallback = []) => {
  if (!value) return fallback;
  return value.split(',').map((v) => v.trim()).filter(Boolean);
};


 const config = {
  port: process.env.PORT ? Number(process.env.PORT) : 4000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/empdesk_db',
  corsOrigins: list(process.env.CORS_ORIGIN, ['*']),
  useMemoryDb: (process.env.USE_MEMORY_DB || 'false').toLowerCase() === 'true',
  seedOnStart: (process.env.SEED_ON_START || 'false').toLowerCase() === 'true',
};

module.exports = {config};