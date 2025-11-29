const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Recipe = require("../models/Recipe");
const authMiddleware = require("../middleware/authMiddleware");

// ----------------------------------------------------------
// GET /users/favorites
// Returns all favorite recipes of logged-in user
// ----------------------------------------------------------
router.get("/favorites", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).populate("favorites");
    if (!user) return res.status(404).json({ msg: "User not found" });

    res.json({ favorites: user.favorites });
  } catch (err) {
    console.error("GET favorites error:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ----------------------------------------------------------
// POST /users/favorites
// Body: { recipeId }
// Adds a recipe to favorites list
// ----------------------------------------------------------
router.post("/favorites", authMiddleware, async (req, res) => {
  try {
    const { recipeId } = req.body;
    const userId = req.user.id;

    const recipe =
      (await Recipe.findOne({ id: recipeId })) ||
      (await Recipe.findById(recipeId));

    if (!recipe) {
      return res.status(404).json({ msg: "Recipe not found" });
    }

    const user = await User.findById(userId);

    // Don't duplicate favorites
    if (user.favorites.includes(recipe._id)) {
      return res.json({ msg: "Already in favorites" });
    }

    user.favorites.push(recipe._id);
    await user.save();

    res.json({ msg: "Added to favorites", recipe });
  } catch (err) {
    console.error("POST favorites error:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ----------------------------------------------------------
// DELETE /users/favorites/:id
// Removes recipe from favorites list
// ----------------------------------------------------------
router.delete("/favorites/:id", authMiddleware, async (req, res) => {
  try {
    const recipeId = req.params.id;
    const userId = req.user.id;

    const recipe =
      (await Recipe.findOne({ id: recipeId })) ||
      (await Recipe.findById(recipeId));

    if (!recipe) {
      return res.status(404).json({ msg: "Recipe not found" });
    }

    const user = await User.findById(userId);

    user.favorites = user.favorites.filter(
      (fav) => fav.toString() !== recipe._id.toString()
    );

    await user.save();

    res.json({ msg: "Removed from favorites" });
  } catch (err) {
    console.error("DELETE favorites error:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
