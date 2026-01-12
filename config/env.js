require('dotenv').config();

const requiredEnvVars = [
  'MONGODB_URI',
  'PORT'
];

const isProduction = process.env.NODE_ENV === 'production';

// Validate required environment variables
const missingVars = requiredEnvVars.filter(key => !process.env[key]);

if (missingVars.length > 0) {
  const msg = `❌ CRITICAL ERROR: Missing required environment variables: ${missingVars.join(', ')}`;
  console.error(msg);
  if (isProduction) {
    throw new Error(msg); // Fail fast in production
  } else {
    // In dev, we might tolerate missing vars if defaults exist, but here we perform strict checks mainly for DB
    console.warn("⚠️  Running in development mode with missing variables. This might cause issues.");
  }
}

const config = {
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGODB_URI,
  corsOrigin: process.env.CORS_ORIGIN, // Optional, can be undefined (allows all or specific logic in server.js)
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
};

module.exports = config;
