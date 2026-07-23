

//interface with Objects
interface User {
    name: string,
    EmpCode: string,
    salary?: number,   //? means this is optional
    isEmp: boolean,
    city: string,
    createEmp(): void
}

let u1: User = {
    name: 'Sandeep',
    EmpCode: 'SD',
    isEmp: true,
    city: 'london',
    createEmp() {
        console.log(this.name);
    }
}

console.log(u1);
console.log(u1.name);//sandeep
u1.createEmp();//sandeep

function objec(us:User){
    console.log(us.EmpCode, us.name, us.city);
}
objec(u1);