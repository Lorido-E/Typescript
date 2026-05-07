//=================== Pick ===================//
// Pick only works on object types, not unions.

type User25 = {
  name: string;
  age: number;
  location: string;
};
// : → forces a type
// : → "Make this value this type"

//satisfies → checks a type (but keeps original value types)
//satisfies → "Make sure this value fits this type"

const assignUser = {
  name: "Erds",
  age: 25,
  location: "Gapan",
} satisfies User25;

type GetKey = keyof typeof assignUser;
type getVal = (typeof assignUser)[GetKey];

type userPick = Pick<User25, "location">;

/*
    typeof → gets the type of a value (object)
    keyof → gets the keys of a type
*/

/*
    👉 Step 1: typeof User

    This becomes the object type:

    name: string
    age: number
    location: string

    👉 Step 2: keyof typeof User

    This becomes:

    "name" | "age" | "location"

    So now TypeScript treats the keys as a union of strings.

    Final:

    type UserKeys = keyof typeof User

    Now UserKeys is:

       * "name"
       * "age"
       * "location"
*/
