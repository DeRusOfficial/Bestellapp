const categories = document.getElementById('categories');
const basket = document.getElementById('basketPositions');
const costs = document.getElementById('costs');

let orderBtn = document.getElementById('orderBtn');

const deliveryFee = 4.99;
let totalAmount = 0;
let totalCosts = 0;

function init() {
    if (localStorage.getItem('mealsDatabaseAtLS') === null) {
        saveMealsDBAtLS();
    } else {
        mealsDatabase = JSON.parse(localStorage.getItem('mealsDatabaseAtLS'))
    }
    loadCategoriesContent();
    loadTotalCosts();
    // loadBasketPositions();
}

function loadCurrentMeals(currentMealCategory, i) {
    let arrOfMeals = []
    for (let meal = 0; meal < currentMealCategory.meals.length; meal++) {
        arrOfMeals[meal] = returnMealTemplate(currentMealCategory, i, meal);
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