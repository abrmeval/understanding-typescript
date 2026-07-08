//Optional values
//We can defined optional parameters by addin the "?" next to the parameter name
// It is infered that the parameter will be string but also undefined, so that is why we should validate that
// This does not mean that could accept null types, but yes we can pass a undefined type

//In C# this operator works differentlty, so that it indicates that a prop or field could be null but doesn't mean that is optional, we should stiil specify a null if needed
function generateError(msg?: string) {
  throw new Error(msg);
}

generateError();

// We can also defined optional properties too
type Users = {
  name: string;
  age: number;
  role?: "admin" | "guest";
};

//Nullish Coalescing
let input = null;
// Lets rememeber that this operator in JavaScript will evaluated if the input variable is not null or undefined 
// whereas the || operator will evaluate if the input variable is not falsy (false, undefined, null, '', 0)
const didProvideInput = input ?? false;
