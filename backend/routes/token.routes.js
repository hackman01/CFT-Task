const express = require('express');
const { forgot_password, reset_password } = require('../controllers/token.controller');
const router = express.Router();


router.post("/forgot-password",forgot_password)
router.post("/reset-password/:token",reset_password)

module.exports = router
