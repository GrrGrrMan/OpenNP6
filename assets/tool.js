//Main JavaScript file for the tool

//Global variables
let nummodifier = "1"; //selection amount

function checkPut() {
    console.log(nummodifier);
}

function addNum(element) {
    nummodifier = nummodifier.value + element.value;
    checkPut();
}