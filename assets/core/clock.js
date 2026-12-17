window.NP6 = window.NP6 || {};

NP6.clock = {
    initLiveClock: function () {
        function updateDateTime() {
            const now = new Date();
            const dateEl = document.getElementById("liveDate");
            const timeEl = document.getElementById("liveTime");

            if (dateEl) {
                dateEl.textContent = now.toLocaleDateString("en-NZ", {
                    day: "numeric",
                    month: "short",
                    year: "numeric"
                });
            }
            if (timeEl) {
                timeEl.textContent = now.toLocaleTimeString("en-NZ", {
                    hour12: false
                });
            }
        }

        updateDateTime();
        setInterval(updateDateTime, 1000);
    },

    startOrderClock: function () {
        const s = NP6.state;
        if (s.clockInterval !== null) return;

        s.orderSeconds = 0;
        const timerEl = document.getElementById("orderTimer");
        if (timerEl) timerEl.textContent = "0";

        s.clockInterval = setInterval(function () {
            s.orderSeconds++;
            if (timerEl) timerEl.textContent = String(s.orderSeconds);
            if (s.orderSeconds >= 999) {
                NP6.clock.stopOrderClock(false);
            }
        }, 1000);
    },

    stopOrderClock: function (resetDisplay) {
        const s = NP6.state;
        if (s.clockInterval !== null) {
            clearInterval(s.clockInterval);
            s.clockInterval = null;
        }
        if (resetDisplay) {
            s.orderSeconds = 0;
            const timerEl = document.getElementById("orderTimer");
            if (timerEl) timerEl.textContent = "0";
        }
    }
};