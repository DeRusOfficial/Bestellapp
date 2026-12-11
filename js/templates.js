function returnCategoriesContent(receivedMealsDB, category) {
    return `
        <div class="category__header">
            <div class="category__header_icon">
                <img src="./assets/icons/categories/${receivedMealsDB[category].category.toLowerCase()}.png" alt="burger icon">
            </div>
            <h2 class="category__header_title">${receivedMealsDB[category].category}</h2>
        </div>

        <div class="category__meals">
            ${loadCurrentMeals(receivedMealsDB[category], category)}
        </div>
    `;
}

function returnMealTemplate(receivedMealsDB, category, meal) {
    return `
        <div class="meal">
            <div class="meal__img">
                <img src="${receivedMealsDB.meals[meal].img}" alt="Picture of ${receivedMealsDB.meals[meal].name}">
            </div>
            <div class="meal__info">
                <h3 class="meal__info_name">${receivedMealsDB.meals[meal].name}</h3>
                <p class="meal__info_ingredients">${receivedMealsDB.meals[meal].ingredients}</p>
            </div>
            <div class="meal__interaction">
                <p class="meal__interaction_price">${receivedMealsDB.meals[meal].price.toFixed(2)}€</p>
                <button id="btnAddToBasket-${category}-${meal}" class="meal__interaction_button" onclick="addToBasket(${category}, ${meal})">Add to basket</button>
            </div>
        </div>
    `;
}

function returnEmptyBasket() {
    return `
        <div class="basket__content_empty">
            <p class="basket__content_empty-info">
                Nothing here yet.<br>
                Go ahead and choose something delicious!
            </p>
            <div class="basket__content_empty-icon">
                <img src="./assets/icons/basket.svg" alt="Icon of basket">
            </div>
        </div>
    `;
}

// function

function returnBasketMealPosition(receivedMealsDB, category, meal) {
    return `
        <li class="position">
            <div class="position__header">
                <h3 class="position__header_name">${receivedMealsDB[category].meals[meal].amount}x ${receivedMealsDB[category].meals[meal].name}</h3>
            </div>
            <div class="position__info">
                <div class="position__info_amount">
                    <div class="position__info_amount-btn" onclick="deletePosition(${category}, ${meal})">
                        <img src="./assets/icons/order/bin.svg" alt="Delete position">
                    </div>
                    <div class="position__info_amount-num">${receivedMealsDB[category].meals[meal].amount}</div>
                    <div class="position__info_amount-btn" onclick="addAmount(${category}, ${meal})">
                        <img src="./assets/icons/order/plus.svg" alt="Add amount">
                    </div>
                </div>
                <p class="position__info_price">${receivedMealsDB[category].meals[meal].price.toFixed(2)}</p>
            </div>
        </li>
    `;
}

function returnChangedBasketMealPosition(receivedMealsDB, category, meal) {
    return `
        <li class="position">
            <div class="position__header">
                <h3 class="position__header_name">${receivedMealsDB[category].meals[meal].amount}x ${receivedMealsDB[category].meals[meal].name}</h3>
                <div class="position__header_btn" onclick="deletePosition(${category}, ${meal})">
                    <img src="./assets/icons/order/bin.svg" alt="Delete position">
                </div>
            </div>
            <div class="position__info">
                <div class="position__info_amount">
                    <div class="position__info_amount-btn" onclick="reduceAmount(${category}, ${meal})">
                        <img src="./assets/icons/order/minus.svg" alt="Reduce amount">
                    </div>
                    <div class="position__info_amount-num">${receivedMealsDB[category].meals[meal].amount}</div>
                    <div class="position__info_amount-btn" onclick="addAmount(${category}, ${meal})">
                        <img src="./assets/icons/order/plus.svg" alt="Add amount">
                    </div>
                </div>
                <p class="position__info_price">${receivedMealsDB[category].meals[meal].price.toFixed(2)}</p>
            </div>
        </li>
    `;
}

function returnCosts(subTotalCosts, totalCosts) {
    return `
        <tr class="costs__subtotal">
            <th class="costs__subtotal_text">Subtotal</th>
            <td class="costs__subtotal_value">${subTotalCosts.toFixed(2)}€</td>
        </tr>
        <tr class="costs__delivery">
            <th class="costs__delivery_text">Delivery fee</th>
            <td class="costs__delivery_value">${deliveryFee}€</td>
        </tr>
        <tr class="costs__line">
            <td></td>
        </tr>
        <tr class="costs__total">
            <th class="costs__total_text">Total</th>
            <td class="costs__total_value">${totalCosts.toFixed(2)}€</td>
        </tr>
    `;
}