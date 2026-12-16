
/*
====================================================
             13. ADVANCED ARRAY CONCEPTS
====================================================
*/

// 1. Array.isArray()
console.log(Array.isArray([1, 2, 3]));

// 2. Empty Array
let arr = [];

// 3. Sparse Array
let sparse = [10, , 30];

console.log(sparse.length); // 3

// 4. Array with Objects
let students = [
    { name: "Aman", marks: 85 },
    { name: "Ravi", marks: 90 },
    { name: "Neha", marks: 75 }
];

// Filter Students
let toppers = students.filter(student => student.marks >= 80);

console.log(toppers);

// Sort Objects
let sortedStudents = [...students].sort(
    (a, b) => b.marks - a.marks
);

console.log(sortedStudents);

// 5. Array.from() with mapping
let squares = Array.from({ length: 5 }, (_, i) => (i + 1) ** 2);

console.log(squares);

// 6. Non-mutating methods
// map(), filter(), slice(), concat()
// toSorted(), toReversed(), toSpliced()

// 7. Mutating methods
// push(), pop(), shift(), unshift()
// splice(), sort(), reverse(), fill()
