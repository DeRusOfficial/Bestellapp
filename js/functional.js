function orderNow() {
    let receivedMealsDB = getMealsDB();
    mealsDatabase = receivedMealsDB;
    
    for (let category = 0; category < receivedMealsDB.length; category++) {
        for (let meal = 0; meal < receivedMealsDB[category].meals.length; meal++) {
            mealsDatabase[category].meals[meal].amount = 0;
            document.getElementById(`btnAddToBasket-${category}-${meal}`).innerHTML = `Add to basket`;
            document.getElementById(`btnAddToBasket-${category}-${meal}`).classList.remove('changed-color');
            totalCosts = 0 + deliveryFee;
        }
    }

    saveMealsDBAtLS();
    basket.innerHTML = returnEmptyBasket();
    orderBtn.classList.remove('visible');
    costs.innerHTML = '';
    containerOfBasket.classList.add('not-visible');
    basketAmount.classList.remove('visible');
    openDialog();
}

function openBasket() {
    containerOfBasket.classList.toggle('visible-block');
    containerOfBasket.classList.toggle('not-visible');
}

function closeBasket() {
    containerOfBasket.classList.remove('visible-block');
    containerOfBasket.classList.add('not-visible');
}

function loadCategoriesContent() {
    let receivedMealsDB = getMealsDB();
    categories.innerHTML = '';
    for (let i = 0; i < receivedMealsDB.length; i++) {
        categories.innerHTML += returnCategoriesContent(receivedMealsDB, i);
    }

}



function addToBasket(i, meal) {
    addAmount(i, meal);
    orderBtn.classList.add('visible');
}

function addAmount(i, meal) {
    let receivedMealsDB = getMealsDB();
    mealsDatabase = receivedMealsDB;
    mealsDatabase[i].meals[meal].amount++;
    saveMealsDBAtLS();
    renderBasketPosition();
    calculateTotalCosts();
    costs.innerHTML = showCosts();
    orderBtn.innerHTML = `Buy now (${totalCosts.toFixed(2)}€)`;
    document.getElementById(`btnAddToBasket-${i}-${meal}`).classList.add('changed-color');
    document.getElementById(`btnAddToBasket-${i}-${meal}`).innerHTML = `Added ${receivedMealsDB[i].meals[meal].amount}`;
    basketAmount.classList.add('visible');
    basketAmount.innerHTML = checkTotalAmount();
}

function reduceAmount(i, meal) {
    let receivedMealsDB = getMealsDB();
    mealsDatabase = receivedMealsDB;
    mealsDatabase[i].meals[meal].amount--;
    saveMealsDBAtLS();
    renderBasketPosition();
    calculateTotalCosts();
    costs.innerHTML = showCosts();
    orderBtn.innerHTML = `Buy now (${totalCosts.toFixed(2)}€)`;
    basketAmount.innerHTML = checkTotalAmount();
    document.getElementById(`btnAddToBasket-${i}-${meal}`).classList.add('changed-color');
    document.getElementById(`btnAddToBasket-${i}-${meal}`).innerHTML = `Added ${receivedMealsDB[i].meals[meal].amount}`;
}

function deletePosition(i, meal) {
    let receivedMealsDB = getMealsDB();
    mealsDatabase = receivedMealsDB;
    mealsDatabase[i].meals[meal].amount = 0;

    saveMealsDBAtLS();
    if (checkTotalAmount() === 0) {
        orderBtn.classList.remove('visible');
        basket.innerHTML = returnEmptyBasket();
        document.getElementById(`btnAddToBasket-${i}-${meal}`).innerHTML = `Add to basket`;
        document.getElementById(`btnAddToBasket-${i}-${meal}`).classList.remove('changed-color');
        // basketAmount.classList.remove('visible');
        init();
    } else {
        init();
    }
}

function renderBasketPosition() {
    basket.innerHTML = '';

    let receivedMealsDB = getMealsDB();
    for (let k = 0; k < receivedMealsDB.length; k++) {
        for (let j = 0; j < receivedMealsDB[k].meals.length; j++) {
            if (receivedMealsDB[k].meals[j].amount === 1) {
                basket.innerHTML += returnBasketMealPosition(receivedMealsDB, k, j);
            } else if ((receivedMealsDB[k].meals[j].amount > 1)) {
                basket.innerHTML += returnChangedBasketMealPosition(receivedMealsDB, k, j);
            }
        }
    }
}

function showCosts() {
    let subTotalCosts;
    subTotalCosts = totalCosts - deliveryFee
    return returnCosts(subTotalCosts, totalCosts);
}

function calculateTotalCosts() {
    let receivedMealsDB = getMealsDB();
    totalCosts = 0;
    for (let category = 0; category < receivedMealsDB.length; category++) {
        for (let meal = 0; meal < receivedMealsDB[category].meals.length; meal++) {
            if (receivedMealsDB[category].meals[meal].amount !== 0) {
                totalCosts = totalCosts + (receivedMealsDB[category].meals[meal].price * receivedMealsDB[category].meals[meal].amount)
            }
        }
    }

    totalCosts = totalCosts + deliveryFee; 

    return totalCosts
}