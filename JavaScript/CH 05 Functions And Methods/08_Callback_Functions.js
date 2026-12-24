
/*
====================================================
               08. CALLBACK FUNCTIONS
====================================================

A callback is a function passed as an argument
to another function.
*/

function greet(name, callback) {
    console.log("Hello " + name);

    callback();
}

function welcome() {
    console.log("Welcome to JavaScript!");
}

greet("Sushant", welcome);

// Callback using Arrow Function
function calculate(a, b, callback) {
    return callback(a, b);
}

let result = calculate(10, 5, (x, y) => x + y);

console.log(result);

// Common Examples:
// setTimeout()
// setInterval()
// forEach()
// addEventListener()
