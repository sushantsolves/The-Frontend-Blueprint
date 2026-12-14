
/*
====================================================
           09. SPREAD AND REST OPERATORS
====================================================

Spread (...) expands elements.
Rest (...) collects elements.
*/

// SPREAD OPERATOR

let arr1 = [10, 20, 30];

// Copy Array
let arr2 = [...arr1];

// Merge Arrays
let arr3 = [...arr1, 40, 50];

// Pass Array Elements as Arguments
function add(a, b, c) {
    return a + b + c;
}

console.log(add(...arr1));

// REST OPERATOR

function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(10, 20, 30, 40));

// Rest in Destructuring
let [first, ...remaining] = [10, 20, 30, 40];

console.log(first);
console.log(remaining);
