const mongoose = require('mongoose');
const Plan = require('../models/Plan');
const User = require('../models/User');
require('dotenv').config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/subsflix');

    // Clear existing data
    await Plan.deleteMany({});
    await User.deleteMany({});

    // Create sample plans
    const plans = [
      {
        name: 'Basic',
        description: 'Perfect for individuals getting started',
        price: 9.99,
        interval: 'monthly',
        features: [
          'Up to 5 subscriptions',
          'Basic analytics',
          'Email notifications',
          'Standard support'
        ],
        isActive: true
      },
      {
        name: 'Pro',
        description: 'Best for growing businesses',
        price: 29.99,
        interval: 'monthly',
        features: [
          'Up to 50 subscriptions',
          'Advanced analytics',
          'Email & SMS notifications',
          'Priority support',
          'Custom integrations',
          'API access'
        ],
        isActive: true
      },
      {
        name: 'Business',
        description: 'For established enterprises',
        price: 99.99,
        interval: 'monthly',
        features: [
          'Unlimited subscriptions',
          'Real-time analytics',
          'All notification types',
          'Dedicated support',
          'White-label solution',
          'Advanced API access',
          'Custom reporting'
        ],
        isActive: true
      },
      {
        name: 'Pro Annual',
        description: 'Best for growing businesses (yearly)',
        price: 299.99,
        interval: 'yearly',
        features: [
          'Up to 50 subscriptions',
          'Advanced analytics',
          'Email & SMS notifications',
          'Priority support',
          'Custom integrations',
          'API access',
          '2 months free'
        ],
        isActive: true
      }
    ];

    const createdPlans = await Plan.insertMany(plans);
    console.log('Plans created:', createdPlans.length);

    // Create sample users
    const users = [
      {
        name: 'Admin User',
        email: 'admin@subsflix.com',
        password: 'admin123',
        role: 'admin'
      },
      {
        name: 'Demo User',
        email: 'user@subsflix.com',
        password: 'user123',
        role: 'user'
      },
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        role: 'user'
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: 'password123',
        role: 'user'
      }
    ];

    const createdUsers = await User.insertMany(users);
    console.log('Users created:', createdUsers.length);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();