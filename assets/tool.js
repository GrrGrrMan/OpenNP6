//Main JavaScript file for the tool

//Global variables
var nummodifier = ""; //selection amount

//Function to add a number to the selection amount
function addNum(element) {
    nummodifier = String(nummodifier) + element.name;
    nummodifier = nummodifier.slice(0, 3); // keep only the first 3 characters for a max of 999
    document.getElementById("itemNum").innerHTML = nummodifier;
}

function clearNum() {
    nummodifier = "";
    document.getElementById("itemNum").innerHTML = nummodifier;
}