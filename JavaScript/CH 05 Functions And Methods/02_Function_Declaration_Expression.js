
/*
====================================================
       02. FUNCTION DECLARATION & EXPRESSION
====================================================
*/

// 1. Function Declaration
function add(a, b) {
    return a + b;
}

console.log(add(10, 20));

// Function declarations are hoisted.

// 2. Function Expression
const subtract = function(a, b) {
    return a - b;
};

console.log(subtract(20, 10));

// Function expressions are not usable
// before initialization.

// 3. Named Function Expression
const multiply = function calculate(a, b) {
    return a * b;
};

console.log(multiply(5, 4));
