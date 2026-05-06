const express = require('express');
const prisma = require('../config/prisma');
const { verifyToken, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/subscriptions/request
// @desc    Request a subscription (Institute)
router.post('/request', verifyToken, async (req, res) => {
  try {
    const { planName, allowedClasses, amount, paymentProof } = req.body;

    const expiryDate = new Date();
    expiryDate.setFullYear(expiryDate.getFullYear() + 1); // Default 1 year

    const subscription = await prisma.subscription.upsert({
      where: { userId: req.user.id },
      update: {
        planName,
        allowedClasses,
        amount: parseFloat(amount),
        expiryDate,
        paymentStatus: 'PENDING',
        paymentProof,
        isActive: false
      },
      create: {
        userId: req.user.id,
        planName,
        allowedClasses,
        amount: parseFloat(amount),
        expiryDate,
        paymentStatus: 'PENDING',
        paymentProof,
        isActive: false
      }
    });

    res.status(201).json(subscription);
  } catch (error) {
    res.status(500).json({ message: 'Error requesting subscription', error: error.message });
  }
});

// @route   GET /api/subscriptions/admin/all
// @desc    Get all subscription requests (Admin only)
router.get('/admin/all', verifyToken, requireAdmin, async (req, res) => {
  try {
    const subs = await prisma.subscription.findMany({
      include: { user: { select: { name: true, email: true, phone: true } } }
    });
    res.json(subs);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching subscriptions', error: error.message });
  }
});

// @route   PUT /api/subscriptions/admin/verify/:id
// @desc    Verify/Approve subscription (Admin only)
router.put('/admin/verify/:id', verifyToken, requireAdmin, async (req, res) => {
  try {
    const { status, isActive } = req.body; // status: CONFIRMED/REJECTED

    const sub = await prisma.subscription.update({
      where: { id: parseInt(req.params.id) },
      data: {
        paymentStatus: status,
        isActive: isActive !== undefined ? isActive : (status === 'CONFIRMED')
      }
    });

    res.json(sub);
  } catch (error) {
    res.status(500).json({ message: 'Error updating subscription', error: error.message });
  }
});

module.exports = router;
