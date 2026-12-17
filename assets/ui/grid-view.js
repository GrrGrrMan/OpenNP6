window.NP6 = window.NP6 || {};
NP6.ui = NP6.ui || {};

NP6.ui.switchScreen = function (screenId, fallbackLabel) {
    const screen = NP6.data.screens && NP6.data.screens[screenId];
    if (!screen) {
        NP6.ui.showStatus((fallbackLabel || screenId) + " :  not available");
        return;
    }
    NP6.state.activeScreen = screenId;
    NP6.ui.renderGrid();
};

NP6.ui.runAction = function (actionName, arg, buttonEl) {
    if (actionName === "restartApp") {
        window.location.reload();
        return;
    }
    if (actionName === "openSideChoice") {
        const line = NP6.core.getSelectedLine();
        if (!line || !line.isMeal) {
            NP6.ui.showStatus("Select a Meal first to change its side, or browse sides");
        }
        if (NP6.state.activeScreen !== "sideChoice") {
            NP6.state.previousScreen = NP6.state.activeScreen;
        }
        NP6.ui.switchScreen("sideChoice", "Side Choice Menu");
        return;
    }
    if (actionName === "comingInPhase") {
        NP6.ui.showStatus((arg || "Feature") + " :  reserved for future expansion");
        return;
    }
    if (typeof NP6.actions[actionName] === "function") {
        NP6.actions[actionName](arg !== undefined ? arg : buttonEl, buttonEl);
    }
};

NP6.ui.buildCell = function (cell) {
    const td = document.createElement("td");
    if (!cell) return td;

    if (cell.className) {
        td.className = cell.className;
    }

    if (cell.type === "title") {
        const h1 = document.createElement("h1");
        h1.className = "screen-title";
        h1.textContent = cell.label;
        td.appendChild(h1);
        return td;
    }

    if (cell.type === "numpad") {
        const img = document.createElement("img");
        img.className = "pos-img-btn";
        img.src = cell.img;
        img.alt = cell.digit;
        img.dataset.digit = cell.digit;
        img.onclick = function () {
            changeImage(img);
            NP6.actions.addNum(img);
        };
        td.appendChild(img);
        return td;
    }

    if (cell.type === "imgAction") {
        const img = document.createElement("img");
        img.className = "pos-img-btn";
        img.src = cell.img;
        img.alt = cell.alt || "";
        if (cell.title) img.title = cell.title;
        img.onclick = function () {
            if (cell.flash) changeImage(img);
            if (cell.action) NP6.ui.runAction(cell.action, cell.arg, img);
        };
        td.appendChild(img);
        return td;
    }

    const btn = document.createElement("button");
    if (cell.title) btn.title = cell.title;

    if (cell.type === "item") {
        btn.dataset.name = cell.name;
        btn.dataset.price = Number(cell.price).toFixed(2);
        if (cell.mealPrice !== undefined) btn.dataset.mealPrice = Number(cell.mealPrice).toFixed(2);
        if (cell.sizable) btn.dataset.sizable = "true";
        if (cell.isDrink) btn.dataset.drink = "true";
        if (cell.isSide) btn.dataset.isSide = "true";
        if (cell.forceMeal) btn.dataset.forceMeal = "true";
        if (cell.defaultSide) btn.dataset.defaultSide = cell.defaultSide;
        if (cell.defaultSize) btn.dataset.defaultSize = cell.defaultSize;

        if (cell.img) {
            btn.className = "btn-icon-wrap";
            const img = document.createElement("img");
            img.src = cell.img;
            img.alt = cell.name;
            btn.appendChild(img);
            btn.onclick = function () {
                changeImage(img);
                NP6.actions.addItemToOrder(btn);
            };
        } else {
            NP6.ui.appendMultilineLabel(btn, cell.label || cell.name);
            btn.onclick = function () {
                NP6.actions.addItemToOrder(btn);
            };
        }
        td.appendChild(btn);
        return td;
    }

    if (cell.type === "grillMode") {
        if (NP6.state.grillMode === cell.mode) {
            td.classList.add("active-grill-mode");
        }
        btn.className = "btn-icon-wrap";
        const img = document.createElement("img");
        img.src = cell.img;
        img.alt = cell.alt || cell.mode;
        btn.appendChild(img);
        btn.onclick = function () {
            changeImage(img);
            NP6.actions.setGrillMode(cell.mode);
        };
        td.appendChild(btn);
        return td;
    }

    if (cell.type === "grillItem") {
        if (cell.img) {
            btn.className = "btn-icon-wrap";
            btn.title = cell.name + (cell.extraPrice ? " (Extra +$" + cell.extraPrice.toFixed(2) + ")" : "");
            const img = document.createElement("img");
            img.src = cell.img;
            img.alt = cell.name;
            btn.appendChild(img);
            btn.onclick = function () {
                changeImage(img);
                NP6.actions.applyGrillIngredient(cell);
            };
        } else {
            NP6.ui.appendMultilineLabel(btn, cell.label || cell.name);
            btn.onclick = function () {
                NP6.actions.applyGrillIngredient(cell);
            };
        }
        td.appendChild(btn);
        return td;
    }

    if (cell.type === "size") {
        td.className = "btn-size";
        if (NP6.state.pendingSize === cell.size) {
            td.classList.add("active-size");
        }
        btn.textContent = cell.label;
        btn.onclick = function () {
            NP6.actions.selectSize(cell.size);
        };
        td.appendChild(btn);
        return td;
    }

    if (cell.type === "screen") {
        if (NP6.state.activeScreen === cell.screenId) {
            td.classList.add("active-tab");
        }
        NP6.ui.appendMultilineLabel(btn, cell.label);
        btn.onclick = function () {
            NP6.ui.switchScreen(cell.screenId, cell.label.replace(/\n/g, " "));
        };
        td.appendChild(btn);
        return td;
    }

    if (cell.type === "action") {
        if (cell.id === "showPricesBtn" && NP6.state.showPricesEnabled) {
            td.classList.add("active-toggle");
        }
        if (cell.img) {
            btn.className = "btn-icon-wrap";
            const img = document.createElement("img");
            img.src = cell.img;
            img.alt = cell.alt || "";
            btn.appendChild(img);
            btn.onclick = function () {
                if (cell.flash) changeImage(img);
                NP6.ui.runAction(cell.action, cell.arg, btn);
            };
        } else {
            NP6.ui.appendMultilineLabel(btn, cell.label);
            btn.onclick = function () {
                NP6.ui.runAction(cell.action, cell.arg, btn);
            };
        }
        td.appendChild(btn);
        return td;
    }

    return td;
};

NP6.ui.appendMultilineLabel = function (el, text) {
    const parts = String(text).split("\n");
    parts.forEach(function (part, idx) {
        if (idx > 0) el.appendChild(document.createElement("br"));
        el.appendChild(document.createTextNode(part));
    });
};

NP6.ui.renderGrid = function () {
    const tbody = document.getElementById("posGridBody");
    if (!tbody) return;

    const chrome = NP6.data.sharedChrome;
    const screen = NP6.data.screens[NP6.state.activeScreen] || NP6.data.screens.lunch;
    const rows = [];

    chrome.topRows.forEach(function (row) {
        rows.push(row);
    });

    const row3 = [];
    if (screen.id === "lunch") {
        row3.push({ type: "title", label: screen.titleLeft || "Lunch" });
        row3.push({ type: "title", label: screen.titleRight || "Menu" });
    } else {
        row3.push({ type: "title", label: screen.titleLeft || screen.id });
        row3.push({ type: "screen", className: "btn-menu", label: "Lunch Menu", screenId: "lunch" });
    }
    chrome.menuTabs.forEach(function (tab) { row3.push(tab); });
    chrome.rightRail.row3.forEach(function (cell) { row3.push(cell); });
    rows.push(row3);

    const railKeys = ["row4", "row5", "row6"];
    for (let r = 0; r < 3; r++) {
        const center = (screen.centerRows && screen.centerRows[r]) ? screen.centerRows[r] : [];
        const combined = [];
        for (let c = 0; c < 9; c++) {
            combined.push(center[c] || null);
        }
        const rail = chrome.rightRail[railKeys[r]] || [];
        rail.forEach(function (cell) { combined.push(cell); });
        rows.push(combined);
    }

    const bottom = screen.bottomOverride || chrome.bottomRows;
    bottom.forEach(function (row) {
        rows.push(row);
    });

    tbody.innerHTML = "";
    rows.forEach(function (rowCells) {
        const tr = document.createElement("tr");
        rowCells.forEach(function (cell) {
            tr.appendChild(NP6.ui.buildCell(cell));
        });
        tbody.appendChild(tr);
    });

    NP6.ui.refreshPriceLabels();
    NP6.ui.updateSizeBadge();
};