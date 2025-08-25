const express = require('express');
const User = require('../models/User');
const Plan = require('../models/Plan');
const Subscription = require('../models/Subscription');
const Invoice = require('../models/Invoice');
const auth = require('../middleware/auth');
const router = express.Router();

// Middleware to check admin role
const adminAuth = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Admin role required.' });
  }
  next();
};

// Get admin stats
router.get('/stats', auth, adminAuth, async (req, res) => {
  try {
    const [totalUsers, totalPlans, subscriptions, invoices] = await Promise.all([
      User.countDocuments(),
      Plan.countDocuments({ isActive: true }),
      Subscription.find().populate('plan'),
      Invoice.find({ status: 'paid' })
    ]);

    const totalRevenue = invoices.reduce((sum, invoice) => sum + invoice.amount, 0);
    const activeSubscriptions = subscriptions.filter(sub => sub.status === 'active').length;

    const stats = {
      totalUsers,
      totalPlans,
      totalRevenue,
      activeSubscriptions
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all plans (admin)
router.get('/plans', auth, adminAuth, async (req, res) => {
  try {
    const plans = await Plan.find().sort({ createdAt: -1 });
    res.json(plans);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Toggle plan status
router.patch('/plans/:id/toggle', auth, adminAuth, async (req, res) => {
  try {
    const plan = await Plan.findById(req.params.id);
    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' });
    }

    plan.isActive = !plan.isActive;
    await plan.save();

    res.json({ message: 'Plan status updated', plan });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete plan
router.delete('/plans/:id', auth, adminAuth, async (req, res) => {
  try {
    const plan = await Plan.findByIdAndDelete(req.params.id);
    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' });
    }

    res.json({ message: 'Plan deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all users (admin)
router.get('/users', auth, adminAuth, async (req, res) => {
  try {
    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(100);

    // Add subscription count for each user
    const usersWithStats = await Promise.all(
      users.map(async (user) => {
        const subscriptionCount = await Subscription.countDocuments({ user: user._id });
        return {
          ...user.toObject(),
          subscriptions: subscriptionCount
        };
      })
    );

    res.json(usersWithStats);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update user role
router.patch('/users/:id/role', auth, adminAuth, async (req, res) => {
  try {
    const { role } = req.body;
    
    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'User role updated', user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;