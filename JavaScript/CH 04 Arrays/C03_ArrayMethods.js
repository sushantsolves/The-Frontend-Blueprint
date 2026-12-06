
/*
====================================================
                03. ARRAY METHODS
====================================================
*/

let arr = [10, 20, 30, 40, 50];

// length
console.log(arr.length);

// Convert Array to String
console.log(arr.toString());
console.log(arr.join(" - "));

// Check Array
console.log(Array.isArray(arr));

// Create Array from iterable
console.log(Array.from("HELLO"));

// Create Array using of()
console.log(Array.of(10, 20, 30));

// Fill Array
let filled = [1, 2, 3, 4];
filled.fill(0, 1, 3);

console.log(filled); // [1, 0, 0, 4]

// Copy Part of Array
let copied = [1, 2, 3, 4, 5];
copied.copyWithin(0, 3);

console.log(copied);





//concat() - Merges arrays
//shift() - Removes first element
//unshift() - Adds element to the beginning
//pop() - Removes last element
//push() - Adds element to the end
