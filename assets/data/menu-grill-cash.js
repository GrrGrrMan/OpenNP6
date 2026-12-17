window.NP6 = window.NP6 || {};
NP6.data = NP6.data || {};
NP6.data.screens = NP6.data.screens || {};

NP6.data.screens.grill = {
    id: "grill",
    titleLeft: "Grill",
    titleRight: "Menu",
    centerRows: [
        [
            { type: "grillMode", mode: "NO", img: "resources/POS_Images/Grill_No.png", alt: "No", title: "Remove ingredient" },
            { type: "grillMode", mode: "EXTRA", img: "resources/POS_Images/Grill_AddExtra.png", alt: "Extra", title: "Add extra (charged if applicable)" },
            { type: "grillMode", mode: "LIGHT", img: "resources/POS_Images/Grill_Light.png", alt: "Light", title: "Light amount" },
            { type: "grillMode", mode: "ONLY", img: "resources/POS_Images/Grill_Only.png", alt: "Only", title: "Only this ingredient" },
            { type: "grillMode", mode: "ON SIDE", img: "resources/POS_Images/Grill_OnSide.png", alt: "On Side", title: "Serve on the side" },
            { type: "grillMode", mode: "SUB", img: "resources/POS_Images/Grill_Sub.png", alt: "Sub", title: "Substitute" },
            { type: "action", className: "btn-option", img: "resources/POS_Images/Grill_Plain.png", alt: "Plain", title: "Make plain", action: "applyGrillPlain", flash: true },
            { type: "action", className: "btn-option", img: "resources/POS_Images/Grill_ClearGrill.png", alt: "Clear Grill", title: "Clear all grills on selected line", action: "clearGrill", flash: true },
            { type: "action", className: "btn-cash", img: "resources/POS_Images/done.png", alt: "Done", title: "Return to menu", action: "doneGrill", flash: true }
        ],
        [
            { type: "grillItem", name: "Pickles", img: "resources/POS_Images/NP6_Condiment_Pickles.png" },
            { type: "grillItem", name: "Reh Onion", img: "resources/POS_Images/NP6_Condiment_OnionsRegular.png" },
            { type: "grillItem", name: "Sliv Onion", img: "resources/POS_Images/NP6_Condiment_OnionsSlivered.png" },
            { type: "grillItem", name: "Cheese", img: "resources/POS_Images/NP6_Condiment_CheeseRegular.png", extraPrice: 0.80 },
            { type: "grillItem", name: "Shred Lettuce", img: "resources/POS_Images/NP6_Condiment_LettuceShredded.png" },
            { type: "grillItem", name: "Leaf Lettuce", img: "resources/POS_Images/NP6_Condiment_LettuceLeafSingle.png" },
            { type: "grillItem", name: "Bacon", img: "resources/POS_Images/NP6_Condiment_BaconRasher.png", extraPrice: 1.50 },
            { type: "grillItem", name: "Round Egg", img: "resources/POS_Images/NP6_Condiment_EggRound.png", extraPrice: 1.50 },
            { type: "grillItem", name: "Reg Patty", img: "resources/POS_Images/NP6_Condiment_MeatRegular.png", extraPrice: 2.00 }
        ],
        [
            { type: "grillItem", name: "Big Mac Sauce", img: "resources/POS_Images/NP6_Condiment_SceBigMac.png", extraPrice: 0.60 },
            { type: "grillItem", name: "Ketchup", img: "resources/POS_Images/NP6_Condiment_SceKetchup.png" },
            { type: "grillItem", name: "Mustard", img: "resources/POS_Images/NP6_Condiment_SceMustard.png" },
            { type: "grillItem", name: "McChicken Sauce", img: "resources/POS_Images/NP6_Condiment_SceMcChicken.png", extraPrice: 0.60 },
            { type: "grillItem", name: "Tartare", img: "resources/POS_Images/NP6_Condiment_SceTartare.png", extraPrice: 0.60 },
            { type: "grillItem", name: "Aioli", img: "resources/POS_Images/NP6_Condiment_SceAioli.png", extraPrice: 0.60 },
            { type: "grillItem", name: "BBQ Sauce", img: "resources/POS_Images/NP6_Condiment_SceBBQ.png", extraPrice: 0.60 },
            { type: "grillItem", name: "Salt", img: "resources/POS_Images/NP6_Condiment_SeasoningSalt.png" },
            { type: "grillItem", name: "Ice", img: "resources/POS_Images/NP6_Condiment_Ice.png" }
        ]
    ],
    bottomOverride: [
        [
            { type: "grillItem", className: "btn-option", name: "Qtr Patty", label: "QTR\nPATTY", extraPrice: 3.00 },
            { type: "grillItem", className: "btn-option", name: "Fresh / Cook to Order", label: "COOK TO\nORDER" },
            { type: "grillItem", className: "btn-option", name: "Steamed Bun", label: "STEAMED\nBUN" },
            { type: "grillItem", className: "btn-option", name: "No Salt Fries", label: "NO SALT\nFRIES" },
            { type: "grillItem", className: "btn-option", name: "Well Done", label: "WELL\nDONE" },
            null,
            null,
            null,
            { type: "action", className: "btn-option", img: "resources/POS_Images/Grill_Cancel.png", alt: "Cancel", title: "Back without changes", action: "doneGrill", flash: true },
            { type: "action", className: "btn-cash", img: "resources/POS_Images/done.png", alt: "Done", title: "Finish grilling", action: "doneGrill", flash: true }
        ],
        [null, null, null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null, null, null]
    ]
};

NP6.data.screens.tender = {
    id: "tender",
    titleLeft: "Tender",
    titleRight: "Menu",
    centerRows: [
        [
            { type: "action", className: "btn-cash", img: "resources/POS_Images/ExactCash.png", alt: "Exact Cash", title: "Pay exact cash amount", action: "tenderExactCash", flash: true },
            { type: "action", className: "btn-cash", img: "resources/POS_Images/Exact-5$.png", alt: "$5", title: "Tender $5.00", action: "tenderAmount", arg: 5, flash: true },
            { type: "action", className: "btn-cash", img: "resources/POS_Images/Exact-10$.png", alt: "$10", title: "Tender $10.00", action: "tenderAmount", arg: 10, flash: true },
            { type: "action", className: "btn-cash", img: "resources/POS_Images/Exact-20$.png", alt: "$20", title: "Tender $20.00", action: "tenderAmount", arg: 20, flash: true },
            { type: "action", className: "btn-cash", img: "resources/POS_Images/Exact-50$.png", alt: "$50", title: "Tender $50.00", action: "tenderAmount", arg: 50, flash: true },
            null,
            { type: "action", className: "btn-menu", img: "resources/POS_Images/EFT_Tendered.png", alt: "EFTPOS", title: "Pay remaining via EFTPOS", action: "tenderEftpos", arg: "EFTPOS", flash: true },
            { type: "action", className: "btn-menu", img: "resources/POS_Images/credit_debit_gift_card.png", alt: "Card/Gift", title: "Pay remaining via Credit / Gift Card", action: "tenderEftpos", arg: "Card / Gift", flash: true },
            null
        ],
        [
            { type: "action", className: "btn-cash", img: "resources/POS_Images/cash.png", alt: "Cash (Numpad)", title: "Tender numpad cents (e.g. 2000 = $20.00) or Exact Cash if blank", action: "tenderNumpadCash", flash: true },
            { type: "action", className: "btn-cash", img: "resources/POS_Images/Exact-1$.png", alt: "$1", title: "Tender $1.00", action: "tenderAmount", arg: 1, flash: true },
            { type: "action", className: "btn-cash", img: "resources/POS_Images/Exact-2$.png", alt: "$2", title: "Tender $2.00", action: "tenderAmount", arg: 2, flash: true },
            { type: "action", className: "btn-cash", img: "resources/POS_Images/50cents.png", alt: "50c", title: "Tender $0.50", action: "tenderAmount", arg: 0.50, flash: true },
            { type: "action", className: "btn-cash", img: "resources/POS_Images/20cents.png", alt: "20c", title: "Tender $0.20", action: "tenderAmount", arg: 0.20, flash: true },
            { type: "action", className: "btn-cash", img: "resources/POS_Images/10cents.png", alt: "10c", title: "Tender $0.10", action: "tenderAmount", arg: 0.10, flash: true },
            null,
            { type: "action", className: "btn-option", label: "DELIVERY\nPRE-PAID", action: "tenderEftpos", arg: "Delivery Pre-Paid" },
            null
        ],
        [
            null, null, null, null, null, null, null, null, null
        ]
    ],
    bottomOverride: [
        [
            { type: "action", className: "btn-option", img: "resources/POS_Images/modify_order.png", alt: "Modify Order", title: "Go back to edit items", action: "modifyOrder", flash: true },
            null, null, null, null, null, null, null, null,
            { type: "action", className: "btn-cash", img: "resources/POS_Images/next_order.png", alt: "Next Order", title: "Clear & start next order", action: "wipeOrder", flash: true }
        ],
        [null, null, null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null, null, null]
    ]
};