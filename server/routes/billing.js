const express = require('express');
const Invoice = require('../models/Invoice');
const Subscription = require('../models/Subscription');
const auth = require('../middleware/auth');
const router = express.Router();

// Get user's invoices
router.get('/invoices', auth, async (req, res) => {
  try {
    const invoices = await Invoice.find({ user: req.user.userId })
      .populate('subscription')
      .sort({ createdAt: -1 })
      .limit(20);
    
    res.json(invoices);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get payment methods (mock data)
router.get('/payment-methods', auth, async (req, res) => {
  try {
    // Mock payment methods - in real app, fetch from Stripe
    const paymentMethods = [
      {
        _id: 'pm_1',
        type: 'card',
        last4: '4242',
        brand: 'visa',
        expiryMonth: 12,
        expiryYear: 2025,
        isDefault: true
      },
      {
        _id: 'pm_2',
        type: 'card',
        last4: '5555',
        brand: 'mastercard',
        expiryMonth: 8,
        expiryYear: 2026,
        isDefault: false
      }
    ];
    
    res.json(paymentMethods);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Download invoice
router.get('/invoices/:id/download', auth, async (req, res) => {
  try {
    const invoice = await Invoice.findOne({
      _id: req.params.id,
      user: req.user.userId
    });

    if (!invoice) {
      return res.status(404).json({ message: 'Invoice not found' });
    }

    // Mock PDF content
    const pdfContent = `Invoice #${invoice.invoiceNumber}\nAmount: $${invoice.amount}\nStatus: ${invoice.status}`;
    
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="invoice-${invoice.invoiceNumber}.pdf"`);
    res.send(Buffer.from(pdfContent));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;