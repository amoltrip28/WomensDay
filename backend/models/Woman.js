const mongoose = require('mongoose');

const timelineEventSchema = new mongoose.Schema({
  year: { type: Number, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
});

const womanSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    birthYear: { type: Number, required: true },
    deathYear: { type: Number, default: null },
    profession: { type: String, required: true },
    summary: { type: String, required: true },
    personalityPrompt: { type: String, required: true },
    portrait: { type: String, default: '' },
    timeline: [timelineEventSchema],
    quotes: [String],
    achievements: [
      {
        title: { type: String, required: true },
        description: { type: String, required: true },
        year: { type: Number },
      },
    ],
    challenges: [
      {
        title: { type: String, required: true },
        description: { type: String, required: true },
      },
    ],
    featured: { type: Boolean, default: false },
    badges: [
      {
        name: { type: String },
        icon: { type: String },
        description: { type: String },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Woman', womanSchema);
