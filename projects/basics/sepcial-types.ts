// Null type
// We say this variable can only be assigned a null value and nothing else
let a: null;
a = null;

//Error, only null values can be assigned
// a = "Hello";

//Null with union types
let b: null | string;
b = null;
b = "Hello";

//undefined type
let c: undefined | string;
