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

function addToBasket(btnContent, i, meal) {
    // let receivedMealsDB = getMealsDB();
    mealsDatabase[i].meals[meal].amount++
    saveMealsDBAtLS();

    // basket.innerHTML += returnBasketMealPosition(i, meal);
    renderBasketPosition();
    loadBasketTotalCosts(i, meal);

    let receivedMealsDB = getMealsDB();
    btnContent.innerHTML = `Added ${receivedMealsDB[i].meals[meal].amount}`;
    btnContent.classList.add('changed-color');
    // btnsForBasket[this].innerHTML = `Added ${receivedMealsDB[i].meals[meal].amount}`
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


// function openCart() {
//     cartSection.classList.add('show-flex');
//     cartSection.classList.remove('not-shown');
//     closeCartBtn.classList.remove('not-shown');
//     document.body.classList.add('no-scroll');
// }

// function closeCart() {
//     cartSection.classList.add('not-shown');
//     cartSection.classList.remove('show-flex');
//     closeCartBtn.classList.add('not-shown');
//     document.body.classList.remove('no-scroll');
// }

// function renderCart() {
//     let mealDataLS = getMealFromLocalStorage();
//     for (let i = 0; i < mealDataLS.length; i++) {
//         if (mealDataLS[i].amount !== 0) {
//             cartField.innerHTML += returnCartTemplate(mealDataLS, i);
//         }
//     }
// }

// function addToCart(i) {
//     let mealDataLS = getMealFromLocalStorage();
//     if (!cartField.innerHTML.includes(mealDataLS[i].name)) {
//         mealsDatabase = mealDataLS;
//         mealsDatabase[i].amount++;
//         saveMealsAtLS();
//         cartField.innerHTML += returnCartTemplate(mealsDatabase, i);
//         showTotalCosts();
//         showTotalMealAmount();
//     } else {
//         addAmount(i);
//     }
// }

// function subtractAmount(i) {
//     if (mealsDatabase[i].amount === 1) {
//         deletePosition(i);
//     } else {
//         let mealDataLS = getMealFromLocalStorage();
//         mealsDatabase = mealDataLS;
//         mealsDatabase[i].amount--;
//         saveMealsAtLS();
//         showTotalMealAmount();
//         loadAmountOfMeal(i);
//     }
//     showTotalCosts();
// }

// function addAmount(i) {
//     let mealDataLS = getMealFromLocalStorage();
//     mealsDatabase = mealDataLS;
//     mealsDatabase[i].amount++;
//     saveMealsAtLS();
//     showTotalMealAmount();
//     loadAmountOfMeal(i);
//     showTotalCosts();
// }

// function deletePosition(i) {
//     let mealDataLS = getMealFromLocalStorage();
//     mealsDatabase = mealDataLS;
//     mealsDatabase[i].amount = 0;
//     saveMealsAtLS();
//     showTotalMealAmount();
//     document.getElementById(`position-${mealsDatabase[i].name}`).remove();
//     showTotalCosts();
// }

// function loadAmountOfMeal(i) {
//     let mealDataLS = getMealFromLocalStorage();
//     let amountId = document.getElementById(`amountId-${i}`);
//     return amountId.innerHTML = mealDataLS[i].amount;
// }

// function showTotalMealAmount() {
//     let mealDataLS = getMealFromLocalStorage();
//     let totalMealAmount = 0;
//     for (let i = 0; i < mealDataLS.length; i++) {
//         if (mealDataLS[i].amount !== 0) {
//             totalMealAmount = totalMealAmount + mealDataLS[i].amount;
//         }
//     }
//     totalAmount.innerHTML = totalMealAmount;
// }


// function showTotalCosts() {
//     let mealDataLS = getMealFromLocalStorage();
//     let totalCosts = calculateTotalCosts(mealDataLS);
//     let taxes = calculateTaxes(totalCosts);
//     proofCostsForDelivery(totalCosts);
//     sumField.innerHTML = totalCosts.toFixed(2) + ' EURO';
// }

// function proofCostsForDelivery(totalCosts) {
//     if (totalCosts > 25) {
//         orderBtn.classList.remove('btn-blocked');
//         orderBtn.disabled = false;
//     } else {
//         orderBtn.classList.add('btn-blocked');
//         orderBtn.disabled = true;
//     }
// }

// function calculateTotalCosts(mealDataLS) {
//     let totalCosts = 0;
//     for (let i = 0; i < mealDataLS.length; i++) {
//         if (mealDataLS[i].amount !== 0) {
//             totalCosts = totalCosts + mealDataLS[i].amount * parseFloat(mealDataLS[i].price);
//         }
//     }
//     totalCosts = totalCosts + deliveryCost;
//     return totalCosts
// }