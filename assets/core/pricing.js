window.NP6 = window.NP6 || {};

NP6.pricing = {
    SIZE_DELTAS: {
        Value: -0.50,
        Mini: -0.80,
        Small: -0.60,
        Medium: 0.00,
        Large: 1.00
    },

    MEAL_SIZE_DELTAS: {
        Value: -1.50,
        Mini: -1.50,
        Small: -1.00,
        Medium: 0.00,
        Large: 1.50
    },

    getLineUnitPrice: function (line) {
        if (line.isPromo) return 0;

        const grillExtra = line.grillExtraCost || 0;

        if (line.isMeal && line.mealBasePrice !== null) {
            const mealDelta = this.MEAL_SIZE_DELTAS[line.size] || 0;
            let drinkUpcharge = 0;

            if (line.drinkSize && line.size && line.drinkSize !== line.size) {
                const diff = (this.SIZE_DELTAS[line.drinkSize] || 0) - (this.SIZE_DELTAS[line.size] || 0);
                if (diff > 0) drinkUpcharge = diff;
            }
            return Math.max(1.00, line.mealBasePrice + mealDelta + drinkUpcharge + grillExtra);
        }

        let unit = line.basePrice;
        if (line.sizable && line.size && this.SIZE_DELTAS.hasOwnProperty(line.size)) {
            unit = Math.max(0.50, unit + this.SIZE_DELTAS[line.size]);
        }
        return unit + grillExtra;
    },

    getDisplayedButtonPrice: function (btn, pendingSize) {
        const basePrice = parseFloat(btn.dataset.price);
        if (isNaN(basePrice)) return null;

        if (pendingSize && btn.dataset.mealPrice) {
            const mealBase = parseFloat(btn.dataset.mealPrice);
            const delta = this.MEAL_SIZE_DELTAS[pendingSize] || 0;
            return Math.max(1.00, mealBase + delta);
        }

        if (pendingSize && btn.dataset.sizable === "true") {
            const delta = this.SIZE_DELTAS[pendingSize] || 0;
            return Math.max(0.50, basePrice + delta);
        }

        return basePrice;
    }
};