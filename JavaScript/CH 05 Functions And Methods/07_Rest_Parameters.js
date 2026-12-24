
/*
====================================================
                 07. REST PARAMETERS
====================================================

- Rest parameter collects multiple arguments.
- Represented using ...
- Must be the last parameter.
*/

function sum(...numbers) {
    let total = 0;

    for (let num of numbers) {
        total += num;
    }

    return total;
}

console.log(sum(10, 20));
console.log(sum(10, 20, 30, 40));

// Rest with Normal Parameters
function display(first, ...remaining) {
    console.log(first);
    console.log(remaining);
}

display(10, 20, 30, 40);
