//======================== Record  ========================//

//Ginagamit helper function / Pwedeng gamitin to reuse some functionality na paulit ulit (Repetitive task)

// Record
/*
    Key = property name (string) → any property name is allowed
    Value = number | string → each value must be either a string or a number
*/
type SomeRecord = Record<string, number | string>;

// Explicit typing
// You are forcing TypeScript to treat myRecord as SomeRecord
const myRecord: SomeRecord = {
  //What are the keys?
  //The keys are the property names inside the object
  //key (name, age, city, zip)
  name: "Erds",
  age: 123,
  city: "Gapan",
  zip: 3105,
};

// Implicit typing
// TypeScript infers the type automatically based on the object structure
const myRecord2 = {
  name: "Erds",
  age: 123,
  city: "Gapan",
  zip: 3105,
};
