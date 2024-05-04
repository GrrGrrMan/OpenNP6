//Main JavaScript file for the tool

// The order (yes the whole order)
const runningOrder = [];

//Global variables
var nummodifier = ""; //selection amount
var sizemodifier = "def" //selection size
var lineSelection = "none"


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
    if (nummodifier == "") {
        runningOrder.push(element.name)
    } else {
        for (var i=0; i < nummodifier; ++i) {
            runningOrder.push(element.name)
        }
    }
    console.info("Added " + nummodifier + " " + element.name + " to the order.")
    updateOrder();

}

function updateOrder() {
    document.getElementById("itemSpace").innerHTML = runningOrder.join(", \n");
    console.info("Updated order display.")
}