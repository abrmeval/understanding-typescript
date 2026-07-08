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

//Function type
// A general Function type indicating this is a function
function performJob(cb: Function) {
  cb();
}

//Function as a type, we define a function as type so that we speccify the parameter types and return types
// This is a more specific way to define functions
function performJob2(cb: (m: string) => void) {
  cb("Hello");
}

type User = {
  name: string;
  age: number;
  greet: () => string;// Function as Type
};

let user1: User = {
  name: "Max",
  age: 39,
  greet() {
    console.log("Hello");
    return this.name;
  },
};
