window.NP6 = window.NP6 || {};
NP6.data = NP6.data || {};
NP6.data.screens = NP6.data.screens || {};

NP6.data.sharedChrome = {
    // Row 1 & Row 2: Manager, Testing Controls, and 0-9 Numpad
    topRows: [
        [
            null, null, null, null, null, null, null, null, null,
            {
                type: "imgAction",
                img: "resources/POS_Images/BLK_MGR.png",
                alt: "Manager",
                title: "Opens the manager menu. Disabled in this software",
                flash: true
            },
            null,
            null,
            { type: "action", className: "btn-option", label: "TEST_Wipe Order", action: "wipeOrder" }
        ],
        [
            { type: "numpad", digit: "0", img: "resources/POS_Images/00.png" },
            { type: "numpad", digit: "1", img: "resources/POS_Images/01.png" },
            { type: "numpad", digit: "2", img: "resources/POS_Images/02.png" },
            { type: "numpad", digit: "3", img: "resources/POS_Images/03.png" },
            { type: "numpad", digit: "4", img: "resources/POS_Images/04.png" },
            { type: "numpad", digit: "5", img: "resources/POS_Images/05.png" },
            { type: "numpad", digit: "6", img: "resources/POS_Images/06.png" },
            { type: "numpad", digit: "7", img: "resources/POS_Images/07.png" },
            { type: "numpad", digit: "8", img: "resources/POS_Images/08.png" },
            { type: "numpad", digit: "9", img: "resources/POS_Images/09.png" },
            null,
            null,
            { type: "action", className: "btn-option", label: "TEST_Clear Num", action: "clearNum" }
        ]
    ],

    // Row 3 Cols 2-8: Top Category Tabs
    menuTabs: [
        { type: "screen", className: "btn-menu", label: "Breakfast Menu", screenId: "breakfast" },
        { type: "screen", className: "btn-menu", label: "Chicken Menu", screenId: "chicken" },
        { type: "screen", className: "btn-menu", label: "McCafé Menu", screenId: "mccafe" },
        { type: "screen", className: "btn-menu", label: "Drinks", screenId: "drinks" },
        { type: "screen", className: "btn-menu", label: "Desserts", screenId: "desserts" },
        { type: "screen", className: "btn-menu", label: "Condiments Menu", screenId: "condiments" },
        { type: "screen", className: "btn-menu", label: "Local Store Menu", screenId: "lsm" }
    ],

    // Right Modifier Rail (Col 9 on Rows 3-6)
    rightRail: {
        row3: [
            {
                type: "imgAction",
                img: "resources/POS_Images/Modifiers_VoidLine.png",
                alt: "Void Line",
                title: "Void the selected line (2nd+ void requires Manager Auth).",
                action: "voidLine"
            },
            null,
            null,
            { type: "action", className: "btn-option", label: "TEST_Restart App", action: "restartApp" }
        ],
        row4: [
            {
                type: "imgAction",
                img: "resources/POS_Images/Modifiers_PromoItem.png",
                alt: "Promo Item",
                title: "Promo Selected Item (Make Free). Note: This normally has a store-set limit that has been removed.",
                action: "promoSelectedLine"
            }
        ],
        row5: [
            {
                type: "imgAction",
                img: "resources/POS_Images/Modifiers_ClearChoice.png",
                alt: "Clear Choice",
                title: "Clear a subchoice (does not count as a void)",
                action: "clearChoice"
            }
        ],
        row6: [
            {
                type: "imgAction",
                img: "resources/POS_Images/Modifiers_SideChoice.png",
                alt: "Side Choice",
                title: "Open Side Choices Mini Menu",
                action: "comingInPhase",
                arg: "Side Choice Menu"
            },
            {
                type: "note",
                label: "<-- NOTE (Hover)",
                title: "In most editions, this now says 'REMOVE OFFER' for GMAL (MyMaccas) Loyalty Rewards."
            }
        ]
    },

    // Rows 7-9: Persistent Sizes, Drinks, Meal Controls & Totals
    bottomRows: [
        [
            { type: "size", size: "Value", label: "Value" },
            { type: "size", size: "Mini", label: "Mini" },
            { type: "size", size: "Small", label: "Small" },
            { type: "size", size: "Medium", label: "Medium" },
            { type: "size", size: "Large", label: "Large" },
            { type: "item", className: "btn-size", name: "$1 Item", label: "$1", price: 1.00 },
            { type: "item", className: "btn-size", name: "$2 Item", label: "$2", price: 2.00 },
            { type: "item", className: "btn-menu", name: "RMHC Charity", label: "RHMC\nCharity", price: 1.00 },
            { type: "action", className: "btn-option", label: "SHOW PRICES", action: "toggleShowPrices", id: "showPricesBtn" },
            { type: "action", className: "btn-option", label: "Special Functions Employee Options", action: "comingInPhase", arg: "Special Functions" }
        ],
        [
            { type: "item", className: "btn-drink", name: "Coke", label: "Coke", price: 3.90, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Raspberry", label: "Raspberry", price: 3.90, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Coke No Sugar", label: "Coke No Sugar", price: 3.90, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Fanta", label: "Fanta", price: 3.90, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Sprite", label: "Sprite", price: 3.90, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink-lsm", name: "$1 Hot Choc", label: "$1 HOT CHOC", price: 1.00, isDrink: true },
            { type: "screen", className: "btn-submenu", label: "Frozen Drinks", screenId: "frozenDrinks" },
            { type: "screen", className: "btn-submenu", label: "McFloats", screenId: "mcfloats" },
            { type: "action", className: "btn-option", label: "Make Meal", action: "makeMeal" },
            { type: "action", className: "btn-cash", label: "Eat In Total", action: "comingInPhase", arg: "Eat In Total" }
        ],
        [
            { type: "item", className: "btn-drink", name: "L&P", label: "L&P", price: 3.90, sizable: true, isDrink: true },
            null,
            null,
            { type: "item", className: "btn-drink", name: "Orange Juice", label: "OJ", price: 4.10, sizable: true, isDrink: true },
            { type: "item", className: "btn-drink", name: "Hot Choc", label: "Hot Choc", price: 4.50, sizable: true, isDrink: true },
            { type: "screen", className: "btn-submenu", label: "Shake Menu", screenId: "shakes" },
            { type: "screen", className: "btn-submenu", label: "Trials", screenId: "trials" },
            { type: "screen", className: "btn-submenu", label: "McDelivery Deals", screenId: "mcdelivery" },
            { type: "action", className: "btn-option", label: "Remove Meal", action: "removeMeal" },
            { type: "action", className: "btn-cash", label: "Take Out Total", action: "comingInPhase", arg: "Take Out Total" }
        ]
    ]
};