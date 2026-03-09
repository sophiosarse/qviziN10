const btn = document.getElementById("search-btn");
const results = document.getElementById("results");
const input = document.getElementById("search-input");

btn.addEventListener("click", (e) => {
    const ingredient = input.value;
    getRecipes(ingredient);
});

async function getRecipes(ingredient) {
    const response = await
        fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=/search.php?s=${ingredient}`);
    const data = await response.json();
    results.innerHTML = "";

    if (data.meals) {
        displayRecipes(meals);
    } else {
        results.innerHTML = "<p>Recipes not found.</p>";
    }
}

function displayRecipes(meals) {
    meals.forEach(meal => {
        const recipe = document.createElement("div");
        recipe.classList.add("recipe");
        recipe.innerHTML = `<img src = "${meal.strMealThumb}">
                             <h3>${meal.strMeal}</h3>
                             <p>${meal.strArea}</p>`;
        results.appendChild(recipe);
    });
}