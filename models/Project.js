// Dependency imports
const mongoose = require("mongoose");

// Define Project schema
const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    // Owner of the project
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compile model from schema into Project collection
const Project = mongoose.model("Project", projectSchema);

// Export the Project model
module.exports = Project;