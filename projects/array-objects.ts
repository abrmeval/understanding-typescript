// Inferred type is string[]
let hobbies = ["Sports", "Cooking"];

//hobbies.push(10); // Error: Argument of type 'number' is not assignable to parameter of type 'string'

let users: (string | number)[];
users = ["Max", 1, "Anna", 2]; // This is valid

// Generic Array Type
let usersv2: Array<string | number>;
usersv2 = ["Max", 1, "Anna", 2]; // This is also valid

// Tuple Type
// First element is a number, second element is a string
let possibleResults: [number, string];
possibleResults = [42, "Success"]; // This is valid

//Object Type
let user: {
  name: string;
  age: number | string;
  hobbies: string[];
  role: {
    description: string;
    id: number;
  };
} = {
  name: "Max",
  age: 30,
  hobbies: ["Sports", "Cooking"],
  role: {
    description: "Admin",
    id: 1,
  },
};

//This type means any non-null or undefined value
let val: {} = "ds";
val = 2;
val = true;
val = { name: "Max" };

//A Record is a data type that lets you define and object with specific keys and value trypes.
// With Vanilla JavaScript, we can have keys as strings, numbers or symbols and values of any type.
// With TypeScript, we can use the Record type to specify the types of keys and values in an object.
let data: Record<string, number | string>;

data = {
  entry1: "Value1",
  entry2: 42,
  //entry3: true, // Error: Type 'boolean' is not assignable to type 'string | number'
};
//Record enforces data to be an object
// data ="";
