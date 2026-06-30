const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  goal: { type: String, default: "" },
  languages: [{ type: String }],
  skillLevels: {
    HTML: { type: String, default: "Never Learned" },
    CSS: { type: String, default: "Never Learned" },
    JavaScript: { type: String, default: "Never Learned" },
    Git: { type: String, default: "Never Learned" },
    DSA: { type: String, default: "Never Learned" },
  },
  hoursPerDay: { type: String, default: "" },
  daysPerWeek: { type: Number, default: 0 },
  deadline: { type: String, default: "" },

  progress: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
  testsTaken: { type: Number, default: 0 },
  projectsBuilt: { type: Number, default: 0 },

  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("User", userSchema);