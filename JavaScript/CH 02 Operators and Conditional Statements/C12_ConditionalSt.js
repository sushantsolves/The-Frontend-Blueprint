// ============================================================
//              CONDITIONAL STATEMENTS IN JAVASCRIPT
// ============================================================

// Definition:
// Conditional statements are used to execute different blocks
// of code depending on whether a specified condition is true
// or false.

// Types of Conditional Statements:
// 1. if statement
// 2. if-else statement
// 3. if-else-if ladder
// 4. Nested if statement
// 5. switch statement
// 6. Ternary operator (conditional operator)


// ============================================================
// 1. IF STATEMENT
// ============================================================

// Definition:
// The if statement executes a block of code only when the
// given condition is true.

// Syntax:
// if (condition) {
//     // Code to execute
// }

let age = 20;

if (age >= 18) {
    console.log("You are eligible to vote.");
}


// ============================================================
// 2. IF-ELSE STATEMENT
// ============================================================

// Definition:
// The if-else statement executes one block when the condition
// is true and another block when the condition is false.

// Syntax:
// if (condition) {
//     // Executes if true
// } else {
//     // Executes if false
// }

let marks = 35;

if (marks >= 40) {
    console.log("Pass");
} else {
    console.log("Fail");
}


// ============================================================
// 3. IF-ELSE-IF LADDER
// ============================================================

// Definition:
// It checks multiple conditions in sequence.
// The first true condition's block is executed.
// If none is true, the else block executes (if provided).

// Syntax:
// if (condition1) {
//     // Code
// } else if (condition2) {
//     // Code
// } else {
//     // Default code
// }

let score = 85;

if (score >= 90) {
    console.log("Grade A+");
} else if (score >= 80) {
    console.log("Grade A");
} else if (score >= 70) {
    console.log("Grade B");
} else if (score >= 40) {
    console.log("Grade C");
} else {
    console.log("Fail");
}


// ============================================================
// 4. NESTED IF STATEMENT
// ============================================================

// Definition:
// A nested if statement is an if statement placed inside
// another if or else block.

// Syntax:
// if (condition1) {
//     if (condition2) {
//         // Code
//     }
// }

let userAge = 21;
let hasLicense = true;

if (userAge >= 18) {
    if (hasLicense) {
        console.log("You can drive.");
    }
}


// ============================================================
// 5. SWITCH STATEMENT
// ============================================================

// Definition:
// The switch statement selects a code block to execute based
// on the value of an expression.

// Syntax:
// switch (expression) {
//     case value1:
//         // Code
//         break;
//     case value2:
//         // Code
//         break;
//     default:
//         // Default code
// }

// Example:

let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Invalid day");
}

// NOTE:
// break stops execution from continuing into the next case.
// default executes when no case matches.
// switch normally compares case values using strict equality.


// ============================================================
// 6. TERNARY OPERATOR (CONDITIONAL OPERATOR)
// ============================================================

// Definition:
// The ternary operator is a shorthand way to choose between
// two expressions based on a condition.

// Syntax:
// condition ? expressionIfTrue : expressionIfFalse;

let number = 10;

let answer = number % 2 === 0 ? "Even" : "Odd";

console.log(answer); // Even

// NOTE:
// It is an operator, not a conditional statement.
// Use it for simple conditions; use if-else for complex logic.


// ============================================================
// IMPORTANT CONCEPTS
// ============================================================

// 1. Condition:
//    An expression evaluated as truthy or falsy.

// 2. Truthy values:
//    Values treated as true in a condition.
//    Examples: 1, "hello", [], {}.

// 3. Falsy values:
//    Values treated as false in a condition.
//    Examples: false, 0, -0, 0n, "", null, undefined, NaN.

// 4. else:
//    Executes when the preceding if condition is false.

// 5. else if:
//    Checks another condition when the previous condition is false.

// 6. break:
//    Exits a switch case or a loop.

// 7. default:
//    Provides a fallback case in a switch statement.


// ============================================================
// BEST PRACTICES
// ============================================================

// 1. Use === instead of == for predictable comparisons.
// 2. Use curly braces {} to improve readability.
// 3. Avoid deeply nested if statements when possible.
// 4. Use switch for multiple fixed-value comparisons.
// 5. Use the ternary operator only for simple expressions.
// 6. Order if-else-if conditions carefully because the first
//    matching condition is executed.