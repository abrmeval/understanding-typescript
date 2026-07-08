// TypeScript Basics

//Declare variables with types
let userName: string;
let age: number;
let isStudent: boolean;
let score: number = 95.5; // Example of a number with a decimal point
//...

userName = "Max";
age = 30;
isStudent = true;

function add(a: number, b = 5): number {
  return a + b;
}

add(10); // Returns 15, since b defaults to 5
//add("10", 5); // Error: Argument of type 'string' is not assignable to parameter of type 'number'

// Type Inference and Any Type
let result: any = 23;
result = "Now I'm a string!";
console.log(result); // Output: Now I'm a string!

// Union Types
let r : string | number = "Hello";
r = 42; // This is also valid