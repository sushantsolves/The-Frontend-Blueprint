
/*
====================================================
            10. MULTIDIMENSIONAL ARRAYS
====================================================
*/

// 2D Array
let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

// Access Elements
console.log(matrix[0][0]); // 1
console.log(matrix[1][2]); // 6

// Iterate 2D Array
for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
        console.log(matrix[i][j]);
    }
}

// 3D Array
let cube = [
    [
        [1, 2],
        [3, 4]
    ],
    [
        [5, 6],
        [7, 8]
    ]
];

console.log(cube[1][0][1]); // 6
