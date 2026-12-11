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



function init() {
    if (localStorage.getItem('mealsDatabaseAtLS') === null) {
        saveMealsDBAtLS();
    } else if (checkTotalAmount() === 0) {
        basket.innerHTML = returnEmptyBasket();
        costs.innerHTML = '';
        orderBtn.classList.remove('visible');
        basketAmount.classList.remove('visible');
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

function showAddedToBasket() {
    let receivedMealsDB = getMealsDB();
    checkTotalAmount();

    for (let category = 0; category < receivedMealsDB.length; category++) {
        for (let meal = 0; meal < receivedMealsDB[category].meals.length; meal++) {
            if (receivedMealsDB[category].meals[meal].amount !== 0) {
                document.getElementById(`btnAddToBasket-${category}-${meal}`).classList.add('changed-color');
                document.getElementById(`btnAddToBasket-${category}-${meal}`).innerHTML = `Added ${receivedMealsDB[category].meals[meal].amount}`;
            }
        }
    }
}

function checkTotalAmount() {
    let receivedMealsDB = getMealsDB();
    totalAmount = 0;
    for (let category = 0; category < receivedMealsDB.length; category++) {
        for (let meal = 0; meal < receivedMealsDB[category].meals.length; meal++) {
            totalAmount = totalAmount + receivedMealsDB[category].meals[meal].amount;
        }
    }

    return totalAmount;
}

function showOrderBtn(totalCosts) {
    orderBtn.classList.add('visible');
    orderBtn.innerHTML = `Buy now (${totalCosts.toFixed(2)}€)`
}