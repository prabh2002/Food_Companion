import React, { useEffect, useState } from "react";
import { Heart, ArrowLeft, ChefHat } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import RecipeCard from "../components/RecipeCard";
import { motion, AnimatePresence } from "framer-motion";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    loadFavorites();
  }, []);

  async function loadFavorites() {
    setLoading(true);
    try {
      const res = await api.get("/users/favorites");
      setFavorites(res.data.favorites);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const removeFav = async (recipe) => {
    const previousFavorites = [...favorites];

    // Optimistic UI update
    setFavorites((prev) => prev.filter((f) => f._id !== recipe._id));

    try {
      await api.delete(`/users/favorites/${recipe.id}`);
    } catch (err) {
      console.log(err);
      setFavorites(previousFavorites);
      alert("Failed to remove favorite");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center gap-4">

          {/* Back Button */}
          <button
            onClick={() => navigate("/")}
            className="p-2 -ml-2 rounded-full hover:bg-gray-100 text-gray-600 transition"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>

          {/* Title */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Heart className="text-red-500 fill-red-500 w-6 h-6" />
              Your Favorites
            </h2>
            <p className="text-slate-500 text-sm">
              {favorites.length}{" "}
              {favorites.length === 1 ? "recipe" : "recipes"} saved
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        
        {/* Loading State */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 opacity-60">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mb-4"></div>
            <p className="text-gray-500">Loading your cookbook...</p>
          </div>
        ) : (
          <>
            {/* Empty State */}
            {favorites.length === 0 ? (
              <div className="text-center py-24 bg-white rounded-2xl border border-dashed border-gray-300 mx-auto max-w-lg">
                <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-orange-50 mb-6">
                  <ChefHat className="h-10 w-10 text-orange-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  No favorites yet
                </h3>
                <p className="text-gray-500 mb-6 max-w-sm mx-auto">
                  Start exploring recipes and save your favorites to build a personal cookbook.
                </p>
                <button
                  onClick={() => navigate("/")}
                  className="px-6 py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-lg transition shadow-sm"
                >
                  Browse Recipes
                </button>
              </div>
            ) : (
              /* Favorites Grid */
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {favorites.map((f, index) => (
                  <motion.div
                    key={f._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                  >
                    <RecipeCard
                      recipe={f}
                      isFavorited={true}
                      onRemoveFavorite={removeFav}
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
