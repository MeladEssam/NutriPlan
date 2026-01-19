import {
  getAllCategories,
  getAllMeals,
  filterMealsByArea,
  searchMeals,
  getAllMealsAreas,
} from "./meals.js";
import {
  getMealById,
  showMealDetailsInModel,
  confirmAddMealToFoodLog,
} from "./mealDetails.js";
import {
  searchProductsByName,
  searchProductsByBarcode,
  getProductsByCategory,
  getProductsCategories,
  showProductDetailsInModel,
} from "./products.js";
export const categoriesGrid = document.getElementById("categories-grid");
export const mealDetailsSection = document.getElementById("meal-details");
const productsSection = document.getElementById("products-section");
const foodlogSection = document.getElementById("foodlog-section");
const searchFiltersSection = document.getElementById("search-filters-section");
const mealCategoriesSection = document.getElementById(
  "meal-categories-section",
);
const allRecipesSection = document.getElementById("all-recipes-section");
const mainSections = [
  mealDetailsSection,
  productsSection,
  foodlogSection,
  searchFiltersSection,
  mealCategoriesSection,
  allRecipesSection,
];
const navLinks = Array.from(document.querySelectorAll("nav ul li a"));
export const recipesCount = document.getElementById("recipes-count");
export const recipesGrid = document.getElementById("recipes-grid");
export let productCategoryContainer =
  document.getElementById("product-categories");
const sectionHeading = document.querySelector("#header h1");
const sectionDesc = document.querySelector("#header p");
export const productsCount = document.getElementById("products-count");
export const productsGrid = document.getElementById("products-grid");
const productSearchByNameInput = document.getElementById(
  "product-search-input",
);
const productSearchByBarCodeInput = document.getElementById("barcode-input");
const searchProductNameBtn = document.getElementById("search-product-btn");
const lookupBarcodeBtn = document.getElementById("lookup-barcode-btn");
export const areaBntsContainer = document.getElementById(
  "area-meals-btns-container",
);
export const productModal = document.getElementById("product-detail-modal");
export const mealDetailsModal = document.getElementById("log-meal-modal");
const searchInput = document.getElementById("search-input");
function initialState() {
  hideAllSections();
  getAllMealsAreas();
  getAllCategories();
  getAllMeals();
  getProductsCategories();
  mealCategoriesSection.classList.remove("hidden");
  searchFiltersSection.classList.remove("hidden");
  allRecipesSection.classList.remove("hidden");
}
//initial
initialState();
function hideAllSections() {
  mainSections.forEach((sec) => {
    sec.classList.add("hidden");
  });
}
function clearNavLinks() {
  navLinks.forEach((navlink) => {
    navlink.classList.remove("bg-emerald-50", "text-emerald-700");
    navlink.classList.add("text-gray-600", "hover:bg-gray-50");
  });
}
navLinks.forEach((navLink) => {
  navLink.addEventListener("click", (e) => {
    clearNavLinks();
    navLink.classList.add("bg-emerald-50", "text-emerald-700");
    navLink.classList.remove("text-gray-600", "hover:bg-gray-50");
    hideAllSections();
    mainSections.forEach((sec) => {
      if (sec.id == navLink.dataset.sectionId) {
        if (sec.id == "all-recipes-section") {
          mealCategoriesSection.classList.remove("hidden");
          searchFiltersSection.classList.remove("hidden");
        }
        sec.classList.remove("hidden");
      }
    });
    if (navLink.dataset.sectionId == "all-recipes-section") {
      sectionHeading.textContent = "Meals & Recipes";
      sectionDesc.textContent =
        "Discover delicious and nutritious recipes tailored for you";
      productsGrid.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-center">
                              <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                  <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
                              </div>
                              <p class="text-gray-500 text-lg">No products to display</p>
                              <p class="text-gray-400 text-sm mt-2">Search for a product or browse by category</p>
                            </div>`;
      productsCount.innerHTML = `Search for products to see results `;
      productSearchByNameInput.value = "";
      productSearchByBarCodeInput.value = "";
    } else if (navLink.dataset.sectionId == "products-section") {
      sectionHeading.textContent = "Product Scanner";
      sectionDesc.textContent = "Search packaged foods by name or barcode";
    } else {
      sectionHeading.textContent = "Food Log";
      sectionDesc.textContent = "Track your daily nutrition and food intake";
      productsGrid.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-center">
                              <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                  <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
                              </div>
                              <p class="text-gray-500 text-lg">No products to display</p>
                              <p class="text-gray-400 text-sm mt-2">Search for a product or browse by category</p>
                            </div>`;
      productsCount.innerHTML = `Search for products to see results `;
      productSearchByNameInput.value = "";
      productSearchByBarCodeInput.value = "";
    }
  });
});

areaBntsContainer.addEventListener("click", (e) => {
  const btn = e.target.closest(".mealAreaBtn");
  if (btn) {
    const searchBtnAreas = document.querySelectorAll(
      "#area-meals-btns-container .mealAreaBtn",
    );
    searchBtnAreas.forEach((btn) => {
      btn.classList.remove("bg-emerald-600", "text-white");
      btn.classList.add("bg-gray-100", "text-gray-700");
    });
    btn.classList.remove("bg-gray-100", "text-gray-700");
    btn.classList.add("bg-emerald-600", "text-white");

    const areaName = btn.textContent.trim();
    if (areaName == "All Recipes") {
      //call getallMeals
      getAllMeals();
    } else {
      filterMealsByArea(areaName);
    }
  }
});
searchInput.onkeyup = function () {
  searchMeals(searchInput.value);
};
document.addEventListener("click", (e) => {
  if (e.target.closest(".recipe-card")) {
    const mealId = e.target.closest(".recipe-card").dataset.mealId;
    // console.log(mealId);
    hideAllSections();
    mealDetailsSection.classList.remove("hidden");
    sectionHeading.textContent = "Recipe Details";
    sectionDesc.textContent =
      "View full recipe information and nutrition facts";
    getMealById(mealId);
  }
});
document.addEventListener("click", (e) => {
  if (e.target.closest("#back-to-meals-btn")) {
    hideAllSections();
    mealCategoriesSection.classList.remove("hidden");
    searchFiltersSection.classList.remove("hidden");
    allRecipesSection.classList.remove("hidden");
    sectionHeading.textContent = "Meals & Recipes";
    sectionDesc.textContent =
      "Discover delicious and nutritious recipes tailored for you";
  }
});
searchProductNameBtn.addEventListener("click", () => {
  const searchValue = productSearchByNameInput.value;
  if (searchValue != "") {
    searchProductsByName(searchValue);
  }
});
lookupBarcodeBtn.addEventListener("click", () => {
  const searchValue = productSearchByBarCodeInput.value;
  if (searchValue != "") {
    searchProductsByBarcode(searchValue);
  }
});
productSearchByNameInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const searchValue = productSearchByNameInput.value;
    if (searchValue != "") {
      searchProductsByName(searchValue);
    }
  }
});
productSearchByBarCodeInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const searchValue = productSearchByBarCodeInput.value;
    if (searchValue != "") {
      searchProductsByBarcode(searchValue);
    }
  }
});
productCategoryContainer.addEventListener("click", (e) => {
  const btn = e.target.closest(".product-category-btn");

  if (btn) {
    const categoryName = btn.textContent.trim();
    getProductsByCategory(categoryName);
  }
});
productModal.addEventListener("click", (e) => {
  if (e.target.closest(".close-product-modal")) {
    productModal.classList.add("hidden");
  }
});
productsGrid.addEventListener("click", (e) => {
  if (e.target.closest(".product-card")) {
    productModal.classList.remove("hidden");
    const barcode = e.target.closest(".product-card").dataset.barcode;
    showProductDetailsInModel(barcode);
  }
});
document.addEventListener("click", (e) => {
  if (e.target.closest("#log-meal-btn")) {
    if (e.target.textContent.trim() == "Log This Meal") {
      console.log("Loggggg Meallllllllll");
      // Show Meal Modal
      mealDetailsModal.classList.remove("hidden");
      showMealDetailsInModel();
    }
  }
});
mealDetailsModal.addEventListener("click", (e) => {
  if (e.target.closest("#confirm-log-meal")) {
    const servingsValue = document.getElementById("meal-servings").value;
    confirmAddMealToFoodLog(servingsValue);
    mealDetailsModal.classList.add("hidden");
    Swal.fire({
      icon: "success",
      text: "Meal Logged!",
      showConfirmButton: false,
      timer: 2000,
    });
  }
});
mealDetailsModal.addEventListener("click", (e) => {
  if (e.target.closest("#cancel-log-meal")) {
    mealDetailsModal.classList.add("hidden");
  }
});
mealDetailsModal.addEventListener("click", (e) => {
  if (e.target.closest("#increase-servings")) {
    console.log("Increase");
    if (document.getElementById("meal-servings").value < 10) {
      document.getElementById("meal-servings").value =
        Number(document.getElementById("meal-servings").value) + 0.5;
    }
  }
});
mealDetailsModal.addEventListener("click", (e) => {
  if (e.target.closest("#decrease-servings")) {
    console.log("Decrease");
    if (document.getElementById("meal-servings").value > 0.5) {
      document.getElementById("meal-servings").value =
        Number(document.getElementById("meal-servings").value) - 0.5;
    }
  }
});
