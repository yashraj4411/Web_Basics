export class Employee {
    constructor(name) {
        this.name = name;
    }
}
export class Manager extends Employee {
    constructor(name, department) {
        super(name);
        this.department = department;
    }
}
let man = new Manager("Yash", "Developer");
console.log(man.department);
