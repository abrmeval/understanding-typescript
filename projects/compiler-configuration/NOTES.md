# Notes
## Compile a single file
```bash
tsc app.ts
```
## Compile a project (with tsconfig.json)
```bash
tsc
``` 

## To watch for changes and recompile automatically
```bash
tsc -w
```
```bash
tsc --watch
```
## Installing Type Packages
When using fs from Node.js, eventhough it is built-in in Node.js, they are not built-in into TypeScript.
In a JavaScript perspective, you can use fs without installing anything. (Only Node.js is required to run the code)

```bash
npm i --save-dev @types/node
```
or with pnpm

```bash
pnpm add --save-dev @types/node
```
Then configure the tsconfig.json file to include the types property with "node" as its value. This will allow TypeScript to recognize the Node.js types and provide type checking and autocompletion for Node.js built-in modules like fs.

```json
{
  "compilerOptions": {
    "types": ["node"]
  }
}
``` 
Now you can use fs in your TypeScript code without any issues. TypeScript will recognize the types and provide type checking and autocompletion for the fs module.