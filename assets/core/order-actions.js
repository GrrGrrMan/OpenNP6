window.NP6 = window.NP6 || {};

NP6.actions = {
    addNum: function (element) {
        const s = NP6.state;
        const digit = element.name || element.dataset.digit || "";
        s.nummodifier = (String(s.nummodifier) + digit).slice(0, 3);
        const numEl = document.getElementById("itemNum");
        if (numEl) numEl.textContent = s.nummodifier;
    },

    clearNum: function () {
        NP6.state.nummodifier = "";
        const numEl = document.getElementById("itemNum");
        if (numEl) numEl.textContent = "";
    },

    selectSize: function (sizeName) {
        const s = NP6.state;
        if (s.pendingSize === sizeName) {
            this.clearPendingSize();
            NP6.ui.showStatus("Size hold cleared");
        } else {
            s.pendingSize = sizeName;
            NP6.ui.updateSizeBadge();
            NP6.ui.refreshPriceLabels();
            NP6.ui.showStatus("Size held: " + sizeName + " :  tap next item or meal");
        }
    },

    clearPendingSize: function () {
        NP6.state.pendingSize = null;
        NP6.ui.updateSizeBadge();
        NP6.ui.refreshPriceLabels();
    },

    selectOrderLine: function (uid) {
        NP6.state.selectedLineId = uid;
        NP6.ui.renderOrder();
    },

    addItemToOrder: function (element) {
        const s = NP6.state;
        const itemName = element.dataset.name || element.name || element.textContent.trim();
        const basePrice = parseFloat(element.dataset.price || element.value || "0");
        const mealPrice = element.dataset.mealPrice ? parseFloat(element.dataset.mealPrice) : null;
        const isSizable = element.dataset.sizable === "true";
        const isDrink = element.dataset.drink === "true";
        const isSide = element.dataset.isSide === "true";
        const forceMeal = element.dataset.forceMeal === "true";
        const defaultSide = element.dataset.defaultSide || "Fries";
        const defaultSize = element.dataset.defaultSize || "Medium";

        let qty = 1;
        if (s.nummodifier !== "") {
            qty = parseInt(s.nummodifier, 10);
            if (isNaN(qty) || qty <= 0) {
                NP6.ui.npAlert("Quantity must be at least 1");
                this.clearNum();
                return;
            }
        }

        // Swap side on currently selected meal when inside Side Choice or Happy Meal menu
        const currentSelected = NP6.core.getSelectedLine();
        if ((s.activeScreen === "sideChoice" || s.activeScreen === "happyMeal") && isSide && currentSelected && currentSelected.isMeal) {
            currentSelected.side = itemName;
            this.clearPendingSize();
            this.clearNum();
            NP6.ui.renderOrder();
            NP6.ui.showStatus("Updated meal side to " + itemName);
            if (s.activeScreen === "sideChoice") {
                NP6.ui.switchScreen(s.previousScreen || "lunch");
            }
            return;
        }

        // Fill OPEN drink slot on currently selected meal if tapping a drink
        if (isDrink && currentSelected && currentSelected.isMeal && currentSelected.drink === null) {
            const chosenDrinkSize = s.pendingSize || currentSelected.size;
            currentSelected.drink = itemName;
            currentSelected.drinkSize = chosenDrinkSize;
            this.clearPendingSize();
            this.clearNum();
            NP6.ui.renderOrder();
            NP6.ui.showStatus("Added " + chosenDrinkSize + " " + itemName + " to " + currentSelected.name + " Meal");
            return;
        }

        if (s.orderLines.length === 0) {
            NP6.clock.startOrderClock();
        }

        // Ring up as a Meal if size is held on a meal-eligible item OR item is inherently a combo
        if ((s.pendingSize && mealPrice !== null) || forceMeal) {
            const mealSize = s.pendingSize || defaultSize;
            this.clearPendingSize();

            const mealLine = {
                uid: s.nextLineId++,
                name: itemName,
                basePrice: basePrice,
                mealBasePrice: mealPrice !== null ? mealPrice : basePrice,
                defaultSide: defaultSide,
                sizable: false,
                isMeal: true,
                size: mealSize,
                side: defaultSide,
                drink: null,
                drinkSize: mealSize,
                qty: qty,
                isPromo: false,
                grills: [],
                grillExtraCost: 0
            };

            s.orderLines.push(mealLine);
            s.selectedLineId = mealLine.uid;
            this.clearNum();
            NP6.ui.renderOrder();
            NP6.ui.showStatus("Select a drink for " + mealSize + " " + itemName + " Meal");
            return;
        }

        let appliedSize = null;
        if (isSizable) {
            appliedSize = s.pendingSize || "Medium";
            this.clearPendingSize();
        } else if (s.pendingSize) {
            this.clearPendingSize();
        }

        const newLine = {
            uid: s.nextLineId++,
            name: itemName,
            basePrice: isNaN(basePrice) ? 0 : basePrice,
            mealBasePrice: mealPrice,
            defaultSide: defaultSide,
            sizable: isSizable,
            isMeal: false,
            size: appliedSize,
            side: null,
            drink: null,
            drinkSize: null,
            qty: qty,
            isPromo: false,
            grills: [],
            grillExtraCost: 0
        };

        s.orderLines.push(newLine);
        s.selectedLineId = newLine.uid;
        this.clearNum();
        NP6.ui.renderOrder();
    },

    makeMeal: function () {
        const s = NP6.state;
        const line = NP6.core.getSelectedLine();
        if (!line) {
            NP6.ui.npAlert("Please select an item to make into a meal");
            return;
        }
        if (line.mealBasePrice === null) {
            NP6.ui.npAlert(line.name + " cannot be made into a meal");
            return;
        }

        const targetSize = s.pendingSize || (line.isMeal ? line.size : "Medium");
        this.clearPendingSize();

        line.isMeal = true;
        line.size = targetSize;
        line.side = line.side || line.defaultSide || "Fries";
        if (!line.drinkSize) line.drinkSize = targetSize;

        NP6.ui.renderOrder();
        NP6.ui.showStatus(
            line.drink
                ? "Updated to " + targetSize + " " + line.name + " Meal"
                : "Select a drink for " + targetSize + " " + line.name + " Meal"
        );
    },

    removeMeal: function () {
        const line = NP6.core.getSelectedLine();
        if (!line) {
            NP6.ui.npAlert("Please select a meal to break down");
            return;
        }
        if (!line.isMeal) {
            NP6.ui.npAlert(line.name + " is not a meal");
            return;
        }

        line.isMeal = false;
        line.size = null;
        line.side = null;
        line.drink = null;
        line.drinkSize = null;

        NP6.ui.renderOrder();
        NP6.ui.showStatus("Removed meal :  reverted to " + line.name);
    },

    voidLine: function () {
        const s = NP6.state;
        const self = this;

        if (s.orderLines.length === 0) {
            NP6.ui.npAlert("Cannot void all items in an order");
            this.clearNum();
            return;
        }

        const index = s.orderLines.findIndex(function (line) {
            return line.uid === s.selectedLineId;
        });
        const targetIndex = index !== -1 ? index : s.orderLines.length - 1;
        const targetLine = s.orderLines[targetIndex];

        let qtyToVoid = targetLine.qty;
        if (s.nummodifier !== "") {
            const entered = parseInt(s.nummodifier, 10);
            if (isNaN(entered) || entered <= 0 || entered > targetLine.qty) {
                NP6.ui.npAlert("Invalid void quantity for " + targetLine.name);
                this.clearNum();
                return;
            }
            qtyToVoid = entered;
        }

        if (s.orderLines.length === 1 && qtyToVoid >= targetLine.qty) {
            NP6.ui.npAlert("Cannot void all items in an order.\n(Use TEST_Wipe Order to reset during practice.)");
            this.clearNum();
            return;
        }

        function executeVoid() {
            const currentIdx = s.orderLines.findIndex(function (l) {
                return l.uid === targetLine.uid;
            });
            if (currentIdx === -1) return;

            if (qtyToVoid < targetLine.qty) {
                targetLine.qty -= qtyToVoid;
                NP6.ui.showStatus("Voided " + qtyToVoid + " x " + targetLine.name);
            } else {
                s.orderLines.splice(currentIdx, 1);
                s.selectedLineId = s.orderLines.length > 0
                    ? s.orderLines[Math.min(currentIdx, s.orderLines.length - 1)].uid
                    : null;
                NP6.ui.showStatus("Voided: " + targetLine.name);
            }

            s.voidCount++;
            NP6.ui.updateVoidBadge();
            self.clearNum();
            NP6.ui.renderOrder();
        }

        if (s.voidCount >= NP6.config.FREE_VOID_LIMIT) {
            NP6.ui.requestManagerAuth(
                "Maximum free voids reached (" + s.voidCount + " used). Manager swipe or PIN required to void " + targetLine.name + ".",
                executeVoid
            );
        } else {
            executeVoid();
        }
    },

    promoSelectedLine: function () {
        const line = NP6.core.getSelectedLine();
        if (!line) {
            NP6.ui.npAlert("Please select an item to promo");
            return;
        }
        line.isPromo = !line.isPromo;
        NP6.ui.renderOrder();
        NP6.ui.showStatus(line.isPromo ? "Promo applied to " + line.name : "Promo removed from " + line.name);
    },

    clearChoice: function () {
        const s = NP6.state;
        if (s.pendingSize !== null || s.nummodifier !== "") {
            this.clearPendingSize();
            this.clearNum();
            NP6.ui.showStatus("Cleared pending modifiers");
            return;
        }

        const line = NP6.core.getSelectedLine();
        if (!line) {
            NP6.ui.npAlert("Nothing selected to clear");
            return;
        }

        if (line.isMeal && line.drink !== null) {
            line.drink = null;
            line.drinkSize = line.size;
            NP6.ui.renderOrder();
            NP6.ui.showStatus("Cleared drink choice on " + line.name + " Meal (select new drink)");
        } else if (line.isPromo) {
            line.isPromo = false;
            NP6.ui.renderOrder();
            NP6.ui.showStatus("Removed promo from " + line.name);
        } else {
            NP6.ui.showStatus("No subchoices to clear on " + line.name);
        }
    },

    toggleShowPrices: function (arg, buttonEl) {
        const s = NP6.state;
        s.showPricesEnabled = !s.showPricesEnabled;
        document.body.classList.toggle("show-prices", s.showPricesEnabled);

        const btn = (arg && arg.tagName) ? arg : buttonEl;
        const cell = btn ? btn.closest("td") : null;
        if (cell) {
            cell.classList.toggle("active-toggle", s.showPricesEnabled);
        }
        NP6.ui.refreshPriceLabels();
        NP6.ui.showStatus(s.showPricesEnabled ? "Prices visible" : "Prices hidden");
    },

    // --- Grill Actions ---
    openGrillScreen: function () {
        const s = NP6.state;
        const line = NP6.core.getSelectedLine();
        if (!line) {
            NP6.ui.npAlert("Please select an item on the left to grill");
            return;
        }
        if (s.activeScreen !== "grill" && s.activeScreen !== "tender") {
            s.previousScreen = s.activeScreen;
        }
        s.grillMode = "NO";
        NP6.ui.switchScreen("grill", "Grill");
        NP6.ui.showStatus("Grilling: " + line.name + " (Mode: NO)");
    },

    setGrillMode: function (mode) {
        NP6.state.grillMode = mode;
        NP6.ui.renderGrid();
        NP6.ui.showStatus("Grill command: " + mode);
    },

    recalcGrillExtraCost: function (line) {
        let sum = 0;
        (line.grills || []).forEach(function (g) {
            if (g && typeof g === "object" && g.cost) {
                sum += g.cost;
            }
        });
        line.grillExtraCost = sum;
    },

    applyGrillPlain: function () {
        const line = NP6.core.getSelectedLine();
        if (!line) return;

        const existingIdx = line.grills.findIndex(function (g) {
            return g.label === "PLAIN";
        });

        if (existingIdx !== -1) {
            line.grills.splice(existingIdx, 1);
            NP6.ui.showStatus("Removed PLAIN from " + line.name);
        } else {
            line.grills = [{ label: "PLAIN", cost: 0 }];
            NP6.ui.showStatus("Set " + line.name + " to PLAIN");
        }
        this.recalcGrillExtraCost(line);
        NP6.ui.renderOrder();
    },

    applyGrillIngredient: function (ingredient) {
        const line = NP6.core.getSelectedLine();
        if (!line) return;

        const mode = NP6.state.grillMode || "NO";
        const label = mode + " " + ingredient.name;
        const cost = (mode === "EXTRA" && ingredient.extraPrice) ? ingredient.extraPrice : 0;

        const idx = line.grills.findIndex(function (g) {
            return g.label === label;
        });

        if (idx !== -1) {
            line.grills.splice(idx, 1);
            NP6.ui.showStatus("Removed: " + label);
        } else {
            line.grills.push({ label: label, cost: cost });
            NP6.ui.showStatus("Applied: " + label);
        }

        this.recalcGrillExtraCost(line);
        NP6.ui.renderOrder();
    },

    clearGrill: function () {
        const line = NP6.core.getSelectedLine();
        if (!line) return;
        line.grills = [];
        line.grillExtraCost = 0;
        NP6.ui.renderOrder();
        NP6.ui.showStatus("Cleared all grills on " + line.name);
    },

    doneGrill: function () {
        const prev = NP6.state.previousScreen || "lunch";
        NP6.ui.switchScreen(prev);
        NP6.ui.showStatus("Grill saved");
    },

    // --- Tender / Payment Actions ---
    startTotal: function (orderType) {
        const s = NP6.state;
        if (s.orderLines.length === 0) {
            NP6.ui.npAlert("Cannot total an empty order");
            return;
        }

        const openMeal = s.orderLines.find(function (l) {
            return l.isMeal && l.drink === null;
        });
        if (openMeal) {
            s.selectedLineId = openMeal.uid;
            NP6.ui.renderOrder();
            NP6.ui.npAlert("Please select a drink for " + openMeal.name + " Meal before totalling");
            return;
        }

        if (s.activeScreen !== "tender" && s.activeScreen !== "grill") {
            s.previousScreen = s.activeScreen;
        }
        s.orderType = orderType;
        s.amountTendered = 0;
        this.clearNum();
        this.clearPendingSize();
        NP6.ui.renderOrder();
        NP6.ui.switchScreen("tender", "Tender");
        NP6.ui.showStatus(orderType + " Total :  select Cash or EFTPOS (numpad = cents)");
    },

    modifyOrder: function () {
        const s = NP6.state;
        s.orderType = null;
        s.amountTendered = 0;
        this.clearNum();
        NP6.ui.renderOrder();
        NP6.ui.switchScreen(s.previousScreen || "lunch");
        NP6.ui.showStatus("Returned to order entry");
    },

    tenderExactCash: function () {
        const s = NP6.state;
        const total = s.orderTotal;
        s.amountTendered = total;
        NP6.clock.stopOrderClock(false);
        NP6.ui.renderOrder();
        NP6.ui.showOrderCompleteModal("Exact Cash", total, 0);
    },

    tenderEftpos: function (methodName) {
        const s = NP6.state;
        const remaining = Math.max(0, s.orderTotal - s.amountTendered);
        s.amountTendered += remaining;
        NP6.clock.stopOrderClock(false);
        NP6.ui.renderOrder();
        NP6.ui.showOrderCompleteModal(methodName || "EFTPOS", s.amountTendered, 0);
    },

    tenderAmount: function (amount) {
        const s = NP6.state;
        const addVal = parseFloat(amount);
        if (isNaN(addVal) || addVal <= 0) return;

        s.amountTendered = Number((s.amountTendered + addVal).toFixed(2));
        NP6.ui.renderOrder();

        if (s.amountTendered + 0.001 >= s.orderTotal) {
            const change = Math.max(0, s.amountTendered - s.orderTotal);
            NP6.clock.stopOrderClock(false);
            NP6.ui.showOrderCompleteModal("Cash", s.amountTendered, change);
        } else {
            const rem = s.orderTotal - s.amountTendered;
            NP6.ui.showStatus("Tendered $" + s.amountTendered.toFixed(2) + " :  Remaining $" + rem.toFixed(2));
        }
    },

    tenderNumpadCash: function () {
        const s = NP6.state;
        if (s.nummodifier === "") {
            this.tenderExactCash();
            return;
        }
        const cents = parseInt(s.nummodifier, 10);
        this.clearNum();
        if (isNaN(cents) || cents <= 0) {
            NP6.ui.npAlert("Enter cash amount in cents (e.g. 2000 for $20.00)");
            return;
        }
        this.tenderAmount(cents / 100);
    },

    wipeOrder: function () {
        const s = NP6.state;
        s.orderLines.length = 0;
        s.selectedLineId = null;
        s.itemsInOrder = 0;
        s.orderTotal = 0;
        s.voidCount = 0;
        s.orderType = null;
        s.amountTendered = 0;
        s.grillMode = "NO";
        NP6.ui.updateVoidBadge();
        this.clearNum();
        this.clearPendingSize();
        NP6.clock.stopOrderClock(true);
        if (s.activeScreen === "tender" || s.activeScreen === "grill") {
            s.activeScreen = "lunch";
            NP6.ui.renderGrid();
        }
        NP6.ui.renderOrder();
        NP6.ui.showStatus("Order wiped (training reset)");
    }
};