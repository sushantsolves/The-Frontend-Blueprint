
/*
====================================================
              08. ARRAY DESTRUCTURING
====================================================
*/

let fruits = ["Apple", "Mango", "Banana"];

// Basic Destructuring
let [a, b, c] = fruits;

console.log(a, b, c);

// Skipping Elements
let [first, , third] = fruits;

console.log(first, third);

// Default Values
let [x, y, z, w = "Orange"] = fruits;

console.log(w);

// Swapping Variables
let num1 = 10;
let num2 = 20;

[num1, num2] = [num2, num1];

console.log(num1, num2);

// Nested Destructuring
let nested = [10, [20, 30]];

let [p, [q, r]] = nested;

console.log(p, q, r);
