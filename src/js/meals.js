import {
  categoriesGrid,
  recipesCount,
  recipesGrid,
  areaBntsContainer,
} from "./main.js";
import { loadingSpinner, emptyState } from "./ui/components.js";
let categortyList = [];
let mealsList = [];
export async function getAllCategories() {
  try {
    const res = await fetch(
      "https://nutriplan-api.vercel.app/api/meals/categories",
    );
    if (!res.ok) throw new Error("Meals Categories Not Found");
    const data = await res.json();
    categortyList = data.results;
    displayCategories();
  } catch (e) {
    console.log(e);
    categoriesGrid.innerHTML = ` <div
                              class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
                                data-category="Beef"
                                >
                                  <div class="flex items-center gap-2.5">
                                  <div
                                    class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                                  >
                                    <i class="fa-solid fa-drumstick-bite"></i>
                                  </div>
                                  <div>
                                    <h3 class="text-sm font-bold text-gray-900">Beef</h3>
                                  </div>
                                </div>
                              </div>`;
  }

  const categoryFiltterBtns = document.querySelectorAll(
    "#categories-grid .category-card",
  );
  categoryFiltterBtns.forEach((categoryBtn) => {
    categoryBtn.addEventListener("click", () => {
      const categeoryName = categoryBtn.dataset.category;
      filterMealsByCategory(categeoryName);
    });
  });
}
function displayCategories() {
  let content = "";
  categortyList.forEach((category) => {
    content += `
            <div
              class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${category.name}"
             >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  <i class="fa-solid fa-drumstick-bite"></i>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${category.name}</h3>
                </div>
              </div>
            </div>
    `;
  });
  categoriesGrid.innerHTML = content;
}
export async function getAllMeals() {
  recipesGrid.innerHTML = loadingSpinner();
  try {
    const res = await fetch(
      "https://nutriplan-api.vercel.app/api/meals/search?q=chicken&page=1&limit=25",
    );
    if (!res.ok) throw new Error("Meals Not Found");
    const data = await res.json();
    mealsList = data.results; //set data to array
    recipesCount.innerHTML = `Showing ${mealsList.length} recipes`;
    displayMeals();
  } catch (e) {
    console.log(e);
    recipesCount.innerHTML = `Showing 0 recipes`;
    recipesGrid.innerHTML = emptyState();
  }
}
function displayMeals() {
  let content = ``;
  mealsList.forEach((meal) => {
    content += `
              <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${meal.id}" 
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${meal.thumbnail}"
                  alt="${meal.name}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                    ${meal.category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${meal.area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${meal.name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  ${meal.instructions[0]}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${meal.category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${meal.area}
                  </span>
                </div>
              </div>
            </div>
        
        `;
  });
  recipesGrid.innerHTML = content;
}
export async function filterMealsByCategory(category) {
  recipesGrid.innerHTML = loadingSpinner();
  try {
    const res = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/filter?category=${category}&page=1&limit=25`,
    );
    const data = await res.json();
    mealsList = data.results;
    recipesCount.innerHTML = `Showing ${mealsList.length} ${category} recipes`;
    displayMeals();
    if (mealsList.length == 0) {
      recipesGrid.innerHTML = emptyState();
    }
  } catch {
    recipesCount.innerHTML = `Showing 0 ${category} recipes`;
    recipesGrid.innerHTML = emptyState();
  }
}

export async function filterMealsByArea(area) {
  recipesGrid.innerHTML = loadingSpinner();
  try {
    const res = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/filter?area=${area}&page=1&limit=25`,
    );
    if (!res.ok) throw new Error("Meals in This Area Not Found");
    const data = await res.json();
    mealsList = data.results;
    recipesCount.innerHTML = `Showing ${mealsList.length} ${area} recipes`;
    displayMeals();
    if (mealsList.length == 0) {
      recipesGrid.innerHTML = emptyState();
    }
  } catch (e) {
    console.log(e);
    recipesCount.innerHTML = `Showing 0 ${area} recipes`;
    recipesGrid.innerHTML = emptyState();
  }
}

export async function searchMeals(searchValue) {
  recipesGrid.innerHTML = loadingSpinner();
  try {
    const res = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/search?q=${searchValue}&page=1&limit=25`,
    );
    if (!res.ok) throw new Error("Meals Not Found");
    const data = await res.json();
    mealsList = data.results;
    recipesCount.innerHTML = `Showing ${mealsList.length} recipes for ${searchValue}`;
    displayMeals();
    if (mealsList.length == 0) {
      recipesGrid.innerHTML = emptyState();
    }
  } catch (e) {
    console.log(e);
    recipesCount.innerHTML = `Showing 0 recipes for ${searchValue}`;
    recipesGrid.innerHTML = emptyState();
  }
}

export async function getAllMealsAreas() {
  try {
    const res = await fetch("https://nutriplan-api.vercel.app/api/meals/areas");
    if (!res.ok) throw new Error("Meal Areas Not Found");
    const data = await res.json();
    const areasList = data.results;
    if (areasList.length > 10) {
      areasList.length = 10;
    }
    showAllMealAreas(areasList);
  } catch (e) {
    console.log(e);
    areaBntsContainer.innerHTML = `<button
                        class="mealAreaBtn px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all"
                      >
                        All Recipes
                      </button>`;
  }
}

function showAllMealAreas(areasList) {
  const allRecipesBtn = `<button
                        class="mealAreaBtn px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all"
                      >
                        All Recipes
                      </button>`;

  if (areasList.length > 0) {
    let content = "";
    areasList.forEach((area) => {
      content += `<button
                 class="mealAreaBtn px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all"
                >
                  ${area.name}
                </button>`;
    });
    areaBntsContainer.innerHTML = allRecipesBtn + content;
  } else {
    areaBntsContainer.innerHTML = allRecipesBtn;
  }
}
