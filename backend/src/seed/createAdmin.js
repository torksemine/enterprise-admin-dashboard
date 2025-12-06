const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('../config/db');
const User = require('../models/User');

dotenv.config();

const ADMIN_EMAIL = 'admin@example.com';

const seedAdmin = async () => {
  try {
    await connectDB(process.env.MONGODB_URI);

    const existing = await User.findOne({ email: ADMIN_EMAIL }).select('_id email');
    if (existing) {
      console.log(`Admin already exists: ${existing.email} (${existing._id})`);
      return;
    }

    const admin = new User({
      name: 'Admin User',
      email: ADMIN_EMAIL,
      password: 'Admin123!',
      role: 'admin',
      isActive: true,
    });

    await admin.save(); // Password hashed via pre-save hook on the model.
    console.log(`Admin created: ${admin.email}`);
  } catch (error) {
    console.error('Admin seed failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedAdmin();
