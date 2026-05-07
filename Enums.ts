//Value sya
enum Role {
  Admin = "admin",
  User = "user",
}

// Real World example project
//Tinatanggap sya as a type ( : Role)
const adminRole: Role = Role.User;

// Define enum
enum UserRole {
  ADMIN = "ADMIN",
  USER = "USER",
  GUEST = "GUEST",
}

// Function using enum
function getDashboardAccess(role: UserRole) {
  if (role === UserRole.ADMIN) {
    return "Full access";
  }

  if (role === UserRole.USER) {
    return "Limited access";
  }

  return "Read-only access";
}

// Usage
const currentUserRole: UserRole = UserRole.ADMIN;

console.log(getDashboardAccess(currentUserRole));
