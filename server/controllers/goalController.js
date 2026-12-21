
const mongoose = require("mongoose");
const Goal = require("../models/Goal");

const ALLOWED_STATUSES = [
    "Not Started",
    "In Progress",
    "Completed"
];

// Validate target date and prevent past dates
const parseFutureDate = (value) => {
    if (typeof value !== "string" || !value.trim()) {
        return null;
    }

    const dateString = value.trim();
    const match = dateString.match(/^(\d{4})-(\d{2})-(\d{2})$/);

    let date;

    if (match) {
        const year = Number(match[1]);
        const month = Number(match[2]);
        const day = Number(match[3]);

        date = new Date(year, month - 1, day);

        // Reject invalid calendar dates
        if (
            date.getFullYear() !== year ||
            date.getMonth() !== month - 1 ||
            date.getDate() !== day
        ) {
            return null;
        }
    } else {
        date = new Date(dateString);
    }

    if (Number.isNaN(date.getTime())) {
        return null;
    }

    const targetDay = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
    );

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return targetDay >= today ? date : null;
};

// Handle validation and database errors
const handleGoalError = (res, error, message) => {
    if (
        error.name === "ValidationError" ||
        error.name === "CastError"
    ) {
        return res.status(400).json({
            message: "Invalid goal data",
            details: error.message
        });
    }

    console.error(message, error);

    return res.status(500).json({
        message
    });
};

// Create a new goal
const createGoal = async (req, res) => {
    try {
        const {
            title,
            description = "",
            category,
            targetDate
        } = req.body || {};

        if (
            typeof title !== "string" ||
            !title.trim() ||
            typeof category !== "string" ||
            !category.trim() ||
            !targetDate
        ) {
            return res.status(400).json({
                message: "Please provide a valid title, category and target date."
            });
        }

        if (title.trim().length > 100) {
            return res.status(400).json({
                message: "Goal title cannot exceed 100 characters."
            });
        }

        if (typeof description !== "string") {
            return res.status(400).json({
                message: "Description must be text."
            });
        }

        if (description.trim().length > 500) {
            return res.status(400).json({
                message: "Description cannot exceed 500 characters."
            });
        }

        if (category.trim().length > 50) {
            return res.status(400).json({
                message: "Category cannot exceed 50 characters."
            });
        }

        const validDate = parseFutureDate(targetDate);

        if (!validDate) {
            return res.status(400).json({
                message: "Please provide a valid target date that is not in the past."
            });
        }

        const goal = await Goal.create({
            user: req.user.id,
            title: title.trim(),
            description: description.trim(),
            category: category.trim(),
            targetDate: validDate
        });

        return res.status(201).json({
            message: "Goal created successfully",
            goal
        });

    } catch (error) {
        return handleGoalError(
            res,
            error,
            "Failed to create goal"
        );
    }
};

// Get all goals of logged-in user
const getGoals = async (req, res) => {
    try {
        const goals = await Goal.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        return res.json(goals);

    } catch (error) {
        console.error("Failed to fetch goals:", error);

        return res.status(500).json({
            message: "Failed to fetch goals"
        });
    }
};

// Update a goal
const updateGoal = async (req, res) => {
    try {
        const goalId = req.params.id;

        // Validate MongoDB ObjectId
        if (!/^[0-9a-fA-F]{24}$/.test(goalId)) {
            return res.status(400).json({
                message: "Invalid goal ID"
            });
        }

        const body = req.body;

        if (
            !body ||
            typeof body !== "object" ||
            Array.isArray(body)
        ) {
            return res.status(400).json({
                message: "Invalid request body"
            });
        }

        // Only allow safe goal fields to be updated
        const allowedFields = [
            "title",
            "description",
            "category",
            "targetDate",
            "progress",
            "status"
        ];

        const unknownFields = Object.keys(body).filter(
            field => !allowedFields.includes(field)
        );

        if (unknownFields.length > 0) {
            return res.status(400).json({
                message: "One or more fields cannot be updated."
            });
        }

        const updates = {};

        if ("title" in body) {
            if (
                typeof body.title !== "string" ||
                !body.title.trim() ||
                body.title.trim().length > 100
            ) {
                return res.status(400).json({
                    message: "Please provide a valid goal title."
                });
            }

            updates.title = body.title.trim();
        }

        if ("description" in body) {
            if (
                typeof body.description !== "string" ||
                body.description.trim().length > 500
            ) {
                return res.status(400).json({
                    message: "Please provide a valid description."
                });
            }

            updates.description = body.description.trim();
        }

        if ("category" in body) {
            if (
                typeof body.category !== "string" ||
                !body.category.trim() ||
                body.category.trim().length > 50
            ) {
                return res.status(400).json({
                    message: "Please provide a valid category."
                });
            }

            updates.category = body.category.trim();
        }

        if ("targetDate" in body) {
            const validDate = parseFutureDate(body.targetDate);

            if (!validDate) {
                return res.status(400).json({
                    message: "Target date must be valid and not in the past."
                });
            }

            updates.targetDate = validDate;
        }

        if ("progress" in body) {
            if (
                typeof body.progress !== "number" ||
                !Number.isFinite(body.progress) ||
                body.progress < 0 ||
                body.progress > 100
            ) {
                return res.status(400).json({
                    message: "Progress must be a number between 0 and 100."
                });
            }

            updates.progress = body.progress;
        }

        if ("status" in body) {
            if (!ALLOWED_STATUSES.includes(body.status)) {
                return res.status(400).json({
                    message: "Invalid goal status."
                });
            }

            updates.status = body.status;
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid fields provided for update."
            });
        }

        const goal = await Goal.findOneAndUpdate(
            {
                _id: goalId,
                user: req.user.id
            },
            updates,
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

        return res.json({
            message: "Goal updated successfully",
            goal
        });

    } catch (error) {
        return handleGoalError(
            res,
            error,
            "Failed to update goal"
        );
    }
};

// Delete a goal
const deleteGoal = async (req, res) => {
    try {
        const goalId = req.params.id;

        if (!/^[0-9a-fA-F]{24}$/.test(goalId)) {
            return res.status(400).json({
                message: "Invalid goal ID"
            });
        }

        const goal = await Goal.findOneAndDelete({
            _id: goalId,
            user: req.user.id
        });

        if (!goal) {
            return res.status(404).json({
                message: "Goal not found"
            });
        }

        return res.json({
            message: "Goal deleted successfully"
        });

    } catch (error) {
        return handleGoalError(
            res,
            error,
            "Failed to delete goal"
        );
    }
};

module.exports = {
    createGoal,
    getGoals,
    updateGoal,
    deleteGoal
};
