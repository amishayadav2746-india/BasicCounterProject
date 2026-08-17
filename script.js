let number = 0;

function add() {
    number++;
    document.getElementById("display").innerText = number;
}

function subtract() {
    number--;
    document.getElementById("display").innerText = number;
}

function reset() {
    number = 0;
    document.getElementById("display").innerText = number;
}