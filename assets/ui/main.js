window.NP6 = window.NP6 || {};

// Global bindings for static HTML controls (status bar & modals)
function clearNum() { NP6.actions.clearNum(); }
function clearPendingSize() { NP6.actions.clearPendingSize(); }
function submitManagerPin() { NP6.ui.submitManagerPin(); }
function approveManagerAuth() { NP6.ui.approveManagerAuth(); }
function cancelManagerAuth() { NP6.ui.cancelManagerAuth(); }

document.addEventListener("DOMContentLoaded", function () {
    NP6.clock.initLiveClock();
    NP6.ui.renderGrid();
    NP6.ui.renderOrder();
    NP6.ui.updateVoidBadge();
});