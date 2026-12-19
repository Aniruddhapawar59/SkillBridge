
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createGoal,
    getGoals,
    updateGoal,
    deleteGoal
} = require("../controllers/goalController");

// All routes require login
router.use(protect);

// Create goal
router.post("/", createGoal);

// Get all goals
router.get("/", getGoals);

// Update goal
router.put("/:id", updateGoal);

// Delete goal
router.delete("/:id", deleteGoal);

module.exports = router;
