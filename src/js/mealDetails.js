import { mealDetailsSection, mealDetailsModal } from "./main.js";
import { addMealToFoodLog } from "./foodLog.js";
let currentMeal = {};
let currentNutritionObj = {};

export async function getMealById(mealId) {
  try {
    const res = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/${mealId}`,
    );
    if (!res.ok) throw new Error("Meal Details Not Found");
    const data = await res.json();
    // console.log(data.result);
    const meal = data.result;
    showMealDetails(meal);
  } catch (e) {
    console.log("error:", e);
    mealDetailsSection.innerHTML = ` <div class="flex flex-col items-center justify-center py-12 text-center">
                                      <p class="text-gray-500 text-lg">${e.message}</p>
                                      </div>`;
  }
}

function showMealDetails(meal) {
  mealDetailsSection.innerHTML = "";
  console.log("Meal Details", meal);

  let ingradientsContent = "";

  meal.ingredients.forEach((ingradientObj) => {
    ingradientsContent += `<div
                    class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors"
                  >
                    <input
                      type="checkbox"
                      class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
                    />
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">${ingradientObj.measure}</span>
                      ${ingradientObj.ingredient}
                    </span>
                  </div>`;
  });
  // console.log(ingradientsContent);

  let instructionsContent = "";
  meal.instructions.forEach((instruction, index) => {
    instructionsContent += `
                  <div
                    class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <div
                      class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0"
                    >
                      ${index + 1}
                    </div>
                    <p class="text-gray-700 leading-relaxed pt-2">
                      ${instruction}
                    </p>
                  </div>
    
    `;
  });

  let tagsContent = ``;

  if (meal.tags.length > 0) {
    for (let i = 0; i < meal.tags.length; i++) {
      tagsContent += `<span
                    class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full"
                    >${meal.tags[i]}</span
                  >`;
    }
  }

  // youtube video
  let embedUrl = "";
  if (meal.youtube) {
    const urlObj = new URL(meal.youtube);
    const videoId = urlObj.searchParams.get("v");
    embedUrl = `https://www.youtube.com/embed/${videoId}`;
  }

  const mealDetailsContent = `
  
   <div class="max-w-7xl mx-auto">
      <!-- Back Button -->
      <button
        id="back-to-meals-btn"
        class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors"
      >
        <i class="fa-solid fa-arrow-left"></i>
        <span>Back to Recipes</span>
      </button>

      <!-- Hero Section -->
      <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
        <div class="relative h-80 md:h-96">
          <img
            src="${meal.thumbnail}"
            alt="${meal.name}"
            class="w-full h-full object-cover"
          />
          <div
            class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
          ></div>
          <div class="absolute bottom-0 left-0 right-0 p-8">
            <div class="flex items-center gap-3 mb-3">
                <span
                class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full"
                >${meal.category}</span
              >
              <span
                class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full"
                >${meal.area}</span
              >
             ${tagsContent}
              
            </div>
            <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
              ${meal.name}
            </h1>
            <div class="flex items-center gap-6 text-white/90">
              <span class="flex items-center gap-2">
                <i class="fa-solid fa-clock"></i>
                <span>30 min</span>
              </span>
              <span class="flex items-center gap-2">
                <i class="fa-solid fa-utensils"></i>
                <span id="hero-servings">... servings</span>
              </span>
              <span class="flex items-center gap-2">
                <i class="fa-solid fa-fire"></i>
                <span id="hero-calories">Calculating...</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-wrap gap-3 mb-8">
        <button
          id="log-meal-btn"
          class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
          data-meal-id="${meal.id}"
        >
          <svg aria-hidden="true" class="w-4 h-4 text-neutral-tertiary animate-spin fill-brand me-2" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
           <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
           <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
         </svg>
         Calculating...
        </button>
      </div>

      <!-- Main Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Left Column - Ingredients & Instructions -->
        <div class="lg:col-span-2 space-y-8">
          <!-- Ingredients -->
          <div class="bg-white rounded-2xl shadow-lg p-6">
            <h2
              class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
            >
              <i class="fa-solid fa-list-check text-emerald-600"></i>
              Ingredients
              <span class="text-sm font-normal text-gray-500 ml-auto"
                >${meal.ingredients.length} items</span
              >
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
             ${ingradientsContent}
            </div>
          </div>

          <!-- Instructions -->
          <div class="bg-white rounded-2xl shadow-lg p-6">
            <h2
              class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
            >
              <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
              Instructions
            </h2>
            <div class="space-y-4">
                ${instructionsContent}
                
            </div>
          </div>

          <!-- Video Section -->
          ${
            embedUrl
              ? `
            <div class="bg-white rounded-2xl shadow-lg p-6">
            <h2
              class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
            >
              <i class="fa-solid fa-video text-red-500"></i>
              Video Tutorial
            </h2>
            <div
              class="relative aspect-video rounded-xl overflow-hidden bg-gray-100"
            >
              <iframe
                src="${embedUrl}"
                class="absolute inset-0 w-full h-full"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
              >
              </iframe>
            </div>
          </div>
          
          `
              : ``
          }
        
        </div>

        <!-- Right Column - Nutrition -->
        <div class="space-y-6">
          <!-- Nutrition Facts -->
          <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
            <h2
              class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
            >
              <i class="fa-solid fa-chart-pie text-emerald-600"></i>
              Nutrition Facts
            </h2>
            <div id="nutrition-facts-container">
              <div class="flex items-center justify-center py-12">
                <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
              </div>
              <p class="text-center text-gray text-lg">Calculating Nutrition</p>
              <p class="text-center text-gray-500 text-lg">Analyzing ingredients...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  
  `;
  mealDetailsSection.innerHTML = mealDetailsContent;
  analyzeRecipeNutrition(meal);
}

export async function analyzeRecipeNutrition(meal) {
  currentNutritionObj = {};
  currentMeal = {};

  currentMeal = meal;
  // static data
  const defaultNutrition = {
    servings: 4,
    calories: 375,
    totalCalories: 1500,
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
    sugar: 0,
    saturatedFat: 0,
    sodium: 0,
    cholesterol: 0,
  };

  try {
    const formattedIngredients = meal.ingredients.map(
      (item) => `${item.measure} ${item.ingredient}`,
    );

    const response = await fetch(
      "https://nutriplan-api.vercel.app/api/nutrition/analyze",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "GRnC97EwVWG1xGt0uih0J4ctrCpiMbp7F1oCWrQ8",
        },
        body: JSON.stringify({
          recipeName: meal.name,
          ingredients: formattedIngredients,
        }),
      },
    );

    if (!response.ok) {
      throw new Error(`Nutrition API Error (${response.status})`);
    }
    // console.error("API Error:", response.status, await response.text());
    // console.log("defaultNutrition object", defaultNutrition);

    const resData = await response.json();

    const dataObj = resData.data;
    console.log("Analyze", dataObj);
    const nurtroinObject = {
      servings: dataObj.servings,
      calories: dataObj.perServing.calories,
      totalCalories: dataObj.totals.calories,
      protein: dataObj.perServing.protein,
      carbs: dataObj.perServing.carbs,
      fat: dataObj.perServing.fat,
      fiber: dataObj.perServing.fiber,
      sugar: dataObj.perServing.sugar,
      saturatedFat: dataObj.perServing.saturatedFat,
      sodium: dataObj.perServing.sodium,
      cholesterol: dataObj.perServing.cholesterol,
    };

    // nurtroinObject from api response
    renderNuritionFacts(nurtroinObject);

    currentNutritionObj = nurtroinObject;
    console.log("Nutrition object", nurtroinObject);
  } catch (e) {
    console.error("Fetch/Error:", e);
    //  defaultNutrition;
    renderNuritionFacts(defaultNutrition);
    currentNutritionObj = nurtroinObject;
    console.log("defaultNutrition object", defaultNutrition);
  }
}

function renderNuritionFacts(nutritionObj) {
  const targets = {
    protein: 50,
    carbs: 275,
    fat: 78,
    fiber: 28,
    sugar: 50,
  };

  document.getElementById("log-meal-btn").innerHTML =
    ` <i class="fa-solid fa-clipboard-list"></i>
      <span>Log This Meal</span>`;
  const heroServings = document.getElementById("hero-servings");
  const heroCalories = document.getElementById("hero-calories");
  heroServings.textContent = `${nutritionObj.servings} servings`;
  heroCalories.textContent = `${nutritionObj.calories} cal/serving`;
  let content = `
                <p class="text-sm text-gray-500 mb-4">Per serving</p>

              <div
                class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
              >
                <p class="text-sm text-gray-600">Calories per serving</p>
                <p class="text-4xl font-bold text-emerald-600">${nutritionObj.calories}</p>
                <p class="text-xs text-gray-500 mt-1">Total: ${nutritionObj.totalCalories} cal</p>
              </div>

              <div class="space-y-4">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                    <span class="text-gray-700">Protein</span>
                  </div>
                  <span class="font-bold text-gray-900">${nutritionObj.protein}g</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                  <div
                    class="bg-emerald-500 h-2 rounded-full"
                    style="width: ${calculatePercentage(nutritionObj.protein, targets.protein)}%"
                  ></div>
                </div>

                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span class="text-gray-700">Carbs</span>
                  </div>
                  <span class="font-bold text-gray-900">${nutritionObj.carbs}g</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                  <div
                    class="bg-blue-500 h-2 rounded-full"
                    style="width: ${calculatePercentage(nutritionObj.carbs, targets.carbs)}%"
                  ></div>
                </div>

                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                    <span class="text-gray-700">Fat</span>
                  </div>
                  <span class="font-bold text-gray-900">${nutritionObj.fat}g</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                  <div
                    class="bg-purple-500 h-2 rounded-full"
                    style="width: ${calculatePercentage(nutritionObj.fat, targets.fat)}%"
                  ></div>
                </div>

                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                    <span class="text-gray-700">Fiber</span>
                  </div>
                  <span class="font-bold text-gray-900">${nutritionObj.fiber}g</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                  <div
                    class="bg-orange-500 h-2 rounded-full"
                    style="width: ${calculatePercentage(nutritionObj.fiber, targets.fiber)}%"
                  ></div>
                </div>

                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                    <span class="text-gray-700">Sugar</span>
                  </div>
                  <span class="font-bold text-gray-900">${nutritionObj.sugar}g</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                  <div
                    class="bg-pink-500 h-2 rounded-full"
                    style="width: ${calculatePercentage(nutritionObj.sugar, targets.sugar)}%"
                  ></div>
                </div>
              </div>

              <div class="mt-6 pt-6 border-t border-gray-100">
                <h3 class="text-sm font-semibold text-gray-900 mb-3">Other</h3>
                <div class="grid grid-cols-2 gap-3 text-sm">
                    <div class="flex justify-between">
                        <span class="text-gray-600">Cholesterol</span>
                        <span class="font-medium">${nutritionObj.cholesterol}mg</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">Sodium</span>
                        <span class="font-medium">${nutritionObj.sodium}mg</span>
                    </div>
                </div>
            </div>
              </div>
  
  `;
  document.getElementById("nutrition-facts-container").innerHTML = content;
}

function calculatePercentage(value, dailyTarget) {
  const percent = (parseFloat(value) / dailyTarget) * 100;
  return Math.min(percent, 100).toFixed(0);
}

export function showMealDetailsInModel() {
  mealDetailsModal.innerHTML = "";
  mealDetailsModal.innerHTML = `
  <div class="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
        <div class="flex items-center gap-4 mb-6">
          <img
            src="${currentMeal.thumbnail}"
            alt="${currentMeal.name}"
            class="w-16 h-16 rounded-xl object-cover"
          />
          <div>
            <h3 class="text-xl font-bold text-gray-900">Log This Meal</h3>
            <p class="text-gray-500 text-sm">${currentMeal.name}</p>
          </div>
        </div>

        <div class="mb-6">
          <label class="block text-sm font-semibold text-gray-700 mb-2"
            >Number of Servings</label
          >
          <div class="flex items-center gap-3">
            <button
              id="decrease-servings"
              class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
            >
              <i class="text-gray-600" data-fa-i2svg=""
                ><svg
                  class="svg-inline--fa fa-minus"
                  data-prefix="fas"
                  data-icon="minus"
                  role="img"
                  viewBox="0 0 448 512"
                  aria-hidden="true"
                  data-fa-i2svg=""
                >
                  <path
                    fill="currentColor"
                    d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"
                  ></path></svg
              ></i>
            </button>
            <input
              type="number"
              id="meal-servings"
              value="1"
              min="0.5"
              max="10"
              step="0.5"
              class="w-20 text-center text-xl font-bold border-2 border-gray-200 rounded-lg py-2"
            />
            <button
              id="increase-servings"
              class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
            >
              <i class="text-gray-600" data-fa-i2svg=""
                ><svg
                  class="svg-inline--fa fa-plus"
                  data-prefix="fas"
                  data-icon="plus"
                  role="img"
                  viewBox="0 0 448 512"
                  aria-hidden="true"
                  data-fa-i2svg=""
                >
                  <path
                    fill="currentColor"
                    d="M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z"
                  ></path></svg
              ></i>
            </button>
          </div>
        </div>

        <div class="bg-emerald-50 rounded-xl p-4 mb-6">
          <p class="text-sm text-gray-600 mb-2">
            Estimated nutrition per serving:
          </p>
          <div class="grid grid-cols-4 gap-2 text-center">
            <div>
              <p class="text-lg font-bold text-emerald-600" id="modal-calories">
                ${currentNutritionObj.calories}
              </p>
              <p class="text-xs text-gray-500">Calories</p>
            </div>
            <div>
              <p class="text-lg font-bold text-blue-600" id="modal-protein">
                ${currentNutritionObj.protein}g
              </p>
              <p class="text-xs text-gray-500">Protein</p>
            </div>
            <div>
              <p class="text-lg font-bold text-amber-600" id="modal-carbs">
                ${currentNutritionObj.carbs}g
              </p>
              <p class="text-xs text-gray-500">Carbs</p>
            </div>
            <div>
              <p class="text-lg font-bold text-purple-600" id="modal-fat">
                ${currentNutritionObj.fat}g
              </p>
              <p class="text-xs text-gray-500">Fat</p>
            </div>
          </div>
        </div>

        <div class="flex gap-3">
          <button
            id="cancel-log-meal"
            class="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
          >
            Cancel
          </button>
          <button
            id="confirm-log-meal"
            class="flex-1 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
          >
            <i class="mr-2" data-fa-i2svg=""
              ><svg
                class="svg-inline--fa fa-clipboard-list"
                data-prefix="fas"
                data-icon="clipboard-list"
                role="img"
                viewBox="0 0 384 512"
                aria-hidden="true"
                data-fa-i2svg=""
              >
                <path
                  fill="currentColor"
                  d="M311.4 32l8.6 0c35.3 0 64 28.7 64 64l0 352c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l8.6 0C83.6 12.9 104.3 0 128 0L256 0c23.7 0 44.4 12.9 55.4 32zM248 112c13.3 0 24-10.7 24-24s-10.7-24-24-24L136 64c-13.3 0-24 10.7-24 24s10.7 24 24 24l112 0zM128 256a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm32 0c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zm0 128c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zM96 416a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"
                ></path></svg
            ></i>
            Log Meal
          </button>
        </div>
</div>
  
  `;
}

export async function confirmAddMealToFoodLog(servingsValue) {
  console.log("Add Meal To Food Log");
  console.log("Servings : ", servingsValue);
  console.log("currentMeal", currentMeal);
  console.log("current Nurtrition", currentNutritionObj);

  let mealObjToFoodLog = {
    mealId: currentMeal.id,
    type: "meal",
    name: currentMeal.name,
    thumbnail: currentMeal.thumbnail,
    category: currentMeal.category,
    servings: servingsValue,
    nutrition: {
      calories: currentNutritionObj.calories,
      carbs: currentNutritionObj.carbs,
      fat: currentNutritionObj.fat,
      protein: currentNutritionObj.protein,
    },
    loggedAt: new Date().toISOString(),
  };

  console.log("Meal Object Food Log:", mealObjToFoodLog);
  // add meal to food log
  addMealToFoodLog(mealObjToFoodLog);
}
