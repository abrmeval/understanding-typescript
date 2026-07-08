// Inferred null & A First Look At Type Narrowing
const inputEl = document.getElementById("user-name");

if(!inputEl)
    throw new Error("Element not found");

console.log(inputEl.value);

// Forced Not Null like C#
 // Also we can use the ? mark to indicate a value can be null
 const inputEl2 = document.getElementById("user-name")!;
 console.log(inputEl2.value);


 //Type casting
 // We use the as keyword for that
  const inputEl3 = document.getElementById("user-name") as HTMLInputElement | null;
 console.log(inputEl3?.value);
