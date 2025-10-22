const express = require('express');
const router = express.Router();
const { registerUser } = require('../controller/userController');
const {loginUser}= require('../controller/userController');

// POST /api/users/register
router.post('/register', registerUser);
router.post('/login',loginUser)

module.exports = router;
