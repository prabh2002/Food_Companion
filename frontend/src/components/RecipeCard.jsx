import React from "react";
import { Heart, ChefHat, Utensils, Scroll } from "lucide-react";

export default function RecipeCard({
  recipe,
  onAddFavorite,
  onRemoveFavorite,
  isFavorited,
}) {
  const getDietColor = (diet) => {
    const d = diet?.toLowerCase() || "";
    if (d.includes("veg") && !d.includes("non"))
      return "bg-green-100 text-green-700 border-green-200";
    if (d.includes("keto"))
      return "bg-blue-100 text-blue-700 border-blue-200";
    return "bg-orange-100 text-orange-700 border-orange-200";
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 border border-gray-100 group flex flex-col h-full relative">

      {/* Top decorative strip */}
      <div className="h-2 bg-gradient-to-r from-orange-400 to-red-500" />

      <div className="p-6 flex flex-col flex-grow relative">

        {/* Favorite Icon */}
        <button
          onClick={() =>
            isFavorited
              ? onRemoveFavorite(recipe)
              : onAddFavorite(recipe)
          }
          className="absolute top-4 right-4 p-2 rounded-full bg-white shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors z-10"
          title={isFavorited ? "Remove Favorite" : "Add to Favorites"}
        >
          <Heart
            className={`w-6 h-6 transition-colors duration-300 ${
              isFavorited
                ? "fill-red-500 text-red-500"
                : "text-gray-400 hover:text-red-400"
            }`}
          />
        </button>

        {/* Title + tags */}
        <div className="mb-4 pr-10">
          <h3 className="text-xl font-bold text-gray-800 leading-tight mb-2 group-hover:text-orange-600 transition-colors">
            {recipe.name}
          </h3>

          <div className="flex flex-wrap gap-2">
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getDietColor(
                recipe.diet
              )}`}
            >
              {recipe.diet}
            </span>

            <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200">
              <Utensils className="w-3 h-3" />
              {recipe.cuisine}
            </span>
          </div>
        </div>

        {/* Ingredients */}
        <div className="space-y-4 flex-grow">

          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <ChefHat className="w-4 h-4 text-orange-500" />
              <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wide">
                Ingredients
              </h4>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-lg border border-gray-100">
              {recipe.ingredients}
            </p>
          </div>

          {/* Steps */}
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <Scroll className="w-4 h-4 text-orange-500" />
              <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wide">
                Preparation
              </h4>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed line-clamp-4 hover:line-clamp-none transition-all">
              {recipe.steps}
            </p>
          </div>
        </div>

        {/* Bottom button */}
        <div className="mt-6 pt-4 border-t border-gray-100">
          {isFavorited ? (
            <button
              onClick={() => onRemoveFavorite(recipe)}
              className="w-full py-2.5 px-4 rounded-lg bg-red-50 text-red-600 font-semibold text-sm hover:bg-red-100 border border-red-200 transition-colors flex items-center justify-center gap-2"
            >
              <Heart className="w-4 h-4 fill-current" />
              Remove Favorite
            </button>
          ) : (
            <button
              onClick={() => onAddFavorite(recipe)}
              className="w-full py-2.5 px-4 rounded-lg bg-gray-900 text-white font-semibold text-sm hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
            >
              <Heart className="w-4 h-4" />
              Add to Favorites
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
