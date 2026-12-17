window.NP6 = window.NP6 || {};

NP6.drill = {
    active: false,
    currentIndex: 0,
    score: 0,
    attempts: 0,
    streak: 0,

    prompts: [
        {
            text: "Can I get a Large Big Mac Meal with L&P, no pickles :  Eat In please.",
            orderType: "EAT IN",
            expected: [
                { name: "Big Mac", qty: 1, isMeal: true, size: "Large", side: "Fries", drink: "L&P", grills: ["NO Pickles"] }
            ]
        },
        {
            text: "2 Cheeseburgers with no onion, plus a Small Fries :  Take Out.",
            orderType: "TAKE OUT",
            expected: [
                { name: "Cheeseburger", qty: 2, isMeal: false, grills: ["NO Reh Onion"] },
                { name: "Fries", qty: 1, isMeal: false, size: "Small" }
            ]
        },
        {
            text: "Large Big Brekkie Burger Meal with a Flat White :  Take Out.",
            orderType: "TAKE OUT",
            expected: [
                { name: "Big Brekkie Burger", qty: 1, isMeal: true, size: "Large", side: "Hash Brown", drink: "Flat White" }
            ]
        },
        {
            text: "Medium Quarter Pounder Meal with Coke No Sugar, extra cheese :  Eat In.",
            orderType: "EAT IN",
            expected: [
                { name: "Quarter Pounder", qty: 1, isMeal: true, size: "Medium", side: "Fries", drink: "Coke No Sugar", grills: ["EXTRA Cheese"] }
            ]
        },
        {
            text: "6pc McNuggets, a BBQ Sauce, and a Medium Frozen Coke :  Take Out.",
            orderType: "TAKE OUT",
            expected: [
                { name: "6pc McNuggets", qty: 1, isMeal: false },
                { name: "BBQ Sauce", qty: 1, isMeal: false },
                { name: "Frozen Coke", qty: 1, isMeal: false, size: "Medium" }
            ]
        },
        {
            text: "Cheeseburger Happy Meal with Apple Slices and Water :  Eat In.",
            orderType: "EAT IN",
            expected: [
                { name: "Cheeseburger Happy Meal", qty: 1, isMeal: true, size: "Mini", side: "Apple Slices", drink: "Water" }
            ]
        },
        {
            text: "Medium KiwiBurger Meal with Sprite, swap fries to a Garden Salad :  Eat In.",
            orderType: "EAT IN",
            expected: [
                { name: "KiwiBurger", qty: 1, isMeal: true, size: "Medium", side: "Garden Salad", drink: "Sprite" }
            ]
        },
        {
            text: "Large Bacon & Egg McMuffin Meal with Orange Juice :  Take Out.",
            orderType: "TAKE OUT",
            expected: [
                { name: "Bacon & Egg McMuffin", qty: 1, isMeal: true, size: "Large", side: "Hash Brown", drink: "Orange Juice" }
            ]
        }
    ],

    toggle: function () {
        this.active = !this.active;
        const bar = document.getElementById("drillBar");
        const btn = document.getElementById("drillToggleBtn");

        if (bar) bar.classList.toggle("hidden", !this.active);
        if (btn) btn.classList.toggle("active-drill-pill", this.active);

        if (this.active) {
            this.renderPrompt();
            NP6.actions.wipeOrder();
            NP6.ui.showStatus("Practice Drill ON :  ring the customer order and total it!");
        } else {
            NP6.ui.showStatus("Practice Drill OFF");
        }
    },

    nextPrompt: function () {
        this.currentIndex = (this.currentIndex + 1) % this.prompts.length;
        this.renderPrompt();
        NP6.actions.wipeOrder();
    },

    renderPrompt: function () {
        const textEl = document.getElementById("drillPromptText");
        const statsEl = document.getElementById("drillStats");
        const prompt = this.prompts[this.currentIndex];

        if (textEl && prompt) {
            textEl.textContent = '"' + prompt.text + '"';
        }
        if (statsEl) {
            statsEl.textContent = "Score: " + this.score + "/" + this.attempts + " | Streak: " + this.streak;
        }
    },

    gradeOrder: function (updateStats) {
        if (!this.active) return null;

        const s = NP6.state;
        const prompt = this.prompts[this.currentIndex];
        const issues = [];

        if (prompt.orderType && s.orderType && s.orderType !== prompt.orderType) {
            issues.push("Order type should be " + prompt.orderType + " (got " + s.orderType + ")");
        }

        // Group actual order lines cleanly by matching expected specs
        const remainingLines = s.orderLines.slice();

        prompt.expected.forEach(function (exp) {
            const matchIdx = remainingLines.findIndex(function (line) {
                return line.name === exp.name;
            });

            if (matchIdx === -1) {
                issues.push("Missing: " + exp.qty + "x " + exp.name);
                return;
            }

            const line = remainingLines.splice(matchIdx, 1)[0];

            if (line.qty !== exp.qty) {
                issues.push(exp.name + ": expected qty " + exp.qty + ", got " + line.qty);
            }
            if (Boolean(exp.isMeal) !== Boolean(line.isMeal)) {
                issues.push(exp.name + ": should " + (exp.isMeal ? "be a Meal" : "NOT be a Meal"));
            }
            if (exp.size && line.size !== exp.size) {
                issues.push(exp.name + ": expected size " + exp.size + ", got " + (line.size || "none"));
            }
            if (exp.side && line.side !== exp.side) {
                issues.push(exp.name + ": expected side " + exp.side + ", got " + (line.side || "none"));
            }
            if (exp.drink && line.drink !== exp.drink) {
                issues.push(exp.name + ": expected drink " + exp.drink + ", got " + (line.drink || "none"));
            }
            if (exp.grills) {
                const actualGrills = (line.grills || []).map(function (g) {
                    return typeof g === "string" ? g : g.label;
                });
                exp.grills.forEach(function (reqGrill) {
                    if (actualGrills.indexOf(reqGrill) === -1) {
                        issues.push(exp.name + ": missing grill '" + reqGrill + "'");
                    }
                });
            }
        });

        if (remainingLines.length > 0) {
            remainingLines.forEach(function (extra) {
                issues.push("Unexpected item: " + extra.qty + "x " + extra.name);
            });
        }

        const passed = issues.length === 0;
        const underTarget = s.orderSeconds <= 30;

        if (updateStats) {
            this.attempts++;
            if (passed) {
                this.score++;
                this.streak++;
            } else {
                this.streak = 0;
            }
            this.renderPrompt();
        }

        return {
            passed: passed,
            underTarget: underTarget,
            seconds: s.orderSeconds,
            issues: issues
        };
    },

    checkNow: function () {
        const result = this.gradeOrder(false);
        if (!result) return;
        if (result.passed) {
            NP6.ui.showStatus("All items & modifiers match! Now Eat In / Take Out Total.");
        } else {
            NP6.ui.showStatus("Check: " + result.issues[0]);
        }
    }
};