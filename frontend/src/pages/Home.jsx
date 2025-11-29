import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import api from "../services/api";
import RecipeCard from "../components/RecipeCard";
import { getCurrentUser } from "../services/auth";
// import aiAPI from "../services/ai_api";  // add this at the top


// ❗ If you don’t have assets, replace with placeholders
import heroImage from "../assets/Gemini_Generated_Image_9a7jyt9a7jyt9a7j.png";
import searchIcon from "../assets/search-shopping-svgrepo-com.svg";
import ingredientIcon from "../assets/ingredients-svgrepo-com.svg";
import dietIcon from "../assets/search-shopping-svgrepo-com.svg";
import cuisineIcon from "../assets/dish-svgrepo-com.svg";

export default function Home() {
  const [recipes, setRecipes] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const [query, setQuery] = useState("");
  const [ingredient, setIngredient] = useState("");
  const [diet, setDiet] = useState("");
  const [cuisine, setCuisine] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  // ⭐ Suggestions
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [favoritesMap, setFavoritesMap] = useState({});
  const user = getCurrentUser();

//   // ⭐ AI Recipe Generator States
// const [aiIngredients, setAiIngredients] = useState("");
// const [loadingAI, setLoadingAI] = useState(false);
// const [aiResult, setAiResult] = useState(null);

// // ⭐ AI Recipe State
// const [aiRecipe, setAiRecipe] = useState(null);
// const [aiLoading, setAiLoading] = useState(false);
// const [aiError, setAiError] = useState("");


  useEffect(() => {
    if (user) fetchFavorites();
  }, []);

  async function fetchRecipes() {
    setHasSearched(true);
    setIsLoading(true);

    try {
      const res = await api.get("/recipes", {
        params: { query, ingredient, diet, cuisine },
      });
      setRecipes(res.data.results);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }

  async function fetchFavorites() {
    try {
      const res = await api.get("/users/favorites");
      const favs = res.data.favorites || [];
      const map = {};
      favs.forEach((f) => (map[f._id] = true));
      setFavoritesMap(map);
    } catch (err) {
      console.error(err);
    }
  }

  // ⭐ Fetch live suggestions
  async function fetchSuggestions(text) {
    setQuery(text);

    if (!text.trim()) {
      setSuggestions([]);
      return;
    }

    try {
      const res = await api.get("/recipes/suggestions?q=" + text);
      setSuggestions(res.data);
      setShowSuggestions(true);
    } catch (err) {
      console.error(err);
    }
  }

  const addFav = async (recipe) => {
    try {
      await api.post("/users/favorites", { recipeId: recipe.id });
      setFavoritesMap((p) => ({ ...p, [recipe._id]: true }));
    } catch {
      alert("Please login to use favorites");
    }
  };

  const removeFav = async (recipe) => {
    try {
      await api.delete(`/users/favorites/${recipe.id}`);
      const updated = { ...favoritesMap };
      delete updated[recipe._id];
      setFavoritesMap(updated);
    } catch (err) {
      console.log(err);
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.5 },
    }),
  };

  // Stagger effect for the parent container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Delay between title and text
        delayChildren: 0.3,
      },
    },
  };

  // Slide up animation for text elements
  const textVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8, 
        ease: [0.2, 0.65, 0.3, 0.9] // Custom cubic-bezier for "pop" effect
      }
    },
  };

//   // ⭐ Call AI Model Server
// async function handleAIGenerate() {
//   if (!ingredient && !query) {
//     alert("Please enter at least one ingredient or a dish name.");
//     return;
//   }

//   setAiLoading(true);
//   setAiError("");
//   setAiRecipe(null);

//   try {
//     const res = await api.post("/ai/generate", {
//       ingredients: ingredient ? ingredient.split(",") : [query],
//       cuisine: cuisine || "indian",
//       num_recipes: 1,
//     });

//     setAiRecipe(res.data);
//   } catch (err) {
//     console.error(err);
//     setAiError("Failed to generate AI recipe");
//   } finally {
//     setAiLoading(false);
//   }
// }



  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* ⭐ Hero Section */}
      <motion.section
        className="relative h-[50vh] flex items-center justify-center text-white"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <motion.div 
            className="text-center px-6 relative z-10"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.h1 
                className="text-5xl md:text-7xl font-extrabold mb-.1 tracking-tight"
                variants={textVariants}
            >
                Discover{" "}
                {/* Animated Gradient Text */}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-500 to-orange-400 animate-gradient bg-300%">
                    Delicious
                </span>
                <br />
                Recipes
            </motion.h1>

            <motion.p 
                className="text-lg md:text-2xl text-slate-300 font-light max-w-2xl mx-auto leading-relaxed"
                variants={textVariants}
            >
                Explore a world of flavors with our <span className="text-white font-medium">curated</span> recipe collection.
            </motion.p>
        </motion.div>
      </motion.section>

      {/* ⭐ Search Section */}
      <section className="-mt-16 bg-white shadow-xl rounded-b-2xl p-8 max-w-5xl mx-auto relative z-20">
        <h2 className="text-center text-3xl font-semibold mb-6">
          Find Your Next Meal
        </h2>

        <div className="grid md:grid-cols-5 gap-4 relative">

          {/* ⭐ Search Input with Suggestions */}
          <div className="relative">
            <img src={searchIcon} className="w-5 absolute left-3 top-3 opacity-60" />

            <input
              className="w-full bg-gray-50 border-2 border-gray-200 rounded-lg py-2.5 pl-10 pr-3 focus:outline-none focus:border-orange-500 transition"
              placeholder="Dish name"
              value={query}
              onChange={(e) => fetchSuggestions(e.target.value)}
              onFocus={() => query && setShowSuggestions(true)}
            />

            {/* ⭐ Suggestion Dropdown */}
            <AnimatePresence>
              {showSuggestions && suggestions.length > 0 && (
                <motion.ul
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute z-30 bg-white w-full shadow-lg rounded-md border max-h-60 overflow-y-auto mt-1"
                >
                  {suggestions.map((s) => (
                    <li
                      key={s._id}
                      className="px-3 py-2 hover:bg-orange-50 cursor-pointer"
                      onClick={() => {
                        setQuery(s.name);
                        setShowSuggestions(false);
                      }}
                    >
                      {s.name}
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          {/* Other Filters */}
          <div className="relative">
            <img src={ingredientIcon} className="w-5 absolute left-3 top-3 opacity-60" />
            <input
              className="w-full bg-gray-50 border-2 border-gray-200 rounded-lg py-2.5 pl-10 pr-3"
              placeholder="Ingredient"
              value={ingredient}
              onChange={(e) => setIngredient(e.target.value)}
            />
          </div>

          <div className="relative">
            <img src={dietIcon} className="w-5 absolute left-3 top-3 opacity-60" />
            <select
              className="w-full bg-gray-50 border-2 border-gray-200 rounded-lg py-2.5 pl-10 pr-3"
              value={diet}
              onChange={(e) => setDiet(e.target.value)}
            >
              <option value="">All Diets</option>
              <option value="Vegetarian">Vegetarian</option>
              <option value="Vegan">Vegan</option>
              <option value="Non-Vegetarian">Non-Vegetarian</option>
            </select>
          </div>

          <div className="relative">
            <img src={cuisineIcon} className="w-5 absolute left-3 top-3 opacity-60" />
            <input
              className="w-full bg-gray-50 border-2 border-gray-200 rounded-lg py-2.5 pl-10 pr-3"
              placeholder="Cuisine"
              value={cuisine}
              onChange={(e) => setCuisine(e.target.value)}
            />
          </div>

          <button
            onClick={fetchRecipes}
            className="bg-orange-600 text-white font-bold rounded-lg px-6 py-2.5 hover:bg-orange-700"
          >
            {isLoading ? "Searching..." : "Search"}
          </button>
        </div>
      </section>

      {/* ⭐ AI Recipe Generator Section */}
{/* <section className="max-w-5xl mx-auto mt-10 bg-white shadow-xl rounded-xl p-8"> */}
  {/* <h2 className="text-3xl font-semibold mb-4 text-center"> */}
    {/* ✨ AI Recipe Generator */}
  {/* </h2> */}

  {/* <p className="text-gray-600 text-center mb-6"> */}
    {/* Enter ingredients you have, and AI will create a unique recipe for you. */}
  {/* </p> */}

  {/* <div className="flex flex-col md:flex-row gap-4"> */}
    {/* <input */}
      {/* className="w-full bg-gray-50 border-2 border-gray-200 rounded-lg py-2.5 px-4 focus:outline-none focus:border-purple-500 transition"
      placeholder="Example: paneer, tomato, garlic"
      value={aiIngredients}
      onChange={(e) => setAiIngredients(e.target.value)} */}
    {/* /> */}

    {/* <button
      onClick={handleAIGenerate}
      className="bg-purple-600 text-white font-bold rounded-lg px-6 py-2.5 hover:bg-purple-700 transition"
    >
      {loadingAI ? "Generating..." : "Generate Recipe"}
    </button>
  </div> */}

  {/* ⭐ AI Generated Recipe Output
{aiLoading && (
  <p className="text-center text-lg text-gray-600 py-10">
    Generating AI Recipe...
  </p>
)} */}

{/* {aiError && (
  <p className="text-center text-red-600 py-3">{aiError}</p>
)} */}

{/* {aiRecipe && (
  <div className="bg-white shadow-lg p-6 rounded-xl border border-orange-200 max-w-3xl mx-auto mb-10">
    <h2 className="text-3xl font-bold text-orange-600 mb-4">
      {aiRecipe.title}
    </h2>

    <h3 className="text-xl font-semibold mb-2">Ingredients:</h3>
    <ul className="list-disc ml-6 mb-4">
      {aiRecipe.ingredients.map((i, idx) => (
        <li key={idx}>{i}</li>
      ))}
    </ul>

    <h3 className="text-xl font-semibold mb-2">Instructions:</h3>
    <ol className="list-decimal ml-6 space-y-2">
      {aiRecipe.instructions.map((step, idx) => (
        <li key={idx}>{step}</li>
      ))}
    </ol>
  </div>
)} */}

{/* </section> */}


      {/* ⭐ Recipes Grid */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        {!hasSearched && (
          <p className="text-center text-lg text-gray-600 py-20">
            Start typing and search for recipes 🔍
          </p>
        )}

        {hasSearched && recipes.length === 0 && !isLoading && (
          <p className="text-center text-lg text-gray-600 py-10">
            No recipes found.
          </p>
        )}

        {isLoading && (
          <p className="text-center text-lg text-gray-600 py-10">
            Loading delicious recipes...
          </p>
        )}

        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {recipes.map((r, index) => (
            <motion.div
              key={r._id}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              custom={index}
            >
              <RecipeCard
                recipe={r}
                onAddFavorite={addFav}
                onRemoveFavorite={removeFav}
                isFavorited={favoritesMap[r._id]}
              />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
