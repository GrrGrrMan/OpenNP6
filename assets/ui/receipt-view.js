window.NP6 = window.NP6 || {};
NP6.ui = NP6.ui || {};

NP6.ui.refreshPriceLabels = function () {
    const pendingSize = NP6.state.pendingSize;
    const buttons = document.querySelectorAll("button[data-price]");

    buttons.forEach(function (btn) {
        const displayPrice = NP6.pricing.getDisplayedButtonPrice(btn, pendingSize);
        if (displayPrice === null) return;

        let badge = btn.querySelector(".btn-price");
        if (!badge) {
            badge = document.createElement("span");
            badge.className = "btn-price";
            btn.appendChild(badge);
        }

        const sizeTag = (pendingSize && (btn.dataset.mealPrice || btn.dataset.sizable === "true"))
            ? pendingSize.charAt(0) + " "
            : "";
        badge.textContent = sizeTag + "$" + displayPrice.toFixed(2);
    });
};

NP6.ui.updateSizeBadge = function () {
    const pendingSize = NP6.state.pendingSize;
    const badge = document.getElementById("sizeBadge");
    if (badge) {
        badge.textContent = pendingSize ? "Size: " + pendingSize : "";
    }

    document.querySelectorAll(".btn-size").forEach(function (cell) {
        const label = cell.textContent.trim();
        cell.classList.toggle("active-size", Boolean(pendingSize && label === pendingSize));
    });
};

NP6.ui.updateVoidBadge = function () {
    const voidCount = NP6.state.voidCount;
    const badge = document.getElementById("voidBadge");
    if (!badge) return;
    badge.textContent = "Voids: " + voidCount;
    badge.classList.toggle("limit-hit", voidCount >= NP6.config.FREE_VOID_LIMIT);
};

NP6.ui.renderOrder = function () {
    const s = NP6.state;
    const itemSpace = document.getElementById("itemSpace");
    const totalSpace = document.getElementById("totalSpace");
    const countEl = document.getElementById("orderItemCount");

    s.orderTotal = 0;
    s.itemsInOrder = 0;

    if (!itemSpace || !totalSpace) return;

    if (s.orderLines.length === 0) {
        itemSpace.innerHTML = '<div class="order-empty">No items in order.<br>Tap items to begin.</div>';
        totalSpace.innerHTML = "";
        if (countEl) countEl.textContent = "0 items";
        return;
    }

    itemSpace.innerHTML = "";

    s.orderLines.forEach(function (line) {
        const unitPrice = NP6.pricing.getLineUnitPrice(line);
        const lineTotal = unitPrice * line.qty;
        s.orderTotal += lineTotal;
        s.itemsInOrder += line.qty;

        const row = document.createElement("div");
        row.className = "order-line" + (line.uid === s.selectedLineId ? " selected" : "");
        row.onclick = function () {
            NP6.actions.selectOrderLine(line.uid);
        };

        const sizePrefix = (line.isMeal || line.sizable) && line.size ? line.size.charAt(0) + " " : "";
        const mealSuffix = line.isMeal ? " Meal" : "";
        const promoTag = line.isPromo ? ' <span class="promo-tag">[PROMO]</span>' : "";

        const mainRow = document.createElement("div");
        mainRow.className = "order-line-main";
        mainRow.innerHTML =
            "<span>" + line.qty + " " + sizePrefix + line.name + mealSuffix + promoTag + "</span>" +
            "<span>$" + lineTotal.toFixed(2) + "</span>";

        row.appendChild(mainRow);

        if (line.isMeal) {
            const sideLine = document.createElement("div");
            sideLine.className = "order-line-sub";
            sideLine.textContent = line.size.charAt(0) + " " + (line.side || "Fries");
            row.appendChild(sideLine);

            const drinkLine = document.createElement("div");
            drinkLine.className = "order-line-sub";
            if (line.drink) {
                const dPrefix = (line.drinkSize || line.size).charAt(0);
                drinkLine.textContent = dPrefix + " " + line.drink;
            } else {
                drinkLine.innerHTML = '<span class="open-choice">? SELECT DRINK</span>';
            }
            row.appendChild(drinkLine);
        }

        if (line.grills && line.grills.length > 0) {
            line.grills.forEach(function (g) {
                const sub = document.createElement("div");
                sub.className = "order-line-sub";
                if (typeof g === "string") {
                    sub.textContent = g;
                } else {
                    sub.textContent = g.label + (g.cost > 0 ? " (+$" + g.cost.toFixed(2) + ")" : "");
                }
                row.appendChild(sub);
            });
        }

        itemSpace.appendChild(row);
    });

    if (countEl) {
        countEl.textContent = s.itemsInOrder + (s.itemsInOrder === 1 ? " item" : " items");
    }

    const typeLabel = s.orderType ? " (" + s.orderType + ")" : "";
    let tenderHtml = "";
    if (s.amountTendered > 0) {
        const rem = Math.max(0, s.orderTotal - s.amountTendered);
        tenderHtml = "<br>Tendered: $" + s.amountTendered.toFixed(2) +
            (rem > 0 ? "<br><b>Remaining: $" + rem.toFixed(2) + "</b>" : "");
    }

    totalSpace.innerHTML =
        '<b title="Normally this would only display after order has been totalled.">Total Out' + typeLabel + "</b>  $" +
        s.orderTotal.toFixed(2) +
        tenderHtml +
        "<br><b>   *** END OF ORDER ***</b>";
};