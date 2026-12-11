function orderNow() {
    updateMealsDB();
    for (let category = 0; category < receivedMealsDB.length; category++) {
        for (let meal = 0; meal < receivedMealsDB[category].meals.length; meal++) {
            mealsDatabase[category].meals[meal].amount = 0;
            updateMealsBtns(category, meal);
        }
    }
    saveMealsDBAtLS();
    clearBasket();
    openDialog();
    init();
}

function addToBasket(category, meal) {
    addAmount(category, meal);
    orderBtn.classList.add('visible');
    iconActive.classList.add('active');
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
        updateMealsBtns(category, meal);
        openBasket();
        iconActive.classList.remove('active');
        init();
    } else {
        init();
    }
}

function renderBasketPosition() {
    basket.innerHTML = '';
    getMealsDB();
    for (let category = 0; category < receivedMealsDB.length; category++) {
        for (let meal = 0; meal < receivedMealsDB[category].meals.length; meal++) {
            if (receivedMealsDB[category].meals[meal].amount === 1) {
                basket.innerHTML += returnBasketMealPosition(receivedMealsDB, category, meal);
            } else if ((receivedMealsDB[category].meals[meal].amount > 1)) {
                basket.innerHTML += returnChangedBasketMealPosition(receivedMealsDB, category, meal);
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
                iconActive.classList.add('active');
            }
        }
    }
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
    if (checkTotalAmount() === 0) {
        document.getElementById(`btnAddToBasket-${category}-${meal}`).innerHTML = `Add to basket`;
        document.getElementById(`btnAddToBasket-${category}-${meal}`).classList.remove('changed-color');
    } else {
        document.getElementById(`btnAddToBasket-${category}-${meal}`).classList.add('changed-color');
        document.getElementById(`btnAddToBasket-${category}-${meal}`).innerHTML = `Added ${receivedMealsDB[category].meals[meal].amount}`;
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

function clearBasket() {
    basket.innerHTML = returnEmptyBasket();
    costs.innerHTML = '';
    orderBtn.classList.remove('visible');
    basketAmount.classList.remove('visible');
    iconActive.classList.remove('active');
    containerOfBasket.classList.add('not-visible');
}

function openBasket() {
    containerOfBasket.classList.toggle('visible-block');
    containerOfBasket.classList.toggle('not-visible');
    document.body.classList.toggle('no-scroll');
}

function closeBasket() {
    containerOfBasket.classList.remove('visible-block');
    containerOfBasket.classList.add('not-visible');
    document.body.classList.remove('no-scroll');
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}