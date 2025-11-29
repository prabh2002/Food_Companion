const mongoose = require('mongoose');

const RecipeSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  name: String,
  diet: String,
  cuisine: String,
  ingredients: String,
  steps: String
}, { timestamps: true });

module.exports = mongoose.model('Recipe', RecipeSchema);
