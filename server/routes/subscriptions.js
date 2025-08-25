const express = require('express');
const Subscription = require('../models/Subscription');
const Plan = require('../models/Plan');
const auth = require('../middleware/auth');
const router = express.Router();

// Get user's subscriptions
router.get('/', auth, async (req, res) => {
  try {
    const subscriptions = await Subscription.find({ user: req.user.userId })
      .populate('plan')
      .sort({ createdAt: -1 });
    res.json(subscriptions);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create new subscription
router.post('/', auth, async (req, res) => {
  try {
    const { planId } = req.body;
    
    const plan = await Plan.findById(planId);
    if (!plan || !plan.isActive) {
      return res.status(404).json({ message: 'Plan not found or inactive' });
    }

    const subscription = new Subscription({
      user: req.user.userId,
      plan: planId,
      nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days from now
    });

    await subscription.save();
    await subscription.populate('plan');
    
    res.status(201).json(subscription);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Pause subscription
router.patch('/:id/pause', auth, async (req, res) => {
  try {
    const subscription = await Subscription.findOne({
      _id: req.params.id,
      user: req.user.userId
    });

    if (!subscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }

    if (subscription.status !== 'active') {
      return res.status(400).json({ message: 'Can only pause active subscriptions' });
    }

    subscription.status = 'paused';
    subscription.pausedAt = new Date();
    await subscription.save();

    res.json({ message: 'Subscription paused successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Resume subscription
router.patch('/:id/resume', auth, async (req, res) => {
  try {
    const subscription = await Subscription.findOne({
      _id: req.params.id,
      user: req.user.userId
    });

    if (!subscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }

    if (subscription.status !== 'paused') {
      return res.status(400).json({ message: 'Can only resume paused subscriptions' });
    }

    subscription.status = 'active';
    subscription.pausedAt = undefined;
    await subscription.save();

    res.json({ message: 'Subscription resumed successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Cancel subscription
router.patch('/:id/cancel', auth, async (req, res) => {
  try {
    const { reason } = req.body;
    
    const subscription = await Subscription.findOne({
      _id: req.params.id,
      user: req.user.userId
    });

    if (!subscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }

    subscription.status = 'cancelled';
    subscription.cancelReason = reason;
    subscription.endDate = new Date();
    await subscription.save();

    res.json({ message: 'Subscription cancelled successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Upgrade subscription
router.patch('/:id/upgrade', auth, async (req, res) => {
  try {
    const { planId } = req.body;
    
    const [subscription, newPlan] = await Promise.all([
      Subscription.findOne({
        _id: req.params.id,
        user: req.user.userId
      }),
      Plan.findById(planId)
    ]);

    if (!subscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }

    if (!newPlan || !newPlan.isActive) {
      return res.status(404).json({ message: 'New plan not found or inactive' });
    }

    subscription.plan = planId;
    await subscription.save();
    await subscription.populate('plan');

    res.json({ message: 'Subscription upgraded successfully', subscription });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;