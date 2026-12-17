window.NP6 = window.NP6 || {};
NP6.ui = NP6.ui || {};

NP6.ui.npAlert = function (errorText) {
    alert(errorText + "\n\nNote: This is a system limitation within NewPos6 and not a bug in the tool. This alert is by design.");
};

NP6.ui.showStatus = function (message) {
    const banner = document.getElementById("statusBanner");
    if (!banner) return;

    banner.textContent = message;
    clearTimeout(NP6.state.statusTimeout);
    NP6.state.statusTimeout = setTimeout(function () {
        banner.textContent = "";
    }, 3500);
};

NP6.ui.requestManagerAuth = function (reason, onApproved) {
    NP6.state.pendingManagerCallback = onApproved;
    const modal = document.getElementById("managerModal");
    const reasonEl = document.getElementById("managerReason");
    const pinInput = document.getElementById("managerPinInput");
    const errorEl = document.getElementById("managerError");

    if (!modal) return;
    if (reasonEl) reasonEl.textContent = reason;
    if (pinInput) pinInput.value = "";
    if (errorEl) errorEl.textContent = "";

    modal.classList.remove("hidden");
    if (pinInput) pinInput.focus();
};

NP6.ui.submitManagerPin = function () {
    const pinInput = document.getElementById("managerPinInput");
    const errorEl = document.getElementById("managerError");
    const pin = pinInput ? pinInput.value.trim() : "";

    if (pin !== NP6.config.MANAGER_PIN) {
        if (errorEl) errorEl.textContent = "Invalid PIN (Training PIN is " + NP6.config.MANAGER_PIN + ")";
        return;
    }
    NP6.ui.approveManagerAuth();
};

NP6.ui.approveManagerAuth = function () {
    const modal = document.getElementById("managerModal");
    if (modal) modal.classList.add("hidden");

    const cb = NP6.state.pendingManagerCallback;
    NP6.state.pendingManagerCallback = null;
    if (typeof cb === "function") cb();
};

NP6.ui.cancelManagerAuth = function () {
    const modal = document.getElementById("managerModal");
    if (modal) modal.classList.add("hidden");
    NP6.state.pendingManagerCallback = null;
    NP6.ui.showStatus("Manager authorization cancelled");
};

NP6.ui.showOrderCompleteModal = function (methodLabel, tendered, changeDue) {
    const modal = document.getElementById("orderCompleteModal");
    const summaryEl = document.getElementById("orderCompleteSummary");
    const drillEl = document.getElementById("drillResult");
    if (!modal || !summaryEl) return;

    const s = NP6.state;
    summaryEl.innerHTML =
        "<div><b>Order Type:</b> " + (s.orderType || "FC") + "</div>" +
        "<div><b>Method:</b> " + methodLabel + "</div>" +
        "<div><b>Order Total:</b> $" + s.orderTotal.toFixed(2) + "</div>" +
        "<div><b>Tendered:</b> $" + tendered.toFixed(2) + "</div>" +
        '<div class="change-due"><b>Change Due:</b> $' + changeDue.toFixed(2) + "</div>" +
        "<div><b>Order Time:</b> " + s.orderSeconds + "s</div>";

    if (drillEl) {
        const result = (NP6.drill && NP6.drill.active) ? NP6.drill.gradeOrder(true) : null;
        if (!result) {
            drillEl.className = "drill-result hidden";
            drillEl.innerHTML = "";
        } else if (result.passed) {
            drillEl.className = "drill-result drill-pass";
            drillEl.innerHTML = "<b>DRILL PASSED!</b> (" + result.seconds + "s" +
                (result.underTarget ? " :  Under 30s target!" : " :  Try for under 30s") + ")";
        } else {
            drillEl.className = "drill-result drill-fail";
            drillEl.innerHTML = "<b>DRILL NEEDS FIX:</b><br>" + result.issues.join("<br>");
        }
    }

    modal.classList.remove("hidden");
};

NP6.ui.closeOrderCompleteAndNext = function () {
    const modal = document.getElementById("orderCompleteModal");
    if (modal) modal.classList.add("hidden");
    if (NP6.drill && NP6.drill.active) {
        NP6.drill.nextPrompt();
    } else {
        NP6.actions.wipeOrder();
    }
};