function returnCategoriesContent(receivedMealsDB, i) {
    return `
        <div class="category__header">
            <div class="category__header_icon">
                <img src="./assets/icons/categories/${receivedMealsDB[i].category}.png" alt="burger icon">
            </div>
            <h2 class="category__header_title">${receivedMealsDB[i].category}</h2>
        </div>

        <div class="category__meals">
            ${loadCurrentMeals(receivedMealsDB[i])}
        </div>
    `;
}

function returnMealTemplate(currentMeal, meal) {
    return `
        <div class="meal">
            <div class="meal__img">
                <img src="${currentMeal.meals[meal].img}" alt="Picture of ${currentMeal.meals[meal].name}">
            </div>
            <div class="meal__info">
                <h3 class="meal__info_name">${currentMeal.meals[meal].name}</h3>
                <p class="meal__info_ingredients">${currentMeal.meals[meal].ingredients}</p>
            </div>
            <div class="meal__interaction">
                <p class="meal__interaction_price">${currentMeal.meals[meal].price}€</p>
                <button class="meal__interaction_button">Add to basket</button>
            </div>
        </div>
    `;
}

function returnBasketTemplate() {
    return `
        <li class="position">
            <div class="position__header">
                <div class="position__header_amount">${amount}</div>
                <h3 class="position__header_name">${name}</h3>
            </div>
            <div class="position__info">
                <div class="position__info_amount">
                    <div class="position__info_amount-btn">
                        <img src="./assets/icons/order/bin.svg" alt="Arrow">
                    </div>
                    <div class="position__info_amount-num">${amount}</div>
                    <div class="position__info_amount-btn">
                        <img src="./assets/icons/order/plus.svg" alt="Arrow">
                    </div>
                </div>
                <p class="position__info_price">${ptice}</p>
            </div>
        </li>
    `;
}