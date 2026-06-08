const mongoose = require('mongoose');
const dns = require('dns');

const configureDnsServers = () => {
  if (!process.env.DNS_SERVERS) return;

  const servers = process.env.DNS_SERVERS.split(',')
    .map((server) => server.trim())
    .filter(Boolean);

  if (servers.length > 0) {
    dns.setServers(servers);
  }
};

const connectDB = async () => {
  configureDnsServers();

  const mongoUri = process.env.MONGODB_URI || process.env.DATABASE_URL || process.env.DATABASE_URI;

  if (!mongoUri) {
    console.error('Missing MongoDB connection string. Set MONGODB_URI in Render env vars.');
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Database connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
