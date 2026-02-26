class Student {
    constructor(name, roll) {
        this.name = name;
        this.roll_no = roll;
    }
    details(sememster) {
        return `${this.name}, from ${sememster} sementer`;
    }
}
let student = new Student("yash", 42);
console.log(student.details("4th"));
export {};
