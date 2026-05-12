const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  githubLink: {
    type: String,
    required: true,
  },
  liveDemo: {
    type: String,
  },
  techStack: {
    type: [String],
  },
});

module.exports = mongoose.model("Project", projectSchema);