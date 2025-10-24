//! object method:
//! object.key()  - it will return all the key of the given object in aform of array.
//! object.values() - it will return all the values of the given object.
//! object.seal() - if we seal any object then we cannot add the keys but we can modify.
//! object.isSealed() -used to check whether an object is sealed or not.
//! object.freeze() - if we seal any object then we cannot add the key and modify.
//! object.isFrozen()- used check whether an object is freezed or not.
//! object.entries() - convert object into array.(nested array)
//! object.fromEntries()  - convert array into object.
//! Object.

let emp={
    name: "bishnu",
    id: 101,
    job: "devloper",
    address:{
        area : "punjaguatta",
        pincode: 373582
    }
}
let x=Object.keys(emp);
console.log(x);
let y= Object.values(emp);
console.log(y);

Object.seal(emp);
emp.job="developer";   // adding not possible
console.log(emp);

emp.id=103;
console.log(emp);    // modify is possible

delete emp.id;
console.log(emp);   // delete is not possible

console.log(Object.isSealed(emp));
let student={
    name: "basudev",
    id:11,
    course: "fullstack"
}
console.log(Object.isSealed(student));

Object.freeze(student);
student.mobile= 9078459222;   // add not possible
console.log(student);

student.course="testing";   // modify not possible
console.log(student);

delete student.id;     // delete is not possible
console.log(student);

console.log(Object.isFrozen(student));
console.log(Object.isFrozen(emp));

let arr1= Object.entries(student);
console.log(arr1);

let obj2= Object.fromEntries(arr1);
console.log(obj2);

let obj3= Object.fromEntries([["name","bishnu"],["job","devloper"]]);
console.log(obj3);
