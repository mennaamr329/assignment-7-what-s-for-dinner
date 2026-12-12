var recipes = [
    {
        title: "Lasagna Bolognese",
        desc: "Layered Italian pasta with rich meat sauce and béchamel",
        image: "images/food/Lasagna Bolognese.jpg",
        intermediate: "Intermediate",
        italian: "Italian",
        prepTime: "30 min",
        cookTime: "90 min",
        serving: "4 people",

        ingredients: ["12 lasagna sheets","500g ground beef","400g canned tomatoes",
    "1 onion,diced","2 carrots,diced","500ml béchamel sauce","200g mozzarella", "grated",
    "100g parmesan cheese","Fresh basil"],

        instruction: ["Cook ground beef with onion and carrots until browned.Add tomatoes and simmer for 30 minutes.",
       "Cook lasagna sheets according to package directions.Drain and set aside.",
       "Preheat oven to 180°C (350°F).", 
       "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce.Repeat 3-4 times.",
      " Top final layer with béchamel, mozzarella, and parmesan cheese.",
       "Bake for 45 minutes until golden and bubbly.Let rest 10 minutes before serving."],

        nutrition: {
            Calories: "450 kcal", Protein: "42g", Carbohydrates: "58g", Fat: "28g"
        },
        chefstips: ["Make bolognese sauce a day ahead for better flavor",
        "Don't skip the resting time after baking",
       " Use fresh pasta sheets for best texture",
        "Freeze leftovers in individual portions" ]
    },

    {
        title: "Classic Beef Burger",
        desc: "Juicy homemade burger with all the fixings",
        image: "images/food/Classic Beef Burger.jpg",
        intermediate: "Easy",
        italian: "American",
        prepTime: "15 min",
        cookTime: "20 min",
        serving: "4 people",

        ingredients: ["500g ground beef (80/20)","4 burger buns","4 slices cheddar cheese",
            "Lettuce leaves", "Tomato slices","Red onion", "sliced", "Pickles","Burger sauce or condiments"
            ],

        instruction: ["Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
       "Season patties generously with salt and pepper on both sides.",
       "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.", 
       "Add cheese slices in the last minute of cooking and cover to melt.",
       "Toast burger buns lightly on the grill or in a pan."],

        nutrition: {
            Calories: "650 kcal", Protein: "38g", Carbohydrates: "42g", Fat: "35g"
        },
        chefstips: ["Don't press down on burgers while cooking - keeps them juicy",
        "Make indent in center to prevent burger from puffing up",
      " Let patties rest for 2-3 minutes before serving",
        "Toast buns for better texture and flavor "]
    },

    {
        title: "Caesar Salad",
        desc: "Classic salad with crispy romaine and creamy dressing",
        image: "images/food/Caesar Salad.jfif",
        intermediate: "Easy",
        italian: "Mediterranean",
        prepTime: "15 min",
        cookTime: "0 min",
        serving: "2 people",

        ingredients: ["1 large romaine lettuce","1/2 cup Caesar dressing",
           " 1/2 cup parmesan cheese, shaved",
            "1 cup croutons", "2 anchovy fillets (optional)","Lemon wedges"," Black pepper"],

        instruction: ["Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.", 
           "Place lettuce in a large salad bowl.",
       "Add Caesar dressing and toss until evenly coated.",
       "Add croutons and half the parmesan cheese. Toss gently.", 
       "Top with remaining parmesan shavings and anchovies if using."],

        nutrition: {
            Calories: "320 kcal", Protein: "12g", Carbohydrates: "18g", Fat: "22g"
        },
        chefstips: ["Use cold, crisp lettuce for best texture",
        "Make homemade croutons for better flavor",
       "Add grilled chicken for a complete meal",
       " Don't dress salad until ready to serve "]
    },

    {
        title: "Mediterranean Quinoa Bowl",
        desc: "Healthy bowl with quinoa, vegetables, and tahini dressing",
        image: "images/food/Mediterranean Quinoa Bowl.jfif",
        intermediate: "Easy",
        italian: "Mediterranean",
        prepTime: "20 min",
        cookTime: "35 min",
        serving: "2 people",

        ingredients: ["1 cup quinoa,Cherry tomatoes, halved",
            "Cucumber, diced","Red onion", "Kalamata olives", 
            "Feta cheese", "Fresh parsley", "Tahini dressing"],

        instruction: ["Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.", 
          " While quinoa cooks, prepare all vegetables and set aside.",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
      "Fluff cooked quinoa with a fork and let cool slightly.", 
       "Arrange quinoa in bowls. Top with tomatoes", "cucumber, onion, and olives.",
       "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing."
       ],

        nutrition: {
            Calories: "480 kcal", Protein: "18g", Carbohydrates: "58g", Fat: "20g"
        },
        chefstips: ["Rinse quinoa well to remove bitter coating", 
            "Let quinoa cool before adding fresh ingredients",
       "Make extra tahini dressing - it keeps well in the fridge",
       "Add grilled chicken or chickpeas for extra protein"]
    },
    
    {
        title: "Teriyaki Chicken Bowl",
        desc: "Sweet and savory chicken over rice with vegetables",
        image: "images/food/Teriyaki Chicken Bowl.jfif",
        intermediate: "Easy",
        italian: "Asian",
        prepTime: "15 min",
        cookTime: "20 min",
        serving: "2 people",

        ingredients: ["400g chicken thighs, sliced",
            "1/2 cup teriyaki sauce","2 cups cooked rice", "1 broccoli head, florets", 
            "1 carrot, julienned", "Sesame seeds", "Green onions, sliced",
             "1 tablespoon sesame oil"],

        instruction: ["Heat sesame oil in a pan. Cook chicken until browned on all sides.", 
          " Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
          "Meanwhile, steam broccoli and carrots until tender-crisp.",
          "Divide rice between bowls.", 
          "Top with teriyaki chicken and steamed vegetables.",
           "Garnish with sesame seeds and green onions. Serve hot."],

        nutrition: {
            Calories: "540 kcal", Protein: "42g", Carbohydrates: "58g", Fat: "14g"
        },
        chefstips: ["Use chicken thighs for juicier meat", 
            "Make homemade teriyaki sauce for better flavor control",
       "Add edamame for extra protein",
       "Meal prep by cooking rice and chicken ahead"]
    },

    {
        title: "Vegetable Curry",
        desc: "Hearty vegetarian curry with coconut milk",
        image: "images/food/Vegetable Curry.jfif",
        intermediate: "Easy",
        italian: "Asian",
        prepTime: "20 min",
        cookTime: "30 min",
        serving: "4 people",

        ingredients: ["2 potatoes, cubed","1 cauliflower, florets",
            "2 carrots, sliced", "1 can chickpeas", 
            "400ml coconut milk", "3 tablespoons curry powder", 
            "1 onion, diced","3 cloves garlic, minced",
            "Fresh spinach"],

        instruction: ["Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.", 
          " Add potatoes and carrots, cook for 5 minutes.",
          "Pour in coconut milk and 1 cup water. Bring to simmer.",
          "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.", 
          "Stir in fresh spinach and cook until wilted.Top with teriyaki chicken and steamed vegetables.",
           "Serve hot over basmati rice or with naan bread."],

        nutrition: {
            Calories: "380 kcal", Protein: "14g", Carbohydrates: "48g", Fat: "16g"
        },
        chefstips: ["Add vegetables in order of cooking time needed", 
            "Adjust curry powder amount to taste",
       "Use full-fat coconut milk for creamier curry",
       "Add protein like tofu or paneer if desired"]
    },

    {
        title: "Thai Green Curry",
        desc: "Vibrant and aromatic curry with vegetables and coconut milk",
        image: "images/food/Thai Green Curry.jpg",
        intermediate: "Intermediate",
        italian: "Asian",
        prepTime: "15 min",
        cookTime: "25 min",
        serving: "4 people",

        ingredients: ["2 tablespoons green curry paste","400ml coconut milk",
            "300g chicken breast, sliced", "1 red bell pepper, sliced", 
            "100g green beans", "1 eggplant, cubed", 
            "2 tablespoons fish sauce","1 tablespoon palm sugar",
            "Fresh Thai basil leaves"],

        instruction: ["Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.", 
          " Add half the coconut milk and stir to combine with the curry paste.",
          "Add sliced chicken and cook until no longer pink, about 5 minutes.",
          "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.", 
          "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
           "Stir in fresh Thai basil leaves. Serve hot with jasmine rice."],

        nutrition: {
            Calories: "420 kcal", Protein: "26g", Carbohydrates: "22g", Fat: "26g"
        },
        chefstips: ["Adjust spice level by using more or less curry paste", 
            "Add vegetables in stages based on cooking time needed",
       "Fresh Thai basil is essential for authentic flavor",
       "Use full-fat coconut milk for richest, creamiest sauce"]
    },

    {
        title: "Honey Garlic Salmon",
        desc: "Pan-seared salmon with a sweet and savory glaze",
        image: "images/food/Honey Garlic Salmon.jfif",
        intermediate: "Easy",
        italian: "Seafood",
        prepTime: "10 min",
        cookTime: "15 min",
        serving: "2 people",

        ingredients: ["2 salmon fillets (6oz each)","3 tablespoons honey",
            "2 tablespoons soy sauce", "4 cloves garlic, minced", 
            "1 tablespoon olive oil", "1 teaspoon fresh ginger, grated", 
            "Sesame seeds for garnish","Green onions, sliced"],

        instruction: ["Pat salmon fillets dry with paper towels. Season with salt and pepper.", 
          " In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
          "Heat olive oil in a large skillet over medium-high heat.",
          "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.", 
          "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
           "Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice."],

        nutrition: {
            Calories: "380 kcal", Protein: "35g", Carbohydrates: "28g", Fat: "14g"
        },
        chefstips: ["Don't overcook salmon - it should be slightly pink in the center", 
            "Use wild-caught salmon for best flavor and nutrition",
       "Let the sauce caramelize slightly for deeper flavor",
       "Pair with steamed broccoli or asparagus for a complete meal"]
    },

    {
        title: "Pad Thai",
        desc: "Popular Thai stir-fried noodles with shrimp and peanuts",
        image: "images/food/Pad Thai.jfif",
        intermediate: "Intermediate",
        italian: "Asian",
        prepTime: "20 min",
        cookTime: "15 min",
        serving: "2 people",

        ingredients: ["200g rice noodles","200g shrimp, peeled",
            "2 eggs", "3 tablespoons tamarind paste", 
            "2 tablespoons fish sauce", "1 tablespoon palm sugar", 
            "Bean sprouts","Crushed peanuts","Lime wedges and cilantro"],

        instruction: ["Soak rice noodles in warm water for 30 minutes. Drain and set aside.", 
          " Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
          "Heat wok over high heat. Scramble eggs and set aside.",
          "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.", 
          "Add scrambled eggs and bean sprouts. Toss everything together.",
           "Serve topped with crushed peanuts, lime wedges, and cilantro."],

        nutrition: {
            Calories: "540 kcal", Protein: "32g", Carbohydrates: "62g", Fat: "16g"
        },
        chefstips: ["Don't oversoak noodles or they'll be mushy", 
            "Cook on high heat for authentic wok flavor",
       "Balance sweet, sour, and salty flavors",
       "Prepare all ingredients before starting to cook"]
    },

    {
        title: "Greek Moussaka",
        desc: "Traditional layered eggplant casserole with lamb",
        image: "images/food/Greek Moussaka.jfif",
        intermediate: "Intermediate",
        italian: "Asian",
        prepTime: "30 min",
        cookTime: "60 min",
        serving: "4 people",

        ingredients: ["3 large eggplants, sliced","500g ground lamb",
            "400g canned tomatoes", "1 onion, diced", 
            "3 cloves garlic, minced", "500ml béchamel sauce", 
            "100g parmesan cheese","Cinnamon and oregano","Olive oil"],

        instruction: ["Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.", 
          " Brush eggplant slices with olive oil, grill or bake until softened.",
          "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.",
          "Preheat oven to 180°C (350°F).", 
          "Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan.",
           "Bake for 45 minutes until golden. Let rest 15 minutes before serving."],

        nutrition: {
            Calories: "580 kcal", Protein: "36g", Carbohydrates: "32g", Fat: "32g"
        },
        chefstips: ["Salt eggplant to remove bitterness", 
            "Don't skip the resting time - it helps set the layers",
       "Use ground beef if lamb is unavailable",
       "Make ahead and reheat for easier serving"]
    },

    {
        title: "Shrimp Scampi",
        desc: "Garlicky shrimp in white wine butter sauce",
        image: "images/food/Shrimp Scampi.jfif",
        intermediate: "Easy",
        italian: "Seafood",
        prepTime: "10 min",
        cookTime: "15 min",
        serving: "2 people",

        ingredients: ["400g large shrimp, peeled","300g linguine pasta",
            "6 cloves garlic, minced", "1/2 cup white wine", 
            "4 tablespoons butter", "2 tablespoons olive oil", 
            "Fresh parsley, chopped","Cinnamon and oregano","Red pepper flakes"],

        instruction: ["Cook linguine according to package directions. Reserve 1 cup pasta water.", 
          " Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
          "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
          "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.", 
          "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
           "Garnish with parsley, lemon zest, and serve immediately."],

        nutrition: {
            Calories: "520 kcal", Protein: "36g", Carbohydrates: "54g", Fat: "18g"
        },
        chefstips: ["Don't overcook shrimp - they cook very quickly", 
            "Use good quality white wine for best flavor",
       "Toss pasta in sauce for maximum flavor absorption",
       "Add extra lemon for bright, fresh taste"]
    }

];
function anotherReceipt() {
    var randomIndex = Math.floor(Math.random() * recipes.length);
    var recipe = recipes[randomIndex];
    // recipe-title
    document.getElementById('recipe-title').innerText = recipe.title;
    // recipe-desc
    document.getElementById('recipe-desc').innerText = recipe.desc;
    // recipe-image
    document.getElementById('recipe-image').src = recipe.image;
    // intermediate
    document.getElementById('intermediate').innerText = recipe.intermediate;
    // italian
    document.getElementById('italian').innerText = recipe.italian;
    // prep-time
    document.getElementById('prep-time').innerText = recipe.prepTime;
    // cook-time
    document.getElementById('cook-time').innerText = recipe.cookTime;
    // serving
    document.getElementById('serving').innerText = recipe.serving;
    // ingredients-list
    var cartona = document.getElementById('ingredients-list');
    cartona.innerHTML = '';
    recipe.ingredients.forEach((item, index) => {
        cartona.innerHTML += `
         <li class="d-flex align-items-center mb-3 fs-6">
            <span class="number-badge me-2">${index + 1}</span> ${item}
            </li> `;
    });

    // instruction-list
    var cartona = document.getElementById('instruction-list');
    cartona.innerHTML = '';
    recipe.instruction.forEach((step, index) => {
        cartona.innerHTML += `
         <li class="d-flex align-items-center mb-3 fs-6">
            <span class="number-badge me-2">${index + 1}</span> ${step}
            </li> `;
    });

    // nutrition-list
    var cartona = document.getElementById('nutrition-list');
    cartona.innerHTML = `
       <div class="col-12 col-md-6 ">
                  <div class="calory rounded-3 d-flex align-items-center p-3 mb-3">
                    <span class="fa-stack fa-x p-2">
                      <i class="fa-solid fa-square fa-stack-2x"></i>
                      <i class="fa-solid fa-fire fa-stack-1x fa-inverse" style="color: rgb(245, 73, 0);"></i>
                    </span>
                    <span class="fs-6 ms-2">Calories</span>
                    <span class="fw-bold fs-6 ms-auto">${recipe.nutrition.Calories}</span>
                  </div>
                  </div>
                  


               <div class="col-12 col-md-6 ">
                  <div class="protein rounded-3 d-flex align-items-center p-3 mb-3">
                    <span class="fa-stack fa-x p-2">
                      <i class="fa-solid fa-square fa-stack-2x"></i>
                      <i class="fa-solid fa-dumbbell fa-stack-1x fa-inverse" style="color: rgb(21, 93, 252);"></i>
                    </span>
                    <span class=" fs-6 ms-2">Protein</span>
                    <span class="fw-bold fs-6 ms-auto">${recipe.nutrition.Protein}</span>

                  </div>
                  </div>

                  <div class="col-12 col-md-6 ">
                  <div class="carbohydrates rounded-3 d-flex align-items-center p-3 mb-3">
                    <span class="fa-stack fa-x p-2">
                      <i class="fa-solid fa-square fa-stack-2x"></i>
                      <i class="fa-solid fa-wheat-awn fa-stack-1x fa-inverse" style="color: rgb(208, 135, 0);"></i>
                    </span>
                    <span class=" fs-6 ms-2">Carbohydrates</span>
                    <span class="fw-bold fs-6 ms-auto">${recipe.nutrition.Carbohydrates}</span>
                  </div>
                  </div>

                  <div class="col-12 col-md-6 ">
                  <div class="fat rounded-3 d-flex align-items-center p-3 mb-3">
                    <span class="fa-stack fa-x p-2">
                      <i class="fa-solid fa-square fa-stack-2x"></i>
                      <i class="fa-solid fa-droplet fa-stack-1x fa-inverse" style="color: rgb(231, 0, 11);"></i>
                    </span>
                    <span class=" fs-6 ms-2">Fat</span>
                    <span class="fw-bold fs-6 ms-auto">${recipe.nutrition.Fat}</span>
                  </div>
                </div>  
                ` ;

    // chefstips
    var cartona = document.getElementById('chefstips');
    cartona.innerHTML = '';
    recipe.chefstips.forEach((tip) => {
        cartona.innerHTML += `
            <div class="alert alert-warning" role="alert">
              <span class="fa-stack fa-x p-2">
                 <i class="fa-solid fa-circle fa-stack-2x"></i>
                 <i class="fa-solid fa-check fa-stack-1x fa-inverse" style="color: rgb(255, 255, 255);"></i>
              </span>
                  ${tip}
            </div>
         `;
    });


}
document.addEventListener("DOMContentLoaded",anotherReceipt);