
/*
====================================================
                05. SEARCHING ARRAYS
====================================================
*/

let arr = [10, 20, 30, 40, 20];

// indexOf()
console.log(arr.indexOf(20));      // 1

// lastIndexOf()
console.log(arr.lastIndexOf(20));  // 4

// includes()
console.log(arr.includes(30));     // true

// find()
console.log(arr.find(num => num > 25)); // 30

// findIndex()
console.log(arr.findIndex(num => num > 25)); // 2

// findLast()
console.log(arr.findLast(num => num > 25)); // 20

// findLastIndex()
console.log(arr.findLastIndex(num => num > 25)); // 4

// some() - At least one element
console.log(arr.some(num => num > 35)); // true

// every() - All elements
console.log(arr.every(num => num > 5)); // true
