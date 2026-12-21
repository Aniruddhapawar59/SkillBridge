
const mongoose = require("mongoose");

const goalSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        title: {
            type: String,
            required: true,
            trim: true,
            minlength: [1, "Goal title cannot be empty"],
            maxlength: [100, "Goal title cannot exceed 100 characters"]
        },

        description: {
            type: String,
            default: "",
            trim: true,
            maxlength: [500, "Description cannot exceed 500 characters"]
        },

        category: {
            type: String,
            required: true,
            trim: true,
            maxlength: [50, "Category cannot exceed 50 characters"]
        },

        progress: {
            type: Number,
            default: 0,
            min: [0, "Progress cannot be below 0"],
            max: [100, "Progress cannot exceed 100"]
        },

        targetDate: {
            type: Date,
            required: true
        },

        status: {
            type: String,
            enum: ["Not Started", "In Progress", "Completed"],
            default: "Not Started"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Goal", goalSchema);
