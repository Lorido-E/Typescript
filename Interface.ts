//================== Interface =====================//
/*
 * Similar to type but with some differences:
 * - Can be extended (inheritance)
 * - Can be implemented by classes
 * - Cannot use union types or intersection types
 * - Laging Object type ang interface
 */
interface IPersonz {
  name: string;
  age: number;
}

const person2: IPersonz = {
  name: "Jane",
  age: 25,
};

// Extend using interface.
interface IAdmin extends IPersonz {
  admin: "admin";
}

const admin2: IAdmin = {} as IAdmin;
