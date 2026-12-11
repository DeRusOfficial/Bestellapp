const categories = document.getElementById('categories');
const basket = document.getElementById('basketPositions');
const basketAmount = document.getElementById('basketAmount');

const containerOfBasket = document.getElementById('containerOfBasket');

const costs = document.getElementById('costs');
const dialog = document.getElementById('dialog');

let orderBtn = document.getElementById('orderBtn');

const deliveryFee = 4.99;
let totalAmount = 0;
let totalCosts = 0;

let receivedMealsDB;



function init() {
    if (localStorage.getItem('mealsDatabaseAtLS') === null) {
        saveMealsDBAtLS();
    } else if (checkTotalAmount() === 0) {
        clearBasket();
    } else {
        calculateTotalCosts();
        costs.innerHTML = showCosts();
        renderBasketPosition();
        showOrderBtn(totalCosts);
        basketAmount.classList.add('visible');
        basketAmount.innerHTML = checkTotalAmount();
    }
    loadCategoriesContent();
    showAddedToBasket();
}

function loadCurrentMeals(receivedMealsDB, category) {
    let arrOfMeals = []
    for (let meal = 0; meal < receivedMealsDB.meals.length; meal++) {
        arrOfMeals[meal] = returnMealTemplate(receivedMealsDB, category, meal);
    }
    return arrOfMeals.join("");
}

function saveMealsDBAtLS() {
    localStorage.setItem('mealsDatabaseAtLS', JSON.stringify(mealsDatabase))
}

function getMealsDB() {
    receivedMealsDB = JSON.parse(localStorage.getItem('mealsDatabaseAtLS')) || mealsDatabase;
    return receivedMealsDB
}