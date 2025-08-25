const express = require('express');
const Subscription = require('../models/Subscription');
const Invoice = require('../models/Invoice');
const User = require('../models/User');
const Plan = require('../models/Plan');
const auth = require('../middleware/auth');
const router = express.Router();

// Get analytics data
router.get('/', auth, async (req, res) => {
  try {
    const { timeframe = '6m' } = req.query;
    
    // Calculate date range
    const now = new Date();
    let startDate;
    switch (timeframe) {
      case '1m':
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case '3m':
        startDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
        break;
      case '6m':
        startDate = new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000);
        break;
      case '1y':
        startDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
        break;
      default:
        startDate = new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000);
    }

    // Generate mock analytics data
    const months = [];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonth = now.getMonth();
    const numMonths = timeframe === '1m' ? 1 : timeframe === '3m' ? 3 : timeframe === '6m' ? 6 : 12;
    
    for (let i = numMonths - 1; i >= 0; i--) {
      const monthIndex = (currentMonth - i + 12) % 12;
      months.push(monthNames[monthIndex]);
    }

    // Revenue data
    const revenue = months.map((month, index) => ({
      month,
      amount: Math.floor(Math.random() * 10000) + 5000 + (index * 1000)
    }));

    // Subscriptions data
    const subscriptions = months.map((month, index) => ({
      month,
      count: Math.floor(Math.random() * 100) + 50 + (index * 10)
    }));

    // Churn data
    const churn = months.map((month) => ({
      month,
      rate: Math.random() * 5 + 2 // 2-7% churn rate
    }));

    // Plan distribution
    const plans = await Plan.find({ isActive: true });
    const planDistribution = plans.map((plan, index) => {
      const colors = ['#E50914', '#00D4AA', '#FFC107', '#9C27B0', '#FF5722'];
      return {
        name: plan.name,
        value: Math.floor(Math.random() * 50) + 10,
        color: colors[index % colors.length]
      };
    });

    // Metrics
    const totalRevenue = revenue.reduce((sum, item) => sum + item.amount, 0);
    const activeSubscriptions = subscriptions[subscriptions.length - 1]?.count || 0;
    const totalCustomers = Math.floor(activeSubscriptions * 1.2);
    const avgChurn = churn.reduce((sum, item) => sum + item.rate, 0) / churn.length;

    const analytics = {
      revenue,
      subscriptions,
      churn,
      planDistribution,
      metrics: {
        totalRevenue,
        activeSubscriptions,
        totalCustomers,
        churnRate: avgChurn,
        revenueGrowth: 15.5,
        subscriptionGrowth: 12.3
      }
    };

    res.json(analytics);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get basic stats
router.get('/stats', auth, async (req, res) => {
  try {
    // In a real app, these would be actual database queries
    const stats = {
      totalRevenue: Math.floor(Math.random() * 100000) + 50000,
      activeSubscriptions: Math.floor(Math.random() * 500) + 250,
      totalCustomers: Math.floor(Math.random() * 1000) + 500,
      churnRate: Math.random() * 5 + 2
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;