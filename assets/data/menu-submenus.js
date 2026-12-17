window.NP6 = window.NP6 || {};
NP6.data = NP6.data || {};
NP6.data.screens = NP6.data.screens || {};

NP6.data.screens.dinnerBox = {
    id: "dinnerBox",
    titleLeft: "Dinner",
    titleRight: "Box",
    centerRows: [
        [
            {
                type: "item",
                className: "btn-bundle",
                name: "Classics ShareBox",
                title: "$25 Classics ShareBox",
                img: "resources/POS_Images/NP6_$25_Classics_ShareBox.png",
                price: 25.00
            },
            {
                type: "item",
                className: "btn-bundle",
                name: "Legends ShareBox",
                title: "$30 Legends ShareBox",
                img: "resources/POS_Images/NP6_$30_Legends_Sharebox.png",
                price: 30.00
            },
            {
                type: "item",
                className: "btn-bundle",
                name: "Mega ShareBox",
                title: "$40 Mega ShareBox",
                img: "resources/POS_Images/NP6_$40_Mega_ShareBox.png",
                price: 40.00
            },
            {
                type: "item",
                className: "btn-bundle",
                name: "Family Dinner Box",
                title: "Family Dinner Box",
                img: "resources/POS_Images/REG_6769_FamilyDinner.png",
                price: 38.00
            },
            {
                type: "item",
                className: "btn-bundle",
                name: "Mates Hunger Buster",
                title: "$20 Mates Hunger Buster",
                img: "resources/POS_Images/NP6_$20_MatesHungerBuster.png",
                price: 20.00
            },
            {
                type: "item",
                className: "btn-bundle",
                name: "Brekkie ShareBox",
                title: "$24 Brekkie ShareBox",
                img: "resources/POS_Images/NP6_$24_BrekkieShareBox.png",
                price: 24.00
            },
            null,
            null,
            null
        ],
        [null, null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null, null]
    ]
};

NP6.data.screens.happyMeal = {
    id: "happyMeal",
    titleLeft: "Happy",
    titleRight: "Meal",
    centerRows: [
        [
            {
                type: "item",
                className: "btn-bundle",
                name: "Cheeseburger Happy Meal",
                label: "CHEESEBURGER\nHAPPY MEAL",
                price: 7.50,
                forceMeal: true,
                defaultSize: "Mini",
                defaultSide: "Mini Fries"
            },
            {
                type: "item",
                className: "btn-bundle",
                name: "Hamburger Happy Meal",
                label: "HAMBURGER\nHAPPY MEAL",
                price: 7.20,
                forceMeal: true,
                defaultSize: "Mini",
                defaultSide: "Mini Fries"
            },
            {
                type: "item",
                className: "btn-bundle",
                name: "3pc Nuggets Happy Meal",
                label: "3pc NUGGETS\nHAPPY MEAL",
                price: 7.50,
                forceMeal: true,
                defaultSize: "Mini",
                defaultSide: "Mini Fries"
            },
            {
                type: "item",
                className: "btn-bundle",
                name: "6pc Nuggets Happy Meal",
                label: "6pc NUGGETS\nHAPPY MEAL",
                price: 8.90,
                forceMeal: true,
                defaultSize: "Mini",
                defaultSide: "Mini Fries"
            },
            {
                type: "item",
                className: "btn-bundle",
                name: "Crispy Chicken Happy Meal",
                label: "CRISPY CHK\nHAPPY MEAL",
                price: 7.90,
                forceMeal: true,
                defaultSize: "Mini",
                defaultSide: "Mini Fries"
            },
            null,
            null,
            null,
            null
        ],
        [
            { type: "item", className: "btn-side", name: "Mini Fries", label: "MINI\nFRIES", price: 2.50, isSide: true },
            { type: "item", className: "btn-side", name: "Apple Slices", label: "APPLE\nSLICES", price: 2.20, isSide: true },
            { type: "item", className: "btn-side", name: "Cherry Tomatoes", label: "CHERRY\nTOMATOES", price: 2.20, isSide: true },
            { type: "item", className: "btn-drink", name: "Pop Top Apple", label: "APPLE\nPOP TOP", price: 3.20, isDrink: true },
            { type: "item", className: "btn-drink", name: "Water", label: "WATER", price: 3.50, isDrink: true },
            { type: "item", className: "btn-drink", name: "Trim Milk", label: "MILK", price: 3.20, isDrink: true },
            null,
            null,
            null
        ],
        [null, null, null, null, null, null, null, null, null]
    ]
};

NP6.data.screens.wrapsSalads = {
    id: "wrapsSalads",
    titleLeft: "Wraps &",
    titleRight: "Salads",
    centerRows: [
        [
            { type: "item", className: "btn-item", name: "Crispy Chicken Snack Wrap", label: "CRISPY\nSNACK WRAP", price: 5.50 },
            { type: "item", className: "btn-item", name: "Seared Chicken Snack Wrap", label: "SEARED\nSNACK WRAP", price: 5.50 },
            { type: "item", className: "btn-item", name: "Crispy Aioli McWrap", label: "CRISPY\nAIOLI WRAP", price: 9.50, mealPrice: 15.20 },
            { type: "item", className: "btn-item", name: "Seared Aioli McWrap", label: "SEARED\nAIOLI WRAP", price: 9.50, mealPrice: 15.20 },
            { type: "item", className: "btn-item", name: "Sweet Chilli McWrap", label: "SWEET CHILLI\nWRAP", price: 9.50, mealPrice: 15.20 },
            null,
            null,
            null,
            null
        ],
        [
            { type: "item", className: "btn-item", name: "Crispy Garden Salad", label: "CRISPY\nGARDEN SALAD", price: 9.80 },
            { type: "item", className: "btn-item", name: "Seared Garden Salad", label: "SEARED\nGARDEN SALAD", price: 9.80 },
            { type: "item", className: "btn-side", name: "Side Garden Salad", label: "SIDE\nSALAD", price: 4.50, isSide: true },
            null,
            null,
            null,
            null,
            null,
            null
        ],
        [null, null, null, null, null, null, null, null, null]
    ]
};

NP6.data.screens.hungerBuster = {
    id: "hungerBuster",
    titleLeft: "Hunger",
    titleRight: "Buster",
    centerRows: [
        [
            { type: "item", className: "btn-bundle", name: "Big Mac Hunger Buster", label: "BIG MAC\nHUNGER BUSTER", price: 16.90, forceMeal: true, defaultSize: "Medium" },
            { type: "item", className: "btn-bundle", name: "Qtr Pounder Hunger Buster", label: "QTR POUNDER\nHUNGER BUSTER", price: 17.20, forceMeal: true, defaultSize: "Medium" },
            { type: "item", className: "btn-bundle", name: "McChicken Hunger Buster", label: "McCHICKEN\nHUNGER BUSTER", price: 16.90, forceMeal: true, defaultSize: "Medium" },
            { type: "item", className: "btn-bundle", name: "Cheeseburger Hunger Buster", label: "CHEESEBURGER\nHUNGER BUSTER", price: 13.50, forceMeal: true, defaultSize: "Medium" },
            null,
            null,
            null,
            null,
            null
        ],
        [null, null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null, null]
    ]
};

NP6.data.screens.gourmet = {
    id: "gourmet",
    titleLeft: "Gourmet",
    titleRight: "Menu",
    centerRows: [
        [
            {
                type: "item",
                className: "btn-item",
                name: "Angus Clubhouse",
                title: "Angus Clubhouse",
                img: "resources/POS_Images/Angus Clubhouse PNG.png",
                price: 12.90,
                mealPrice: 18.90
            },
            {
                type: "item",
                className: "btn-item",
                name: "Chicken Clubhouse",
                title: "Chicken Clubhouse",
                img: "resources/POS_Images/Chicken Clubhouse PNG.png",
                price: 12.90,
                mealPrice: 18.90
            },
            {
                type: "item",
                className: "btn-item",
                name: "The Almighty",
                title: "The Almighty Angus",
                img: "resources/POS_Images/Almightly PNG.png",
                price: 13.50,
                mealPrice: 19.50
            },
            {
                type: "item",
                className: "btn-item",
                name: "Beef Guacamole",
                title: "Beef Guacamole",
                img: "resources/POS_Images/Beef Guacamole.png",
                price: 12.50,
                mealPrice: 18.50
            },
            {
                type: "item",
                className: "btn-item",
                name: "Chicken Guacamole",
                title: "Chicken Guacamole",
                img: "resources/POS_Images/Chicken Guacamole.png",
                price: 12.50,
                mealPrice: 18.50
            },
            null,
            null,
            null,
            null
        ],
        [
            {
                type: "item",
                className: "btn-item",
                name: "Brie & Relish Crispy (NZ)",
                title: "Brie & Relish Crispy (NZ)",
                img: "resources/POS_Images/NP6_Brie&Relish_Burger_Crispy_NZ.png",
                price: 11.90,
                mealPrice: 17.90
            },
            {
                type: "item",
                className: "btn-item",
                name: "Brie & Relish Grilled (NZ)",
                title: "Brie & Relish Grilled (NZ)",
                img: "resources/POS_Images/NP6_Brie&Relish_Burger_Grilled_NZ.png",
                price: 11.90,
                mealPrice: 17.90
            },
            {
                type: "item",
                className: "btn-item",
                name: "Chicken Swiss Mustard Crispy (NZ)",
                title: "Chicken Swiss Mustard Crispy (NZ)",
                img: "resources/POS_Images/NP6_ChickenSwissMustard_Burger_Crispy_NZ.png",
                price: 11.90,
                mealPrice: 17.90
            },
            {
                type: "item",
                className: "btn-item",
                name: "Chicken Swiss Mustard Grilled (NZ)",
                title: "Chicken Swiss Mustard Grilled (NZ)",
                img: "resources/POS_Images/NP6_ChickenSwissMustard_Burger_Grilled_NZ.png",
                price: 11.90,
                mealPrice: 17.90
            },
            null,
            null,
            null,
            null,
            null
        ],
        [null, null, null, null, null, null, null, null, null]
    ]
};

NP6.data.screens.frozenDrinks = {
    id: "frozenDrinks",
    titleLeft: "Frozen",
    titleRight: "Drinks",
    centerRows: [
        [
            { type: "item", className: "btn-drink", name: "Frozen Coke", label: "FROZEN\nCOKE", price: 2.50, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Frozen Raspberry", label: "FROZEN\nRASPBERRY", price: 2.50, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Frozen Fanta Grape", label: "FROZEN\nGRAPE", price: 2.50, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Frozen Lime", label: "FROZEN\nLIME", price: 2.50, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Frozen Mango", label: "FROZEN\nMANGO", price: 2.50, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Frozen Pineapple", label: "FROZEN\nPINEAPPLE", price: 2.50, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Frozen Mix", label: "FROZEN\nMIX", price: 2.50, sizable: true, isDrink: true },
            null,
            null
        ],
        [null, null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null, null]
    ]
};

NP6.data.screens.mcfloats = {
    id: "mcfloats",
    titleLeft: "McFloat",
    titleRight: "Menu",
    centerRows: [
        [
            { type: "item", className: "btn-drink", name: "Coke McFloat", label: "COKE\nMcFLOAT", price: 4.50, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "L&P McFloat", label: "L&P\nMcFLOAT", price: 4.50, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Sprite McFloat", label: "SPRITE\nMcFLOAT", price: 4.50, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Fanta McFloat", label: "FANTA\nMcFLOAT", price: 4.50, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Frozen Coke McFloat", label: "FROZEN COKE\nMcFLOAT", price: 4.90, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Frozen Raspberry McFloat", label: "FROZEN RASP\nMcFLOAT", price: 4.90, sizable: true, isDrink: true },
            null,
            null,
            null
        ],
        [null, null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null, null]
    ]
};

NP6.data.screens.shakes = {
    id: "shakes",
    titleLeft: "Shake",
    titleRight: "Menu",
    centerRows: [
        [
            { type: "item", className: "btn-drink", name: "Chocolate Shake", label: "CHOC\nSHAKE", price: 5.50, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Strawberry Shake", label: "STRAWBERRY\nSHAKE", price: 5.50, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Vanilla Shake", label: "VANILLA\nSHAKE", price: 5.50, sizable: true, isDrink: true },
            {
                type: "item",
                className: "btn-drink",
                name: "Caramel Shake",
                title: "Caramel Shake",
                img: "resources/POS_Images/NP6_2007_DrinkShakeCaramel_M.png",
                price: 5.50,
                sizable: true,
                isDrink: true
            },
            {
                type: "item",
                className: "btn-drink",
                name: "Choc Orange Shake",
                title: "Choc Orange Shake",
                img: "resources/POS_Images/NP6_ChocOrange_Shake.png",
                price: 5.90,
                sizable: true,
                isDrink: true
            },
            null,
            null,
            null,
            null
        ],
        [null, null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null, null]
    ]
};

NP6.data.screens.trials = {
    id: "trials",
    titleLeft: "Promo &",
    titleRight: "Trials",
    centerRows: [
        [
            {
                type: "item",
                className: "btn-item",
                name: "El Maco Beef",
                title: "El Maco Beef",
                img: "resources/POS_Images/NP6_4564_ElMaco_Beef.png",
                price: 10.90,
                mealPrice: 16.90
            },
            {
                type: "item",
                className: "btn-item",
                name: "El Maco Chicken",
                title: "El Maco Chicken",
                img: "resources/POS_Images/NP6_4567E_lMaco_Chicken.png",
                price: 10.90,
                mealPrice: 16.90
            },
            {
                type: "item",
                className: "btn-item",
                name: "Deluxe Quarter Pounder",
                title: "Deluxe Quarter Pounder",
                img: "resources/POS_Images/NP6_4352_DeluxeQrtr.png",
                price: 10.50,
                mealPrice: 16.50
            },
            {
                type: "item",
                className: "btn-item",
                name: "Deluxe McChicken",
                title: "Deluxe McChicken",
                img: "resources/POS_Images/NP6_4586_DeluxeMcChicken.png",
                price: 10.20,
                mealPrice: 16.20
            },
            {
                type: "item",
                className: "btn-item",
                name: "Deluxe Filet-O-Fish",
                title: "Deluxe Filet-O-Fish",
                img: "resources/POS_Images/NP6_4583_DeluxeFiletOFish.png",
                price: 9.80,
                mealPrice: 15.80
            },
            {
                type: "item",
                className: "btn-item",
                name: "Cheeseburger Stack",
                title: "Cheeseburger Stack",
                img: "resources/POS_Images/NP6_CheeseburgerStack.png",
                price: 9.50,
                mealPrice: 15.50
            },
            null,
            null,
            null
        ],
        [null, null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null, null]
    ]
};

NP6.data.screens.mcdelivery = {
    id: "mcdelivery",
    titleLeft: "Delivery",
    titleRight: "Deals",
    centerRows: [
        [
            {
                type: "item",
                className: "btn-bundle",
                name: "Flurry + Apple Pie",
                title: "McFlurry + Apple Pie Deal",
                img: "resources/POS_Images/NP6_1803_FlurryApplePie.png",
                price: 7.90
            },
            {
                type: "item",
                className: "btn-bundle",
                name: "4 Desserts $6",
                title: "4 Desserts $6",
                img: "resources/POS_Images/NP6_4Desserts$6.png",
                price: 6.00
            },
            {
                type: "item",
                className: "btn-bundle",
                name: "2x Hash Brown",
                title: "2x Hash Brown",
                img: "resources/POS_Images/NP6_839_2for2DHashBrown.png",
                price: 4.50
            },
            {
                type: "item",
                className: "btn-bundle",
                name: "Classics ShareBox",
                title: "Classics ShareBox",
                img: "resources/POS_Images/NP6_$25_Classics_ShareBox.png",
                price: 25.00
            },
            null,
            null,
            null,
            null,
            null
        ],
        [null, null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null, null]
    ]
};

NP6.data.screens.sideChoice = {
    id: "sideChoice",
    titleLeft: "Side",
    titleRight: "Choice",
    centerRows: [
        [
            { type: "item", className: "btn-side", name: "Fries", label: "FRIES", price: 4.20, sizable: true, isSide: true },
            { type: "item", className: "btn-side", name: "Garden Salad", label: "GARDEN\nSALAD", price: 4.50, isSide: true },
            {
                type: "item",
                className: "btn-side",
                name: "Hash Brown",
                title: "Hash Brown",
                img: "resources/POS_Images/NP6_Breakfast_HashBrown.png",
                price: 3.20,
                isSide: true
            },
            { type: "item", className: "btn-side", name: "Apple Slices", label: "APPLE\nSLICES", price: 2.20, isSide: true },
            { type: "item", className: "btn-side", name: "3pc McNuggets", label: "3pc\nNUGGETS", price: 4.50, isSide: true },
            null,
            null,
            null,
            null
        ],
        [null, null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null, null]
    ]
};