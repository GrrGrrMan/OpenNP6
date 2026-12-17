window.NP6 = window.NP6 || {};
NP6.data = NP6.data || {};
NP6.data.screens = NP6.data.screens || {};

NP6.data.screens.lunch = {
    id: "lunch",
    titleLeft: "Lunch",
    titleRight: "Menu",
    // Rows 4-6, Columns 0-8
    centerRows: [
        [
            { type: "item", className: "btn-item", name: "Hamburger", label: "Hamburger", price: 3.00 },
            { type: "item", className: "btn-item", name: "Cheeseburger", label: "CHEESE BURGER", price: 4.50, mealPrice: 9.50 },
            { type: "item", className: "btn-item", name: "DOUBLE CHEESE", label: "DOUBLE CHEESE", price: 5.50, mealPrice: 10.90 },
            { type: "item", className: "btn-item", name: "TRIPLE CHEESE", label: "TRIPLE CHEESE", price: 7.20, mealPrice: 12.50 },
            null,
            { type: "item", className: "btn-bundle", name: "Cheese Snack Meal", label: "Cheese Snack Meal", price: 6.50 },
            null,
            { type: "screen", className: "btn-submenu", label: "Dinner Box", screenId: "dinnerBox" },
            { type: "screen", className: "btn-submenu", label: "Happy Meal", screenId: "happyMeal" }
        ],
        [
            {
                type: "item",
                className: "btn-item",
                name: "Big Mac",
                title: "Big Mac",
                img: "resources/POS_Images/NP6_Condiment_BunBigMac.png",
                price: 8.50,
                mealPrice: 14.50
            },
            { type: "item", className: "btn-item", name: "Double Big Mac", label: "DBL MAC", price: 11.20, mealPrice: 16.90 },
            { type: "item", className: "btn-item", name: "Quarter Pounder", label: "QTR POUNDER", price: 8.90, mealPrice: 14.90 },
            { type: "item", className: "btn-item", name: "Double Qtr Pounder", label: "DOUBLE QTR", price: 11.50, mealPrice: 17.20 },
            { type: "item", className: "btn-item", name: "The Boss", label: "THE BOSS", price: 11.90, mealPrice: 17.50 },
            { type: "item", className: "btn-item", name: "Deluxe Cheeseburger", label: "DELUXE CHEESE", price: 6.20, mealPrice: 11.50 },
            { type: "item", className: "btn-bundle", name: "Cheese DBL UP", label: "Cheese DBL UP", price: 8.90 },
            null,
            { type: "screen", className: "btn-submenu", label: "Wraps & Salads", screenId: "wrapsSalads" }
        ],
        [
            { type: "item", className: "btn-side", name: "Fries", label: "FRIES", price: 4.20, sizable: true },
            null,
            null,
            null,
            null,
            null,
            { type: "screen", className: "btn-submenu", label: "Hunger\nBuster", screenId: "hungerBuster" },
            null,
            { type: "screen", className: "btn-submenu", label: "Gourmet\nMenu", screenId: "gourmet" }
        ]
    ]
};