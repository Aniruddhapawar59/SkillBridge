
const Goal = require("../models/Goal");

// Create a new goal
const createGoal = async (req, res) => {
    try {
        const { title, description, category, targetDate } = req.body;

        if (!title || !category || !targetDate) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        const goal = await Goal.create({
            user: req.user.id,
            title,
            description,
            category,
            targetDate
        });

        res.status(201).json({
            message: "Goal created successfully",
            goal
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create goal",
            error: error.message
        });
    }
};

// Get all goals of logged-in user
const getGoals = async (req, res) => {
    try {
        const goals = await Goal.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.json(goals);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch goals",
            error: error.message
        });
    }
};

// Update a goal
const updateGoal = async (req, res) => {
    try {
        const goal = await Goal.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!goal) {
            return res.status(404).json({
                message: "Goal not found"
            });
        }

        res.json({
            message: "Goal updated successfully",
            goal
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update goal",
            error: error.message
        });
    }
};

// Delete a goal
const deleteGoal = async (req, res) => {
    try {
        const goal = await Goal.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!goal) {
            return res.status(404).json({
                message: "Goal not found"
            });
        }

        res.json({
            message: "Goal deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete goal",
            error: error.message
        });
    }
};

module.exports = {
    createGoal,
    getGoals,
    updateGoal,
    deleteGoal
};
