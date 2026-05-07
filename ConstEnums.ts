//=====================Const Enums ======================//

// With as const = KEY and ACTUAL VALUE
//----------------Object
const Roles = {
  AdminKey: "Ivan",
  UserKey: "Tibursyu",
} as const;

//Makukuha yung key ng Roles (AdminKey & UserKey)
type rolesKey = keyof typeof Roles;

//Makukuha yung Actual Value ng Roles("Ivan", "Tibursyu")
type rolesValue = (typeof Roles)[rolesKey];

//Kinukuha yung Value
const rolevalue: rolesValue = "Tibursyu";

//Kinukuha Yung Key
const rolekey: rolesKey = "AdminKey";

//--------------------------Array-------------------------//

const fruits = ["apple", "banana", "orange"] as const;

type Fruit = (typeof fruits)[number];
