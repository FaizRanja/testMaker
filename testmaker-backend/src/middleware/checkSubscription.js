const prisma = require('../config/prisma');

const checkSubscription = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const requestedClass = req.body.className || req.query.className;

    // Admin has full access
    if (req.user.role === 'ADMIN') {
      return next();
    }

    const subscription = await prisma.subscription.findUnique({
      where: { userId }
    });

    if (!subscription) {
      return res.status(403).json({
        message: 'No active subscription found. Please subscribe to generate papers.'
      });
    }

    // Check if subscription is active and not expired
    const now = new Date();
    if (!subscription.isActive || subscription.expiryDate < now || subscription.paymentStatus !== 'CONFIRMED') {
      return res.status(403).json({
        message: 'Your subscription is inactive or has expired.'
      });
    }

    // If a specific class is requested, check if it's allowed
    if (requestedClass) {
      const allowedClasses = Array.isArray(subscription.allowedClasses) 
        ? subscription.allowedClasses 
        : JSON.parse(subscription.allowedClasses || '[]');

      if (!allowedClasses.includes(requestedClass)) {
        return res.status(403).json({
          message: `Your current plan does not allow access to ${requestedClass}.`
        });
      }
    }

    next();
  } catch (error) {
    res.status(500).json({ message: 'Error checking subscription', error: error.message });
  }
};

module.exports = checkSubscription;
