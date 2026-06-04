// Functions in TypeScript can have typed parameters and return types.
//  This helps catch errors at compile time and makes the code more readable.
function add(a: number, b: number): number {
  return a + b;
}

// The void type is used for functions that do not return a value.
function log(message: string): void {
  console.log(message);
}

// The never type is used for functions that never return, such as those that always throw an error or have an infinite loop.
function logError(error: string): never {
  throw new Error(error);
}
