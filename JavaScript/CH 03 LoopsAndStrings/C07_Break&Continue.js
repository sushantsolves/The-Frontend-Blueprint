// ============================================================
 // 7. BREAK STATEMENT
 // ============================================================

 // Definition:
 // break terminates the nearest enclosing loop or switch statement.

 // Example:

 for (let i = 1; i <= 10; i++) {
     if (i === 5) {
         break;
     }

     console.log(i);
 }

 // Output: 1 2 3 4


 // ============================================================
 // 8. CONTINUE STATEMENT
 // ============================================================

 // Definition:
 // continue skips the remaining statements in the current
 // iteration and moves to the next iteration.

 // Example:

 for (let i = 1; i <= 5; i++) {
     if (i === 3) {
         continue;
     }

     console.log(i);
 }

 // Output: 1 2 4 5
