window.NP6 = window.NP6 || {};

NP6.config = {
    FREE_VOID_LIMIT: 1, // 1st void free; 2nd+ void triggers Manager Auth (NZ NP6)
    MANAGER_PIN: "1234"
};

NP6.state = {
    orderLines: [],
    nextLineId: 1,
    selectedLineId: null,
    nummodifier: "",
    pendingSize: null,
    voidCount: 0,
    orderTotal: 0,
    itemsInOrder: 0,
    showPricesEnabled: false,
    activeScreen: "lunch",
    previousScreen: "lunch",
    orderType: null,
    amountTendered: 0,
    grillMode: "NO",
    clockInterval: null,
    orderSeconds: 0,
    statusTimeout: null,
    pendingManagerCallback: null
};

NP6.core = {
    getSelectedLine: function () {
        const s = NP6.state;
        return s.orderLines.find(function (line) {
            return line.uid === s.selectedLineId;
        }) || null;
    }
};

NP6.ui = NP6.ui || {};
NP6.data = NP6.data || {};