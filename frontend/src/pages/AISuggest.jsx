import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Wand2, Loader2 } from "lucide-react";

export default function AISuggest() {
  const [ingredients, setIngredients] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [loading, setLoading] = useState(false);
  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState("");

  // ----------------------------
  // Generate AI Recipe
  // ----------------------------
  const handleGenerate = async () => {
    if (!ingredients.trim()) {
      setError("Please enter at least one ingredient.");
      return;
    }

    setError("");
    setLoading(true);
    setRecipe(null);

    try {
      const res = await axios.post("http://localhost:8000/ai/generate", {
        ingredients: ingredients.split(",").map((x) => x.trim()),
        cuisine,
        num_recipes: 1,
      });

      // The server returns: { success: true, recipe: {...} }
      setRecipe(res.data.recipe);
    } catch (err) {
      console.error(err);
      setError("AI could not generate a recipe. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ----------------------------
  // Format Instructions
  // ----------------------------
  const getInstructionsArray = (instructions) => {
    if (!instructions) return [];

    // If already an array
    if (Array.isArray(instructions)) return instructions;

    // If a string → split into sentences
    return instructions
      .split(".")
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
  };

  // ----------------------------
  // Format Ingredients
  // ----------------------------
  const getIngredientsArray = (ingredients) => {
    if (!ingredients) return [];

    // Case 1: ["paneer", "tomato"]
    if (Array.isArray(ingredients) && typeof ingredients[0] === "string") {
      return ingredients;
    }

    // Case 2: [{"name": "paneer", "quantity": "1 cup"}]
    if (Array.isArray(ingredients)) {
      return ingredients.map((i) =>
        typeof i === "string" ? i : `${i.name} - ${i.quantity}`
      );
    }

    return [];
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 font-sans">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-8"
      >
        <h1 className="text-4xl font-bold text-center mb-6 flex items-center justify-center gap-3">
          <Wand2 className="text-orange-600" /> AI Recipe Generator
        </h1>

        <p className="text-center text-gray-600 mb-6">
          Enter your ingredients and let AI create a recipe magically 🍽️✨
        </p>

        {/* ---------------------------- */}
        {/* Inputs */}
        {/* ---------------------------- */}
        <div className="space-y-5">
          <div>
            <label className="font-semibold">Ingredients (comma separated)</label>
            <input
              type="text"
              className="w-full mt-1 p-3 border rounded-lg bg-gray-50 focus:border-orange-500 outline-none"
              placeholder="Example: paneer, tomato, garlic"
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
            />
          </div>

          <div>
            <label className="font-semibold">Cuisine (optional)</label>
            <input
              type="text"
              className="w-full mt-1 p-3 border rounded-lg bg-gray-50 focus:border-orange-500 outline-none"
              placeholder="Indian, Italian, Chinese..."
              value={cuisine}
              onChange={(e) => setCuisine(e.target.value)}
            />
          </div>

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-3 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition flex justify-center items-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Wand2 />}
            {loading ? "Generating..." : "Generate Recipe"}
          </button>
        </div>

        {/* ---------------------------- */}
        {/* Output */}
        {/* ---------------------------- */}
        {recipe && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-10 p-6 bg-orange-50 border border-orange-200 rounded-xl"
          >
            <h2 className="text-2xl font-bold mb-3 text-orange-700">
              {recipe.title}
            </h2>

            {/* Ingredients */}
            <h3 className="font-semibold text-lg mt-4">Ingredients:</h3>
            <ul className="list-disc list-inside text-gray-700">
              {getIngredientsArray(recipe.ingredients).map((ing, i) => (
                <li key={i}>{ing}</li>
              ))}
            </ul>

            {/* Instructions */}
            <h3 className="font-semibold text-lg mt-4">Instructions:</h3>
            <ol className="list-decimal list-inside text-gray-700 space-y-1">
              {getInstructionsArray(recipe.instructions).map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
