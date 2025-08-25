let greetings: string = "Hello, How are you?";
console.log(greetings);

interface Obj {
  name: string;
  age: number;
}

const obj: Obj = {
  name: "Uday",
  age: 21,
};
console.log(obj);

interface Obj1 extends Obj {
  email: string;
  phone?: string;
}

const obj1: Obj1 = {
  name: "Uv",
  age: 22,
  email: "uv@gmail.com",
};
console.log(obj1);

class Abc {
  name: string;
  email: string;

  constructor(name: string, email: string) {
    this.name = name;
    this.email = email;
  }

  // write = (): void => {
  //     console.log("xxxxxxxxxxxxxxxxxxxxxxxx");
  // }

  write = function (): void {
    console.log("aaaaaaaaaaaa");
  };

  // write = function def (): void {
  //     console.log("aaaaaaaaaaaa");
  // }

  // write(): void {
  //     console.log("bbbbbbbbbbbbbbbb");
  // }
}

const abc = new Abc("abc", "abc@gmail.com");
abc.write();

const tupple1: [string, number, string?] = ["tupple1", 22];
console.log(tupple1);
console.log(tupple1[0]);

// class Employee {
//   ename: string;
//   esalary: string;

//   constructor(ename: string, esalary: string) {
//     this.ename = ename;
//     this.esalary = esalary;
//   }

//   EmployeeFn(ename: string, esalary: string) {
//     this.ename = ename;
//     this.esalary = esalary;
//   }
// }

function display(obj: { name: string, age: number }): void {
    console.log(`Name: ${obj.name} -::- Age: ${obj.age}`);
}

function display1(obj1: Obj1): void {
    console.log(`Name: ${obj.name} -::- Age: ${obj.age} -::- Email: ${obj1.email}`);
}

display(obj);
display1(obj1);

type newType = number | string;
const ghi: newType = 15;

function pow(base: number, power = 1) : number {
    return Math.pow(base, power)
}

console.log(pow(7));
console.log(pow(7, 2));

// class Person {
//     private _name: string;

//     constructor(name: string) {
//         this._name = name;
//     }

//     get name(): string {
//         return this._name;
//     }

//     set name(newName: string) {
//         this._name = newName;
//     }
// }

// const p = new Person("Uday Varmora");
// console.log((p.name));
// p.name = "Yashrajsinh Jadeja";
// console.log((p.name));

class Person {
  constructor(private firstName: string, private lastName: string) {
    this.firstName = firstName;
    this.lastName = lastName;
  }

  getName(): string {
    return `I am ${this.firstName} ${this.lastName}.`
  }
}

class Employee extends Person {
  constructor(firstName: string, lastName: string, private jobTitle: string) {
    super(firstName, lastName)
    // this.jobTitle = jobTitle;
  }

  displayInfo = (): void => {
    console.log(super.getName());
    console.log(`My job title is ${this.jobTitle}.`);
  }
}

const emp = new Employee("Abc", "Patel", "Full Stack Developer");
emp.displayInfo();

function getArray<Type> (array: Type[]) {
  return array;
}

console.log(getArray<String>(['Uday', 'Yashraj', 'Jayraj']));
console.log(getArray<number>([1,2,3]));

function getInfo<T, V> (name: T, age: V) {
  return `My name is ${name}. My Age is ${age}.`
}

console.log(getInfo<string, number>("Uday", 22));
console.log(getInfo("Uday", 22));

interface props<Type> {
  names: Type[],
  age: number,
}

const obj2: props<string> = {
  names: ["Uday", "Jayraj", "Yashraj"],
  age: 22
}
console.log("obj2: ", obj2);

interface props1<T extends { id: number }> {
  data: T[]
}

interface objectProps {
  id: number,
  age: number,
  name: string
}

const obj3: props1<objectProps> = {
  data: [
    {
      id: 101,
      age: 25,
      name: "abc def"
    },
    {
      id: 102,
      age: 24,
      name: "def ghi"
    }
  ]
}
console.log("obj3: ", obj3);

const arr1 = [1,2,3];
const copyArray = [...arr1];
console.log("copyArray: ", copyArray);

interface User {
  id: number,
  name: string
}

function assertUser(user: unknown): asserts user is User {
  if(typeof user !== "object" || user === null) {
    throw new Error("Not a valid user object");
  } else if(!("id" in user) || typeof (user as any).id !== "number") {
    throw new Error("User obj don't have id number.");
  } else if(!("name" in user) || typeof (user as any).name !== "string") {
    throw new Error("User obj don't have name string.");
  }
}

const obj4: unknown = { id: 501, name: "502" };
assertUser(obj4);

function isUser(user: unknown): user is User {
  return typeof user === "object" && user !== null && "id" in user && "name" in user;
}

function assertUserArray<T>(arr: unknown, arrItem: (item: unknown) => asserts item is T): asserts arr is T[] {
  if(!Array.isArray(arr)) {
    throw new Error("Expected an array!")
  }

  arr.forEach(arrItem);
}

function assertUserItem(item: unknown): asserts item is User {
  if(!isUser(item)) {
    throw new Error("Invalid User!");
  }

  console.log("is User!");
}

const data: unknown = [{ id: 503, name: "Uday Varmora" }, { id: 504, name: "Yashrajsinh Jadeja" }];
assertUserArray(data, assertUserItem);
console.log(data[0].name);

const myPromiseFunction = (): Promise<string> => {
  return new Promise<string>((resolve, reject) => {
    setTimeout(() => {
      const success = true;

      if(success) {
        // resolve(123) // gives type error
        resolve(`Promise Resolved!`)
      } else {
        reject(new Error(`Promise Rejected`))
      }
    }, 2000)
  })
}

myPromiseFunction().then(result => console.log(result))
                    .catch(err => console.error(err));

interface User {
  id: number,
  name: string,
  employeeId: number,
}

const fetchPractice = async (): Promise<User[]> => {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users`)

    if(!response.ok) {
      throw new Error(`Failed to  fetch users`)
    }

    const data: User[] = await response.json();
    // console.log(data);
    return data;
  } catch (error) {
    throw error;
  }
}

// fetchPractice();

// ;(async () => {
//   try {
//     const data = await fetchPractice()
//     console.log("data: ", data);
//   } catch (error) {
//     throw error;
//   }
// })()

interface Person1 {
  name: string,
  age: number
}

type PersonKeys = keyof Person1;

function getPropertyType<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const person1: Person1 = { name: "abc", age: 18 };

console.log("--------", getPropertyType(person1, "name"));

//redirection
// command > output_file - it saves the output of command in file
// command >> output_file - it append the output of command in existing file
// command 2> error_file - it saves error message of command in error file

// for piping in linux commands use (|)

