const meals = [
  {
    name: "Thai Green Curry",
    description: "Vibrant and aromatic curry with vegetables and coconut milk",

    photo: "https://images.unsplash.com/photo-1565557623262-b02c2511a641?w=900&auto=format&fit=crop&q=85",

    level: "Intermediate",
    cuisine: "Asian",
    rating: 4.7,
    reviews: 312,
    prep: 15,
    cook: 25,
    servings: 4,

    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast",
      "1 red bell pepper",
      "100g green beans",
      "1 eggplant",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Fresh Thai basil leaves"
    ],

    instructions: [
      "Heat coconut milk in a pan.",
      "Add curry paste and stir.",
      "Add chicken and vegetables.",
      "Simmer until the chicken is cooked.",
      "Add basil and serve."
    ],

    nutrition: [
      "Calories: 385 kcal",
      "Protein: 26g",
      "Carbohydrates: 18g",
      "Fat: 24g"
    ],

    tips: "Add basil at the end for a fresh aroma."
  },

  {
    name: "Basil Pasta",
    description: "Delicious pasta with basil pesto and Parmesan",

    photo: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=900&auto=format&fit=crop&q=85",

    level: "Easy",
    cuisine: "Italian",
    rating: 4.8,
    reviews: 186,
    prep: 10,
    cook: 15,
    servings: 2,

    ingredients: [
      "200g pasta",
      "4 tablespoons basil pesto",
      "30g Parmesan",
      "1 tablespoon olive oil",
      "Salt and pepper"
    ],

    instructions: [
      "Boil the pasta.",
      "Save some pasta water.",
      "Drain the pasta.",
      "Mix with pesto and olive oil.",
      "Add Parmesan and serve."
    ],

    nutrition: [
      "Calories: 510 kcal",
      "Protein: 16g",
      "Carbohydrates: 62g",
      "Fat: 22g"
    ],

    tips: "Save some pasta water to make the sauce creamy."
  },

  {
    name: "Garden Salad",
    description: "Fresh vegetables with lemon dressing",

    photo: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop&q=85",

    level: "Easy",
    cuisine: "Mediterranean",
    rating: 4.6,
    reviews: 124,
    prep: 15,
    cook: 0,
    servings: 2,

    ingredients: [
      "Lettuce",
      "Cucumber",
      "Tomatoes",
      "Bell pepper",
      "Lemon",
      "Olive oil"
    ],

    instructions: [
      "Wash the vegetables.",
      "Chop the vegetables.",
      "Mix lemon juice and olive oil.",
      "Toss everything together."
    ],

    nutrition: [
      "Calories: 145 kcal",
      "Protein: 3g",
      "Carbohydrates: 12g",
      "Fat: 10g"
    ],

    tips: "Add the dressing just before serving."
  }
];

let currentIndex = 0;
let history = [];

// Display an array as a list
function displayList(id, items) {
  const list = document.getElementById(id);

  list.replaceChildren();

  items.forEach(function (item) {
    const li = document.createElement("li");

    li.textContent = item;
    list.appendChild(li);
  });
}

// Display the selected recipe
function showMeal(index) {
  const meal = meals[index];

  currentIndex = index;

  document.getElementById("name").textContent = meal.name;
  document.getElementById("description").textContent = meal.description;

  document.getElementById("photo").src = meal.photo;
  document.getElementById("photo").alt = meal.name;

  document.getElementById("level").textContent = meal.level;
  document.getElementById("cuisine").textContent = meal.cuisine;

  document.getElementById("rating").textContent = meal.rating;

  document.getElementById("reviews").textContent =
    "(" + meal.reviews + " reviews)";

  document.getElementById("prep").textContent = meal.prep + " min";

  document.getElementById("cook").textContent = meal.cook + " min";

  document.getElementById("servings").textContent =
    meal.servings + " people";

  document.getElementById("tipsText").textContent = meal.tips;

  displayList("ingredientList", meal.ingredients);
  displayList("instructionList", meal.instructions);
  displayList("nutritionList", meal.nutrition);

  history.push(meal.name);

  const tab = document.querySelector(
    '[data-bs-target="#ingredients"]'
  );

  bootstrap.Tab.getOrCreateInstance(tab).show();
}

// Choose a random recipe
function chooseRandomMeal() {
  let randomIndex;

  do {
    randomIndex = Math.floor(Math.random() * meals.length);
  } while (randomIndex === currentIndex && meals.length > 1);

  showMeal(randomIndex);
}

document.getElementById("next")
  .addEventListener("click", chooseRandomMeal);

// Save recipe
function saveMeal() {
  const meal = meals[currentIndex];

  localStorage.setItem("savedMeal", meal.name);

  alert("Saved: " + meal.name);
}

document.getElementById("saveBtn")
  .addEventListener("click", saveMeal);

document.getElementById("bookmarkBtn")
  .addEventListener("click", function () {
    const saved = localStorage.getItem("savedMeal");

    alert(saved ? "Saved recipe: " + saved : "No saved recipes yet.");
  });

// Show history
document.getElementById("historyBtn")
  .addEventListener("click", function () {
    alert(history.join("\n"));
  });

// Settings
document.getElementById("settingsBtn")
  .addEventListener("click", function () {
    alert("What's For Dinner - Settings");
  });

// Share recipe
document.getElementById("shareBtn")
  .addEventListener("click", async function () {
    const meal = meals[currentIndex];

    const text = meal.name + "\n" + meal.description;

    try {
      if (navigator.share) {
        await navigator.share({
          title: meal.name,
          text: text
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        alert("Recipe copied!");
      } else {
        prompt("Copy recipe:", text);
      }
    } catch {
      // Sharing was cancelled or unavailable.
    }
  });

// Start the application
showMeal(0);