const express = require("express");
const router = express.Router();
const Recipe = require("../models/Recipe");
const fs = require("fs");
const path = require("path");

//
// 🌟 Seed Database from recipes.json on first run
//
async function seedIfEmpty() {
  try {
    const count = await Recipe.countDocuments();

    if (count === 0) {
      const raw = fs.readFileSync(
        path.join(__dirname, "..", "data", "recipes.json"),
        "utf-8"
      );

      const arr = JSON.parse(raw);

      await Recipe.insertMany(arr);
      console.log(`✔ Seeded recipes collection (${arr.length} items)`);
    }
  } catch (err) {
    console.error("❌ Seeding error:", err);
  }
}
seedIfEmpty();


//
// 🌟 GET /recipes 
// FULL FILTER SEARCH + PAGINATION
//
router.get("/", async (req, res) => {
  try {
    const {
      query,         // name search
      ingredient,    // ingredient search
      diet,          // diet filter
      cuisine,       // cuisine filter
      page = 1,
      limit = 50,
    } = req.query;

    let filters = {};

    //
    // Diet filter → Exact match
    //
    if (diet) {
      filters.diet = new RegExp(`^${diet}$`, "i");
    }

    //
    // Cuisine filter → Partial match
    //
    if (cuisine) {
      filters.cuisine = new RegExp(cuisine, "i");
    }

    //
    // Name + Ingredient filters → AND conditions
    //
    const andConditions = [];

    if (query) {
      andConditions.push({
        name: { $regex: query, $options: "i" },
      });
    }

    if (ingredient) {
      andConditions.push({
        ingredients: { $regex: ingredient, $options: "i" },
      });
    }

    //
    // Combine AND conditions (if any)
    //
    if (andConditions.length > 0) {
      filters.$and = andConditions;
    }

    //
    // Pagination
    //
    const skip = (Number(page) - 1) * Number(limit);
    const total = await Recipe.countDocuments(filters);

    const results = await Recipe.find(filters)
      .skip(skip)
      .limit(Number(limit))
      .lean();

    res.json({
      total,
      page: Number(page),
      results,
    });
  } catch (err) {
    console.error("❌ Get recipes error:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

//
// 🌟 GET /recipes/suggestions
// Live search suggestions (only name field)
//
router.get("/suggestions", async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.json([]);

    const suggestions = await Recipe.find(
      { name: { $regex: q, $options: "i" } },
      { name: 1 } // only return name field
    )
      .limit(10)
      .lean();

    res.json(suggestions);
  } catch (err) {
    console.error("❌ Suggestions error:", err);
    res.status(500).json({ msg: "Server error" });
  }
});


//
// 🌟 GET /recipes/:id
// Supports both numeric "id" and MongoDB "_id"
//
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    let recipe = null;

    // Try numeric id
    if (!isNaN(id)) {
      recipe = await Recipe.findOne({ id: Number(id) });
    }

    // Try MongoDB ObjectId
    if (!recipe) {
      recipe = await Recipe.findById(id);
    }

    if (!recipe) {
      return res.status(404).json({ msg: "Recipe not found" });
    }

    res.json(recipe);
  } catch (err) {
    console.error("❌ Get recipe by id error:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
