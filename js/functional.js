function loadCategoriesContent() {
    let receivedMealsDB = getMealsDB();
    categories.innerHTML = '';
    for (let i = 0; i < receivedMealsDB.length; i++) {
        categories.innerHTML += returnCategoriesContent(receivedMealsDB, i);
    }

}

function loadTotalCosts() {
    let receivedMealsDB = getMealsDB();
    for (let k = 0; k < receivedMealsDB.length; k++) {
        for (let j = 0; j < receivedMealsDB[k].meals.length; j++) {
            totalCosts = totalCosts + (receivedMealsDB[k].meals[j].price * receivedMealsDB[k].meals[j].amount);
        }
    }
    totalCosts = totalCosts + deliveryFee;
    orderBtn.innerHTML = `Buy now (${totalCosts.toFixed(2)})`;
}

function loadBasketTotalCosts(i, meal) {

    let receivedMealsDB = getMealsDB();
    totalAmount = 0;
    for (let k = 0; k < receivedMealsDB.length; k++) {
        for (let j = 0; j < receivedMealsDB[k].meals.length; j++) {
            totalAmount = totalAmount + receivedMealsDB[k].meals[j].amount
        }
    }
    
    if (totalAmount === 0) {
        basket.innerHTML = returnEmptyBasket();
        costs.classList.add('not-visible');
        orderBtn.classList.add('not-visible');
    } else {
        totalCosts = totalCosts + receivedMealsDB[i].meals[meal].price;
        orderBtn.classList.remove('not-visible');
        orderBtn.innerHTML = '';
        orderBtn.innerHTML = `Buy now (${totalCosts.toFixed(2)})`;
    }
}

function addToBasket(i, meal) {
    // let receivedMealsDB = getMealsDB();
    // mealsDatabase[i].meals[meal].amount++
    // saveMealsDBAtLS();
    // renderBasketPosition();
    // loadBasketTotalCosts(i, meal);

    addAmount(i, meal);

    let receivedMealsDB = getMealsDB();
    
    // btnContent.innerHTML = `Added ${receivedMealsDB[i].meals[meal].amount}`;
    document.getElementById(`btnAddToBasket-${i}-${meal}`).classList.add('changed-color');
}

function addAmount(i, meal) {
    let receivedMealsDB = getMealsDB();
    mealsDatabase = receivedMealsDB;
    mealsDatabase[i].meals[meal].amount++;
    saveMealsDBAtLS();
    renderBasketPosition();
    loadBasketTotalCosts(i, meal);
    document.getElementById(`btnAddToBasket-${i}-${meal}`).innerHTML = `Added ${receivedMealsDB[i].meals[meal].amount}`;
}

function renderBasketPosition() {
    basket.innerHTML = '';

    let receivedMealsDB = getMealsDB();
    for (let k = 0; k < receivedMealsDB.length; k++) {
        for (let j = 0; j < receivedMealsDB[k].meals.length; j++) {
            if (receivedMealsDB[k].meals[j].amount !== 0) {
                basket.innerHTML += returnBasketMealPosition(receivedMealsDB, k, j);
            }
        }
    }
}