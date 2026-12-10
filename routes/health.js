const express = require('express');
const router  = express.Router();

/**
 * GET /api/health
 * Basic health-check used by Render and monitoring tools.
 */
router.get('/', (_req, res) => {
  res.status(200).json({
    success:   true,
    message:   'Backend is running',
    service:   'rahul-portfolio-backend',
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
