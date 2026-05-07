//=================== Type  =====================//
/*
 * A way to create a new name for a type
 * Can be used to define complex types or to give a more meaningful name to a type
 * Can be used with primitive types, union types, intersection types, etc.
 */

//Primitive type 
type Name = string;
type Age = number;

//Object type
type Personz = {
  name: Name;
  age: Age;
};

//Intersection type
// Extending a type using intersection types
type Admin = Personz & {
  role: "admin";
};

/*
You are telling TypeScript:
 Trust me, this object is an Admin
 {} as Admin is a type assertion
 It bypasses type checking (not safe in real apps)
*/
const admin1: Admin = {} as Admin;
admin1.



