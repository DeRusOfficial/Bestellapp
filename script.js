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
        let receivedMealsDB = getMealsDB();
        mealsDatabase = receivedMealsDB;
        loadCategoriesContent();
        loadTotalCosts();

        for (let k = 0; k < receivedMealsDB.length; k++) {
            for (let j = 0; j < receivedMealsDB[k].meals.length; j++) {
                if (receivedMealsDB[k].meals[j].amount !== 0) {
                    basket.innerHTML += returnBasketMealPosition(receivedMealsDB, k, j);
                }
            }
        }
    }
}

function loadCurrentMeals(receivedMealsDB, i) {
    let arrOfMeals = []
    for (let meal = 0; meal < receivedMealsDB.meals.length; meal++) {
        arrOfMeals[meal] = returnMealTemplate(receivedMealsDB, i, meal);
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