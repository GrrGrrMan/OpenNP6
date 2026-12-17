window.NP6 = window.NP6 || {};
NP6.data = NP6.data || {};
NP6.data.screens = NP6.data.screens || {};

NP6.data.screens.chicken = {
    id: "chicken",
    titleLeft: "Chicken",
    titleRight: "Menu",
    centerRows: [
        [
            { type: "item", className: "btn-item", name: "McChicken", label: "McCHICKEN", price: 8.50, mealPrice: 14.50 },
            { type: "item", className: "btn-item", name: "McSpicy", label: "McSPICY", price: 9.20, mealPrice: 15.20 },
            { type: "item", className: "btn-item", name: "Crispy Chicken Deluxe", label: "CRISPY\nCHICKEN", price: 9.50, mealPrice: 15.50 },
            { type: "item", className: "btn-item", name: "Grilled Chicken Deluxe", label: "GRILLED\nCHICKEN", price: 9.50, mealPrice: 15.50 },
            { type: "item", className: "btn-item", name: "Filet-O-Fish", label: "FILET-O\nFISH", price: 7.90, mealPrice: 13.90 },
            { type: "item", className: "btn-item", name: "Double Filet-O-Fish", label: "DBL\nFILET", price: 10.20, mealPrice: 16.20 },
            null,
            { type: "screen", className: "btn-submenu", label: "Wraps & Salads", screenId: "wrapsSalads" },
            { type: "screen", className: "btn-submenu", label: "Happy Meal", screenId: "happyMeal" }
        ],
        [
            { type: "item", className: "btn-item", name: "3pc McNuggets", label: "3pc\nNUGGETS", price: 4.50 },
            { type: "item", className: "btn-item", name: "6pc McNuggets", label: "6pc\nNUGGETS", price: 7.80, mealPrice: 13.50 },
            { type: "item", className: "btn-item", name: "10pc McNuggets", label: "10pc\nNUGGETS", price: 10.90, mealPrice: 16.50 },
            { type: "item", className: "btn-item", name: "20pc McNuggets", label: "20pc\nNUGGETS", price: 17.90 },
            { type: "item", className: "btn-item", name: "10pc Chicken McBites", label: "10pc\nMcBITES", price: 5.50 },
            { type: "item", className: "btn-item", name: "3pc McWings", label: "3pc\nMcWINGS", price: 6.50 },
            { type: "item", className: "btn-item", name: "6pc McWings", label: "6pc\nMcWINGS", price: 11.20 },
            null,
            { type: "screen", className: "btn-submenu", label: "Gourmet\nMenu", screenId: "gourmet" }
        ],
        [
            { type: "item", className: "btn-side", name: "Fries", label: "FRIES", price: 4.20, sizable: true, isSide: true },
            { type: "item", className: "btn-side", name: "2pc Crispy Strips", label: "2pc\nSTRIPS", price: 5.20 },
            null,
            null,
            null,
            null,
            { type: "screen", className: "btn-submenu", label: "Dinner Box", screenId: "dinnerBox" },
            null,
            { type: "screen", className: "btn-menu", label: "Sauces", screenId: "condiments" }
        ]
    ]
};

NP6.data.screens.mccafe = {
    id: "mccafe",
    titleLeft: "McCafé",
    titleRight: "Menu",
    centerRows: [
        [
            { type: "item", className: "btn-drink", name: "Flat White", label: "FLAT\nWHITE", price: 5.20, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Latte", label: "LATTE", price: 5.20, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Cappuccino", label: "CAPPUCCINO", price: 5.20, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Long Black", label: "LONG\nBLACK", price: 4.90, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Mocha", label: "MOCHA", price: 5.60, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Chai Latte", label: "CHAI\nLATTE", price: 5.40, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Hot Chocolate", label: "McCAFE\nHOT CHOC", price: 5.20, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Babyccino", label: "BABYCCINO", price: 1.80, isDrink: true },
            null
        ],
        [
            { type: "item", className: "btn-drink", name: "Iced Latte", label: "ICED\nLATTE", price: 5.90, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Iced Coffee", label: "ICED\nCOFFEE", price: 6.40, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Iced Chocolate", label: "ICED\nCHOC", price: 6.40, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Mango Smoothie", label: "MANGO\nSMOOTHIE", price: 6.50, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Berry Smoothie", label: "BERRY\nSMOOTHIE", price: 6.50, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Coffee Frappe", label: "COFFEE\nFRAPPE", price: 6.20, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Choc Frappe", label: "CHOC\nFRAPPE", price: 6.20, sizable: true, isDrink: true },
            null,
            null
        ],
        [
            {
                type: "item",
                className: "btn-item",
                name: "Caramel Slice",
                title: "Caramel Slice",
                img: "resources/POS_Images/NP6_CaramelSlice.png",
                price: 4.90
            },
            {
                type: "item",
                className: "btn-item",
                name: "Cheese & Ham Toastie",
                title: "Cheese & Ham Toastie",
                img: "resources/POS_Images/NP6_CheeseHamToastie.png",
                price: 6.20
            },
            {
                type: "item",
                className: "btn-item",
                name: "Cheese Ham Tom Toastie",
                title: "Cheese, Ham & Tomato Toastie",
                img: "resources/POS_Images/NP6_CheeseHamTomToastie.png",
                price: 6.50
            },
            {
                type: "item",
                className: "btn-item",
                name: "Cheese Toastie",
                title: "Cheese Toastie",
                img: "resources/POS_Images/NP6_CheeseToastie.png",
                price: 5.50
            },
            { type: "item", className: "btn-item", name: "Banana Bread", label: "BANANA\nBREAD", price: 5.20 },
            { type: "item", className: "btn-item", name: "Choc Muffin", label: "CHOC\nMUFFIN", price: 5.20 },
            { type: "item", className: "btn-item", name: "Blueberry Muffin", label: "BLUEBERRY\nMUFFIN", price: 5.20 },
            null,
            null
        ]
    ]
};

NP6.data.screens.drinks = {
    id: "drinks",
    titleLeft: "Drinks",
    titleRight: "Menu",
    centerRows: [
        [
            { type: "item", className: "btn-drink", name: "Coke", label: "Coke", price: 3.90, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Coke No Sugar", label: "Coke No\nSugar", price: 3.90, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Sprite", label: "Sprite", price: 3.90, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Fanta", label: "Fanta", price: 3.90, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "L&P", label: "L&P", price: 3.90, sizable: true, isDrink: true },
            {
                type: "item",
                className: "btn-drink",
                name: "Raspberry",
                title: "Raspberry",
                img: "resources/POS_Images/NP6_918_Reg_Drink_Raspberry.png",
                price: 3.90,
                sizable: true,
                isDrink: true
            },
            { type: "item", className: "btn-drink", name: "Kiwi Blue Water", label: "WATER\n600ml", price: 3.80, isDrink: true },
            { type: "item", className: "btn-drink", name: "Pop Top Apple", label: "APPLE\nPOP TOP", price: 3.20, isDrink: true },
            null
        ],
        [
            { type: "item", className: "btn-drink", name: "Orange Juice", label: "ORANGE\nJUICE", price: 4.10, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Apple Juice", label: "APPLE\nJUICE", price: 4.10, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Powerade Blue", label: "POWERADE\nBLUE", price: 4.90, isDrink: true },
            { type: "item", className: "btn-drink", name: "Powerade Red", label: "POWERADE\nRED", price: 4.90, isDrink: true },
            { type: "item", className: "btn-drink", name: "Trim Milk", label: "MILK\nBOTTLE", price: 3.20, isDrink: true },
            { type: "item", className: "btn-drink", name: "Tea", label: "HOT TEA", price: 3.80, sizable: true, isDrink: true },
            null,
            { type: "screen", className: "btn-submenu", label: "Frozen Drinks", screenId: "frozenDrinks" },
            { type: "screen", className: "btn-submenu", label: "McFloats", screenId: "mcfloats" }
        ],
        [
            { type: "item", className: "btn-drink", name: "Choc Shake", label: "CHOC\nSHAKE", price: 5.50, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Strawberry Shake", label: "STRAW\nSHAKE", price: 5.50, sizable: true, isDrink: true },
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
            null,
            null,
            null,
            { type: "screen", className: "btn-submenu", label: "Shake Menu", screenId: "shakes" },
            { type: "screen", className: "btn-menu", label: "McCafé", screenId: "mccafe" }
        ]
    ]
};

NP6.data.screens.desserts = {
    id: "desserts",
    titleLeft: "Desserts",
    titleRight: "Menu",
    centerRows: [
        [
            {
                type: "item",
                className: "btn-item",
                name: "Soft Serve Cone",
                label: "SOFT SERVE\nCONE",
                price: 1.50
            },
            {
                type: "item",
                className: "btn-item",
                name: "Choc Top Cone",
                title: "Choc Dip Soft Serve Cone",
                img: "resources/POS_Images/NP6_ChocTop_Cone.png",
                price: 2.20
            },
            { type: "item", className: "btn-item", name: "Hot Fudge Sundae", label: "HOT FUDGE\nSUNDAE", price: 4.90, sizable: true },
            { type: "item", className: "btn-item", name: "Caramel Sundae", label: "CARAMEL\nSUNDAE", price: 4.90, sizable: true },
            { type: "item", className: "btn-item", name: "Strawberry Sundae", label: "STRAWBERRY\nSUNDAE", price: 4.90, sizable: true },
            { type: "item", className: "btn-item", name: "Plain Sundae", label: "PLAIN\nSUNDAE", price: 4.20, sizable: true },
            null,
            null,
            null
        ],
        [
            { type: "item", className: "btn-item", name: "Oreo McFlurry", label: "OREO\nMcFLURRY", price: 5.90 },
            { type: "item", className: "btn-item", name: "M&M McFlurry", label: "M&M\nMcFLURRY", price: 5.90 },
            { type: "item", className: "btn-item", name: "Maltesers McFlurry", label: "MALTESERS\nMcFLURRY", price: 5.90 },
            {
                type: "item",
                className: "btn-item",
                name: "Apple Pie",
                title: "Hot Apple Pie",
                img: "resources/POS_Images/NP6_ApplePie.png",
                price: 3.50
            },
            {
                type: "item",
                className: "btn-item",
                name: "Choc Pie",
                title: "Hot Chocolate Pie",
                img: "resources/POS_Images/NP6_ChocPie.png",
                price: 3.80
            },
            {
                type: "item",
                className: "btn-bundle",
                name: "Apple Pie + Soft Serve",
                title: "Apple Pie with Soft Serve",
                img: "resources/POS_Images/NP6_ApplePie_SoftServe.png",
                price: 4.90
            },
            null,
            null,
            null
        ],
        [
            {
                type: "item",
                className: "btn-bundle",
                name: "4 Desserts $6",
                title: "4 Desserts $6 Deal",
                img: "resources/POS_Images/NP6_4Desserts$6.png",
                price: 6.00
            },
            {
                type: "item",
                className: "btn-bundle",
                name: "Flurry + Apple Pie",
                title: "McFlurry + Apple Pie Deal",
                img: "resources/POS_Images/NP6_1803_FlurryApplePie.png",
                price: 7.90
            },
            null,
            null,
            null,
            null,
            null,
            { type: "screen", className: "btn-submenu", label: "Shake Menu", screenId: "shakes" },
            { type: "screen", className: "btn-submenu", label: "McFloats", screenId: "mcfloats" }
        ]
    ]
};

NP6.data.screens.condiments = {
    id: "condiments",
    titleLeft: "Condiments",
    titleRight: "Menu",
    centerRows: [
        [
            {
                type: "item",
                className: "btn-item",
                name: "BBQ Sauce",
                title: "BBQ Sauce Tub",
                img: "resources/POS_Images/NP6_Condiment_SceBBQ.png",
                price: 0.70
            },
            {
                type: "item",
                className: "btn-item",
                name: "Sweet Chilli Sauce",
                title: "Sweet Chilli Sauce",
                img: "resources/POS_Images/NP6_Condiment_SceSweetChilli.png",
                price: 0.70
            },
            {
                type: "item",
                className: "btn-item",
                name: "Aioli Sauce",
                title: "Aioli Sauce",
                img: "resources/POS_Images/NP6_Condiment_SceAioli.png",
                price: 0.70
            },
            {
                type: "item",
                className: "btn-item",
                name: "Ketchup Sachet",
                title: "Tomato Ketchup",
                img: "resources/POS_Images/NP6_Condiment_SceKetchup.png",
                price: 0.50
            },
            {
                type: "item",
                className: "btn-item",
                name: "Big Mac Sauce",
                title: "Big Mac Sauce Tub",
                img: "resources/POS_Images/NP6_Condiment_SceBigMac.png",
                price: 0.90
            },
            { type: "item", className: "btn-item", name: "Sweet & Sour Sauce", label: "SWEET &\nSOUR", price: 0.70 },
            { type: "item", className: "btn-item", name: "Tartare Sauce", label: "TARTARE\nSAUCE", price: 0.70 },
            null,
            null
        ],
        [
            {
                type: "item",
                className: "btn-option",
                name: "Extra Napkin",
                title: "Extra Napkin",
                img: "resources/POS_Images/NP6_Condiments_ExtraNapkin.png",
                price: 0.00
            },
            {
                type: "item",
                className: "btn-option",
                name: "Extra Spoon",
                title: "Extra Spoon",
                img: "resources/POS_Images/NP6_Condiments_ExtraSpoon.png",
                price: 0.00
            },
            {
                type: "item",
                className: "btn-option",
                name: "Extra Straw",
                title: "Extra Straw",
                img: "resources/POS_Images/NP6_Condiments_ExtraStraw.png",
                price: 0.00
            },
            {
                type: "item",
                className: "btn-option",
                name: "Cup Tray",
                title: "Drink Carrier / Cup Tray",
                img: "resources/POS_Images/NP6_Condiment_Cup_Tray.png",
                price: 0.00
            },
            {
                type: "item",
                className: "btn-option",
                name: "Chiller Bag",
                title: "Chiller Bag",
                img: "resources/POS_Images/NP6_8429_ChillerBag.png",
                price: 0.50
            },
            null,
            null,
            null,
            null
        ],
        [
            null, null, null, null, null, null, null, null, null
        ]
    ]
};

NP6.data.screens.lsm = {
    id: "lsm",
    titleLeft: "Local",
    titleRight: "Store",
    centerRows: [
        [
            { type: "item", className: "btn-item", name: "KiwiBurger", label: "KIWI\nBURGER", price: 9.20, mealPrice: 15.20 },
            { type: "item", className: "btn-item", name: "Georgie Pie (Steak Mince & Cheese)", label: "GEORGIE\nPIE", price: 5.50 },
            {
                type: "item",
                className: "btn-bundle",
                name: "Georgie Pie + Small Coffee",
                title: "Georgie Pie + Small McCafé Coffee",
                img: "resources/POS_Images/6884_GMA_GeorgiePie+SmallMcCafeCoffee.png",
                price: 7.50
            },
            {
                type: "item",
                className: "btn-bundle",
                name: "$5 Cheeseburger EVM",
                title: "$5 Cheeseburger Meal Deal",
                img: "resources/POS_Images/NP6_$5_Cheeseburger_EVM.png",
                price: 5.00,
                forceMeal: true,
                defaultSize: "Small"
            },
            {
                type: "item",
                className: "btn-bundle",
                name: "Big Mac Lunch Deal",
                label: "BIG MAC\nLUNCH DEAL",
                price: 11.90,
                forceMeal: true,
                defaultSize: "Small"
            },
            null,
            null,
            { type: "screen", className: "btn-submenu", label: "Gourmet\nMenu", screenId: "gourmet" },
            { type: "screen", className: "btn-submenu", label: "Trials", screenId: "trials" }
        ],
        [
            {
                type: "item",
                className: "btn-item",
                name: "Brie & Relish Crispy (NZ)",
                title: "Brie & Relish Crispy Chicken (NZ)",
                img: "resources/POS_Images/NP6_Brie&Relish_Burger_Crispy_NZ.png",
                price: 11.90,
                mealPrice: 17.90
            },
            {
                type: "item",
                className: "btn-item",
                name: "Chicken Swiss Mustard (NZ)",
                title: "Chicken Swiss Mustard (NZ)",
                img: "resources/POS_Images/NP6_ChickenSwissMustard_Burger_Crispy_NZ.png",
                price: 11.90,
                mealPrice: 17.90
            },
            null,
            null,
            null,
            null,
            null,
            null,
            null
        ],
        [
            null, null, null, null, null, null, null, null, null
        ]
    ]
};