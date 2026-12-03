// let orderBtn = document.getElementById('orderBtn');

// let mealsField = document.getElementById("mealsField");
// let cartSection = document.getElementById("cartSection");
// let cartField = document.getElementById("cartField");
// let openCartBtn = document.getElementById("openCartBtn");
// let closeCartBtn = document.getElementById("closeCartBtn");
// let sideCart = document.getElementById("sideCart");

// let totalAmount = document.getElementById('totalAmount');
// let sumField = document.getElementById('sum');
// let taxField = document.getElementById('tax');
// let deliveryCost = 5;

// let dialog = document.getElementById('dialog');




let categories = document.getElementById('categories');

function init() {
    for (let i = 0; i < mealsDatabase.length; i++) {
        categories.innerHTML += `
            <div class="category__header">
                <div class="category__header_icon">
                    <img src="./assets/icons/categories/${mealsDatabase[i].category}.png" alt="burger icon">
                </div>
                <h2 class="category__header_title">${mealsDatabase[i].category}</h2>
            </div>

            <div class="category__meals">
                ${loadCurrentMeals(mealsDatabase[i])}
            </div>
            
        `;
    }

    // closeCart();
    // if (localStorage.getItem('mealsDatabaseAtLS') === null) {
    //     firstLoad();
    // } else {
    //     loadAllMeals();
    //     showTotalMealAmount();
    //     showTotalCosts();
    //     renderCart();
    // }
}

function loadCurrentMeals(currentMeal) {
    let arrOfMeals = []
    for (let meal = 0; meal < currentMeal.meals.length; meal++) {
        arrOfMeals[meal] = `
            <div class="meal">
                <div class="meal__img">
                    <img src="${currentMeal.meals[meal].img}" alt="Picture of ${currentMeal.meals[meal].name}">
                </div>
                <div class="meal__info">
                    <h3 class="meal__info_title">${currentMeal.meals[meal].name}</h3>
                    <p class="meal__info_ingredients">${currentMeal.meals[meal].ingredients}</p>
                </div>
                <div class="meal__interaction">
                    <p class="meal__interaction_price">${currentMeal.meals[meal].price}</p>
                    <button class="meal__interaction_button">Add to basket</button>
                </div>
            </div>
        `;

    }
    return arrOfMeals.join("")
}





// function firstLoad() {
//     saveMealsAtLS();
//     loadAllMeals();
//     showTotalCosts();
// }

// function saveMealsAtLS() {
//     localStorage.setItem('mealsDatabaseAtLS', JSON.stringify(mealsDatabase))
// }

// function getMealFromLocalStorage() {
//     return JSON.parse(localStorage.mealsDatabaseAtLS)
// }