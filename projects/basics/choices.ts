// By default as C# enums, TypeScript enums are numeric, starting at 0
enum Role {
  Admin = 1,
  User,
  Guest,
}

// An enum can also have string values
enum Role2 {
  Admin = "Admin",
  User = "User",
  Guest = "Guest",
}

// let userRole: Role = 0; // This is valid, as Admin is 0
let userRole: Role = Role.Admin; // This is more readable and less error-prone

//Literal Types
// Herewe are saying that userRole2 can only be the string 'admin', and nothing else
let userRole2: 'admin' = 'admin';

// Literal types can also be used with union types to allow multiple specific string values
// This means userRole3 can only be one of these three string values
let userRole3: 'admin' | 'user' | 'guest'; 

//Literal types with union types and tuples
let results: [1 | 2 ,  3 | 4 ];
results = [1,4]; // This is valid

//We can define a type alias for custom types, including literal types and union types
type RoleType = 'admin' | 'user' | 'guest';

type UserType = {
  name: string;
  role: RoleType;
};

