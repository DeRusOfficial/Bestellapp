function orderNow() {
    getMealsDB();
    mealsDatabase = receivedMealsDB;
    for (let category = 0; category < receivedMealsDB.length; category++) {
        for (let meal = 0; meal < receivedMealsDB[category].meals.length; meal++) {
            mealsDatabase[category].meals[meal].amount = 0;
            restoreMealBtns(category, meal);
            totalCosts = 0 + deliveryFee;
        }
    }
    saveMealsDBAtLS();
    clearBasket();
    containerOfBasket.classList.add('not-visible');
    openDialog();
}

function loadCategoriesContent() {
    getMealsDB();
    categories.innerHTML = '';
    for (let category = 0; category < receivedMealsDB.length; category++) {
        categories.innerHTML += returnCategoriesContent(receivedMealsDB, category);
    }

}



function addToBasket(i, meal) {
    addAmount(i, meal);
    orderBtn.classList.add('visible');
}

function addAmount(category, meal) {
    updateMealsDB();
    mealsDatabase[category].meals[meal].amount++;
    changeAmount(category, meal);
    basketAmount.classList.add('visible');
}

function reduceAmount(category, meal) {
    updateMealsDB();
    mealsDatabase[category].meals[meal].amount--;
    changeAmount(category, meal)
}

function deletePosition(category, meal) {
    updateMealsDB();
    mealsDatabase[category].meals[meal].amount = 0;
    saveMealsDBAtLS();
    if (checkTotalAmount() === 0) {
        restoreMealBtns(category, meal);
        init();
    } else {
        init();
    }
}

function renderBasketPosition() {
    basket.innerHTML = '';
    getMealsDB();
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
    getMealsDB();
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

function showAddedToBasket() {
    getMealsDB();
    checkTotalAmount();
    for (let category = 0; category < receivedMealsDB.length; category++) {
        for (let meal = 0; meal < receivedMealsDB[category].meals.length; meal++) {
            if (receivedMealsDB[category].meals[meal].amount !== 0) {
                updateMealsBtns(category, meal);
            }
        }
    }
}

function checkTotalAmount() {
    getMealsDB();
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

function changeAmount(category, meal) {
    saveMealsDBAtLS();
    renderBasketPosition();
    calculateTotalCosts();
    costs.innerHTML = showCosts();
    orderBtn.innerHTML = `Buy now (${totalCosts.toFixed(2)}€)`;
    basketAmount.innerHTML = checkTotalAmount();
    updateMealsBtns(category, meal);
}

function updateMealsDB() {
    getMealsDB();
    mealsDatabase = receivedMealsDB;
}

function updateMealsBtns(category, meal) {
    document.getElementById(`btnAddToBasket-${category}-${meal}`).classList.add('changed-color');
    document.getElementById(`btnAddToBasket-${category}-${meal}`).innerHTML = `Added ${receivedMealsDB[category].meals[meal].amount}`;
}

function restoreMealBtns(category, meal) {
    document.getElementById(`btnAddToBasket-${category}-${meal}`).innerHTML = `Add to basket`;
    document.getElementById(`btnAddToBasket-${category}-${meal}`).classList.remove('changed-color');
}

function clearBasket() {
    basket.innerHTML = returnEmptyBasket();
    costs.innerHTML = '';
    orderBtn.classList.remove('visible');
    basketAmount.classList.remove('visible');
}



function openBasket() {
    containerOfBasket.classList.toggle('visible-block');
    containerOfBasket.classList.toggle('not-visible');
}

function closeBasket() {
    containerOfBasket.classList.remove('visible-block');
    containerOfBasket.classList.add('not-visible');
}