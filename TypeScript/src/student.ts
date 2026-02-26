class Student{
    name:string;
    roll_no: number;

    constructor(name:string,roll:number){
        this.name=name;
        this.roll_no=roll;
    }

    details(sememster:string):string{
        return `${this.name}, from ${sememster} sementer`;
    }

}

let student=new Student("yash",42);

console.log(student.details("4th"));
