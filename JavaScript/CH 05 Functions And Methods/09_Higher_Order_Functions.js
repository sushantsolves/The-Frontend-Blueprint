
/*
====================================================
             09. HIGHER-ORDER FUNCTIONS
====================================================

A Higher-Order Function:
1. Takes another function as an argument OR
2. Returns another function.
*/

function operation(a, b, callback) {
    return callback(a, b);
}

const add = (a, b) => a + b;
const multiply = (a, b) => a * b;

console.log(operation(5, 3, add));
console.log(operation(5, 3, multiply));

// Function Returning Another Function
function multiplier(factor) {
    return function(num) {
        return num * factor;
    };
}

const double = multiplier(2);

console.log(double(10)); // 20

// Array methods like map(), filter(), reduce()
// are common higher-order functions.
