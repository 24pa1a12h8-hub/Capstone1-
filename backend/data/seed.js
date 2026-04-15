/**
 * Database Seeder
 * Seeds the MongoDB database with dummy certificate data
 */
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Certificate = require('../models/Certificate');
const dummyCertificates = require('./dummyCertificates');

dotenv.config({ path: require('path').join(__dirname, '..', '.env') });

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/trustchain';

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing certificates
    await Certificate.deleteMany({});
    console.log('Cleared existing certificates');

    // Insert dummy data
    await Certificate.insertMany(dummyCertificates);
    console.log(`Seeded ${dummyCertificates.length} certificates`);

    await mongoose.connection.close();
    console.log('Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
