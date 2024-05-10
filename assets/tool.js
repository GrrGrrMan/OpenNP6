//Main JavaScript file for the tool

// The order (yes the whole order)
const runningOrder = [];

//Global variables
var nummodifier = ""; //selection amount
var sizemodifier = "def" //selection size
var lineSelection = "none"
var orderTotal = 0;
var itemsInOrder = 0;


//Order Stopwatch
function startClock() {
    if (itemsInOrder === 0) {
        var time = 0;
        var clock = setInterval(function() {
            time++;
            document.getElementById("orderTimer").innerHTML = time;
            if (time >= 999) {
                clearInterval(clock);
            }
        }, 1000);
    }
}

//Alerts
function NPalert(errorText) {
    alert(errorText + "\n\nNote: This is a system limitation within NewPos6 and not a bug in the tool. This alert is by design.");
}

//nummodifier functions
function addNum(element) {
    nummodifier = String(nummodifier) + element.name;
    nummodifier = nummodifier.slice(0, 3); // keep only the first 3 characters for a max of 999
    document.getElementById("itemNum").innerHTML = nummodifier;
}

function clearNum() {
    console.info("Clearing nummodifier, was " + nummodifier);
    nummodifier = "";
    document.getElementById("itemNum").innerHTML = nummodifier;
}

function clearTotal() {
    orderTotal = 0;
    console.info("Wiped total.");
    document.getElementById("totalSpace").innerHTML = "";
}

// voidline
function voidLine() {
    if (lineSelection == "none") {
        NPalert("Cannot void all items in an order")
    } else {
        NPalert("You shouldn't see this message. If you do, please report it to the developer.")
    }
    clearNum();
}

//adding items to the order
function addItemToOrder(element) {
    startClock();
    if (nummodifier == "") {
        runningOrder.push(element.name)
        itemsInOrder++;
        console.info("Function addItemToOrder() is sending the element.value and triggering calculateAndUpdateTotal | " + element.value + " | element.value is a " + typeof element.value);
        calculateAndUpdateTotal(element.value);
    } else {
        for (var i=0; i < nummodifier; ++i) {
            runningOrder.push(element.name)
            itemsInOrder++;
            console.info("Function addItemToOrder() is sending the element.value and triggering calculateAndUpdateTotal | " + element.value + " | element.value is a " + typeof element.value);
            calculateAndUpdateTotal(element.value);
        }
    }
    console.info("Added " + nummodifier + " " + element.name + " to the order.")
    console.info("Order now contains " + itemsInOrder + " items.")
    updateOrder();
    clearNum();

}

function calculateAndUpdateTotal(priceRecieved) {
    priceRecieved = parseFloat(priceRecieved);
    console.info("Price recieved as a " + typeof priceRecieved + " with value: " + priceRecieved)
    console.info("Calculating total with price: " + priceRecieved);
    orderTotal = orderTotal + priceRecieved;
    console.info("New total: " + orderTotal);
    document.getElementById("totalSpace").innerHTML = "       <b title=\"Normally this would only display after order has been totalled.\">Total Out</b>  $" + orderTotal.toFixed(2) + "<br><b>   *** END OF ORDER ***</b>";
    console.info("Updated total display.");
}

function updateOrder() {
    var orderSummary = {};
    runningOrder.forEach(function(item) {
        orderSummary[item] = (orderSummary[item] || 0) + 1;
    });

    var orderDisplay = [];
    for (var item in orderSummary) {
        if (orderSummary.hasOwnProperty(item)) {
            orderDisplay.push(orderSummary[item] + " " + item);
        }
    }

    document.getElementById("itemSpace").innerHTML = orderDisplay.join("<br>");
    console.info("Updated order display.");
}

// Test Function: Wipe Order
function wipeOrder() {
    runningOrder.length = 0;
    console.info("Wiped order.");
    updateOrder();
    clearNum();
    clearTotal();
}
