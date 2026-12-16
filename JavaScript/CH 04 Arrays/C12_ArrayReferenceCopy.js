
/*
====================================================
            12. ARRAY REFERENCE AND COPY
====================================================
*/

// Arrays are reference types.

let arr1 = [10, 20, 30];

let arr2 = arr1;

arr2[0] = 100;

console.log(arr1); // [100, 20, 30]

// Shallow Copy using Spread
let original = [10, 20, 30];

let copy1 = [...original];

// Shallow Copy using slice()
let copy2 = original.slice();

// Shallow Copy using Array.from()
let copy3 = Array.from(original);

// Deep Copy (for structured-cloneable values)
let deepCopy = structuredClone(original);

// IMPORTANT:
// Shallow copy does not independently copy nested objects.

let nested = [[1, 2], [3, 4]];

let shallow = [...nested];

shallow[0][0] = 99;

console.log(nested); // Nested value also changes.
