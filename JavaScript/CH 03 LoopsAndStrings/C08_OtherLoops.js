 // ============================================================
 // 9. NESTED LOOPS
 // ============================================================

 // Definition:
 // A nested loop is a loop placed inside another loop.

 // Example:

 for (let i = 1; i <= 3; i++) {
     for (let j = 1; j <= 2; j++) {
         console.log("i =", i, "j =", j);
     }
 }

 // NOTE:
 // The inner loop completes all its iterations for every
 // iteration of the outer loop.


 // ============================================================
 // 10. INFINITE LOOP
 // ============================================================

 // Definition:
 // An infinite loop is a loop that never terminates because
 // its condition never becomes false.

 // Example (DO NOT RUN UNLESS INTENDED):
 //
 // while (true) {
 //     console.log("Infinite loop");
 // }

 // Common cause:
 // Forgetting to update the loop variable.


 // ============================================================
 // IMPORTANT LOOP CONCEPTS
 // ============================================================

 // 1. Iteration:
 //    One complete execution of a loop body.

 // 2. Initialization:
 //    Setting the starting value of a loop variable.

 // 3. Condition:
 //    An expression that determines whether the loop continues.

 // 4. Update:
 //    Changing the loop variable after an iteration.

 // 5. Entry-controlled loop:
 //    Checks the condition before executing the body.
 //    Examples: for, while.

 // 6. Exit-controlled loop:
 //    Checks the condition after executing the body.
 //    Example: do-while.

 // 7. Loop control statements:
 //    break terminates a loop; continue skips the current iteration.


 // ============================================================
 // QUICK COMPARISON
 // ============================================================

 // for:
 // Best when the number of iterations or loop progression is known.

 // while:
 // Best when repetition depends on a condition.

 // do-while:
 // Best when the code must execute at least once.

 // for...in:
 // Best for iterating over object property keys.

 // for...of:
 // Best for iterating over iterable values.

 // forEach():
 // Best for performing an action on each array element.
