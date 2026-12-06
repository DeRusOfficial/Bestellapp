let categories = document.getElementById('categories');

function init() {
    if (localStorage.getItem('mealsDatabaseAtLS') === null) {
        saveMealsDBAtLS();
    }
    loadCategoriesContent();
}

function loadCurrentMeals(currentMeal) {
    let arrOfMeals = []
    for (let meal = 0; meal < currentMeal.meals.length; meal++) {
        arrOfMeals[meal] = returnMealTemplate(currentMeal, meal);
    }
    return arrOfMeals.join("");
}

function saveMealsDBAtLS() {
    localStorage.setItem('mealsDatabaseAtLS', JSON.stringify(mealsDatabase))
}

function getMealsDB() {
    let mealsDB = JSON.parse(localStorage.getItem('mealsDatabaseAtLS')) || mealsDatabase;
    return mealsDB
}