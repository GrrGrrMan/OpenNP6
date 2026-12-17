window.NP6 = window.NP6 || {};
NP6.data = NP6.data || {};
NP6.data.screens = NP6.data.screens || {};

NP6.data.screens.breakfast = {
    id: "breakfast",
    titleLeft: "Brekkie",
    titleRight: "Menu",
    centerRows: [
        [
            {
                type: "item",
                className: "btn-item",
                name: "Bacon & Egg McMuffin",
                title: "Bacon & Egg McMuffin",
                img: "resources/POS_Images/NP6_Breakfast_MuffinBacon&Egg.png",
                price: 6.20,
                mealPrice: 10.50,
                defaultSide: "Hash Brown"
            },
            {
                type: "item",
                className: "btn-item",
                name: "Sausage & Egg McMuffin",
                title: "Sausage & Egg McMuffin",
                img: "resources/POS_Images/NP6_Breakfast_MuffinSausage&Egg.png",
                price: 6.50,
                mealPrice: 10.80,
                defaultSide: "Hash Brown"
            },
            {
                type: "item",
                className: "btn-item",
                name: "Sausage McMuffin",
                title: "Sausage McMuffin",
                img: "resources/POS_Images/NP6_Breakfast_MuffinSausage.png",
                price: 5.20,
                mealPrice: 9.50,
                defaultSide: "Hash Brown"
            },
            {
                type: "item",
                className: "btn-item",
                name: "Massive McMuffin",
                title: "Massive McMuffin",
                img: "resources/POS_Images/NP6_Breakfast_MuffinMassive.png",
                price: 7.90,
                mealPrice: 12.20,
                defaultSide: "Hash Brown"
            },
            {
                type: "item",
                className: "btn-item",
                name: "Big Brekkie Burger",
                title: "Big Brekkie Beef Burger (NZ)",
                img: "resources/POS_Images/NP6_Breakfast_KiwiBBrk.png",
                price: 8.90,
                mealPrice: 13.50,
                defaultSide: "Hash Brown"
            },
            {
                type: "item",
                className: "btn-item",
                name: "Kiwi McMuffin",
                title: "Kiwi McMuffin (NZ)",
                img: "resources/POS_Images/NP6_Breakfast_Muffin_KiwiBrk.png",
                price: 6.90,
                mealPrice: 11.20,
                defaultSide: "Hash Brown"
            },
            {
                type: "item",
                className: "btn-item",
                name: "Chicken McMuffin",
                title: "Chicken McMuffin",
                img: "resources/POS_Images/NP6_Breakfast_MuffinChicken.png",
                price: 6.40,
                mealPrice: 10.70,
                defaultSide: "Hash Brown"
            },
            {
                type: "item",
                className: "btn-item",
                name: "Chicken & Bacon McMuffin",
                title: "Chicken & Bacon McMuffin",
                img: "resources/POS_Images/NP6_Breakfast_McMuffinChicken&Bacon.png",
                price: 7.40,
                mealPrice: 11.70,
                defaultSide: "Hash Brown"
            },
            { type: "screen", className: "btn-submenu", label: "Happy Meal", screenId: "happyMeal" }
        ],
        [
            {
                type: "item",
                className: "btn-item",
                name: "Hotcakes",
                title: "Hotcakes",
                img: "resources/POS_Images/NP6_Breakfast_Hotcakes.png",
                price: 7.50,
                mealPrice: 11.90,
                defaultSide: "Hash Brown"
            },
            {
                type: "item",
                className: "btn-item",
                name: "Brekkie Roll",
                title: "Bacon & Egg Brekkie Roll",
                img: "resources/POS_Images/NP6_Breakfast_BrekkieRollBaconEgg.png",
                price: 7.80,
                mealPrice: 12.20,
                defaultSide: "Hash Brown"
            },
            {
                type: "item",
                className: "btn-item",
                name: "Rosti Brekkie Wrap",
                title: "Rosti Brekkie Wrap",
                img: "resources/POS_Images/NP6_Breakfast_RostiBrekkieWrap.png",
                price: 8.20,
                mealPrice: 12.50,
                defaultSide: "Hash Brown"
            },
            {
                type: "item",
                className: "btn-item",
                name: "Ham & Cheese Pocket",
                title: "Ham & Cheese Pocket",
                img: "resources/POS_Images/NP6_Breakfast_HamCheesePocket.png",
                price: 5.50
            },
            {
                type: "item",
                className: "btn-item",
                name: "English Muffin",
                title: "Toasted English Muffin",
                img: "resources/POS_Images/NP6_Breakfast_MuffinEnglish.png",
                price: 3.50
            },
            {
                type: "item",
                className: "btn-item",
                name: "Warm Oats",
                title: "Warm Oats",
                img: "resources/POS_Images/NP6_Breakfast_Oats.png",
                price: 4.90
            },
            {
                type: "item",
                className: "btn-item",
                name: "Yoghurt Tub",
                title: "Yoghurt Tub",
                img: "resources/POS_Images/NP6_Breakfast_YoghurtTub.png",
                price: 4.20
            },
            {
                type: "item",
                className: "btn-bundle",
                name: "Brekkie Hunger Buster",
                title: "Brekkie Hunger Buster",
                img: "resources/POS_Images/NP6_Breakfast_HungerBuster.png",
                price: 12.50,
                forceMeal: true,
                defaultSide: "2x Hash Brown"
            },
            {
                type: "item",
                className: "btn-bundle",
                name: "Massive Hunger Buster",
                title: "Massive Brekkie Hunger Buster",
                img: "resources/POS_Images/NP6_Breakfast_MassiveHungerBuster.png",
                price: 14.50,
                forceMeal: true,
                defaultSide: "2x Hash Brown"
            }
        ],
        [
            {
                type: "item",
                className: "btn-side",
                name: "Hash Brown",
                title: "Hash Brown",
                img: "resources/POS_Images/NP6_Breakfast_HashBrown.png",
                price: 3.20,
                isSide: true
            },
            {
                type: "item",
                className: "btn-bundle",
                name: "2x Hash Brown",
                title: "2 for $4 Hash Brown",
                img: "resources/POS_Images/NP6_839_2for2DHashBrown.png",
                price: 4.50
            },
            null,
            null,
            null,
            null,
            { type: "screen", className: "btn-submenu", label: "Dinner Box", screenId: "dinnerBox" },
            null,
            { type: "screen", className: "btn-submenu", label: "All Day\nBrekkie", screenId: "breakfast" }
        ]
    ]
};