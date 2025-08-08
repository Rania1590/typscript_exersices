export class User {
  username: string;
  password: string;
  age: number;
  isActive = true;
  email: string;
  readonly role = "user";
  constructor(username: string, password: string, age: number, email: string) {
    this.username = username;
    this.password = password;
    this.age = age;
    this.email = email;

    console.log(
      `Vytvoren uzivatel: ${this.username} ve veku ${this.age}, aktivovan: ${this.isActive}`
    );
  }
  getUsername(): string {
    return this.username;
  }
  getEmail(): string {
    return this.email;
  }

  logUser(): void {
    console.log(
      `Uživatel: ${this.username} ve věku ${this.age}, aktivován: ${this.isActive} a ma email: ${this.email}`
    );
  }

  setAge(newAge: number): void {
    console.log(
      `Změna věku uživatele ${this.username} z ${this.age} na ${newAge}`
    );
    this.age = newAge;
  }
}
