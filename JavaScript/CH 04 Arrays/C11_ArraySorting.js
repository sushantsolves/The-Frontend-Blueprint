
/*
====================================================
                 11. ARRAY SORTING
====================================================
*/

let numbers = [40, 10, 100, 5, 20];

// Default sort (converts to strings)
console.log([...numbers].sort());

// Ascending Numeric Sort
console.log([...numbers].sort((a, b) => a - b));

// Descending Numeric Sort
console.log([...numbers].sort((a, b) => b - a));

// reverse() - Mutates original array
let arr = [1, 2, 3, 4];
arr.reverse();

console.log(arr);

// toSorted() - Non-mutating sort
let original = [40, 10, 30, 20];

let sorted = original.toSorted((a, b) => a - b);

console.log(original);
console.log(sorted);

// toReversed() - Non-mutating reverse
let reversed = original.toReversed();

console.log(reversed);
