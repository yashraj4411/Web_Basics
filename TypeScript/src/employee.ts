export class Employee {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
}

export class Manager extends Employee {
  department: string;

  constructor(name:string,department:string){
    super(name);
    this.department=department;
  }
}

let man=new Manager("Yash","Developer");

console.log(man.department);
