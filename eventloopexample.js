console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => console.log("C"));

setImmediate(() => console.log("D"));

console.log("E");

//setTimeout,Promise.resolve and setImmediate are all asynchronous code.Synchronous code ieconsole.log("A")
//and console.log("E") run first.the order of the asynchronous code output is promise.resolve(),setTimeout()
//and setImmediate() so the output comes as
//A
//E
//C
//B
//D

// Execution Flow
// Synchronous code runs first (call stack):
// console.log("A") → prints A
// console.log("E") → prints E
// Microtasks (Promises) run next before any other async callbacks:
// Promise.resolve().then(...) → prints C
// Timers phase (macrotasks like setTimeout):
// setTimeout(..., 0) → prints B
// Check phase (setImmediate):
// setImmediate(...) → prints D