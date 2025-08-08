import { User } from "./users.ts";

const adminUser = new User("Admin", "Hello", 32, "email@exampl.com");
console.log(adminUser.getUsername);
adminUser.setAge(55);
adminUser.logUser();
console.log(adminUser.getEmail());
