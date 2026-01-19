let foodLog = {};
if (localStorage.getItem("nutriplan_daily_log")) {
  foodLog = JSON.parse(localStorage.getItem("nutriplan_daily_log"));
}
export function addMealToFoodLog(mealObj) {
  const todayDate = new Date().toISOString().split("T")[0];
  if (!foodLog[todayDate]) {
    foodLog[todayDate] = {
      totalCalories: 0,
      totalCarbs: 0,
      totalProtein: 0,
      totalFat: 0,
      meals: [],
    };
  }
  foodLog[todayDate].meals.push(mealObj);
  foodLog[todayDate].totalCalories += mealObj.nutrition.calories;
  foodLog[todayDate].totalProtein += mealObj.nutrition.protein;
  foodLog[todayDate].totalCarbs += mealObj.nutrition.carbs;
  foodLog[todayDate].totalFat += mealObj.nutrition.fat;
  localStorage.setItem("nutriplan_daily_log", JSON.stringify(foodLog));
}
