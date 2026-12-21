
const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser
} = require("../controllers/authController");

const {
    loginLimiter,
    registerLimiter
} = require("../middleware/rateLimitMiddleware");

// Registration route
router.post("/register", registerLimiter, registerUser);

// Login route
router.post("/login", loginLimiter, loginUser);

module.exports = router;
