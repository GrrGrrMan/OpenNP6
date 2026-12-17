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