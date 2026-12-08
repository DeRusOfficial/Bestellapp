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

        for (let category = 0; category < receivedMealsDB.length; category++) {
            for (let meal = 0; meal < receivedMealsDB[category].meals.length; meal++) {
                if (receivedMealsDB[category].meals[meal].amount !== 0) {
                    basket.innerHTML += returnBasketMealPosition(receivedMealsDB, category, meal);
                    document.getElementById(`btnAddToBasket-${category}-${meal}`).innerHTML = `Added ${receivedMealsDB[category].meals[meal].amount}`;
                    document.getElementById(`btnAddToBasket-${category}-${meal}`).classList.add('changed-color')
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