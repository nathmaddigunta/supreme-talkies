const express = require('express');
const router = express.Router();
const { loginAdmin, seedAdmin } = require('../controllers/authController');

router.post('/login', loginAdmin);
router.get('/seed', seedAdmin); // Run once to create admin user
module.exports = router;
