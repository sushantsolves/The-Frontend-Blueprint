
/*
====================================================
              01. ARRAY BASICS
====================================================

- Array stores multiple values in one variable.
- Arrays are ordered collections.
- Indexing starts from 0.
- Arrays are dynamic in size.
- Arrays can store different data types.
- Arrays are objects in JavaScript.
*/

// Creating Arrays

let arr1 = [10, 20, 30, 40];
let arr2 = ["Java", "Python", "JavaScript"];
let arr3 = [10, "Hello", true, null];

// Using Array Constructor
let arr4 = new Array(10, 20, 30);

// Empty Array
let arr5 = [];

console.log(arr1);
console.log(arr4);

// Checking Array
console.log(Array.isArray(arr1)); // true
console.log(typeof arr1);         // object

// Array Length
console.log(arr1.length); // 4

// Updating Elements
arr1[1] = 50;

console.log(arr1);

// Arrays are mutable (can be modified).
