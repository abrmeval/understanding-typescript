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
