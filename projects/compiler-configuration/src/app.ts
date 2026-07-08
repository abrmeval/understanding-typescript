import fs from "node:fs";

fs.writeFileSync("hello.txt", "Hello from Node.js!");
let userNamei: string;
userNamei = "Max";
console.log(userNamei); // Output: Max

function addi(a: number, b = 5): number {
  return a + b;
}