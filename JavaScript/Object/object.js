// it is a real world entity which have its own states and behaviour 
// states are properties and behaviour is fuctionality 
// object are used to store the data in key and value pair 
// we can create n no of keys in an object 
// we can create obj in different ways 

//  direct literals

// var/let / const identifier ={
//                   key1 : value1
//                   key2 : value2                             
//                     }




let car = {
    color:"red",
    price : "1000000"
}

// access the keys

// dot operator 
console.log(car);
console.log( car.color);
console.log(car.price);
console.log(car.milege);

// subscript operator

console.log(car["color"]);
console.log(car["price"]);
console.log(car["milege"]);
// add the keys 

//! objname.key= value;

car.milege = 10;
  console.log(car);


  car.spec = {
    fuel: "petrol",
    seatingCapacity:7
  }

console.log(car);


// modify the keys

//! objname.keyname = value

car . color ="blue";
console.log(car);

car.price=200000;
console.log(car);


//! delete the keys
// delete objname.keyname
delete car.price;
console.log(car);








let p1 = {
    name : "john"
}
let p2=p1;
console.log(p1 === p2);



person = {
  name: "john",
  age: 18,
  address:"punjagutta"
}
console.log(person.name);


person = {
  name: "john",
  age: 18,
  address:{
   area: "punjagutta",
   pincode: 987650
}
}
console.log(person.address.area);

person = {
  name: "john",
  age: 18,
  address:{
   area: "punjagutta",
   pincode:{
    old: 987650,
   new: 5444444
}
}
}

console.log(person.age);

person = {
  name: "john",
  age: 18,
  address:{
   area:()=>{
    console.log("address is punjagutta");   
}
}
}
console.log(person.address.area());
person.address.area();
person.address.area=(landmark)=>{
  console.log(`landmark is ${landmark}`);
}

person.address.area("Shanbhag hotel");



//? 2-by using construtor function 


function Car(brand, price) {
    this.brand = brand;
    this.price = price;
}
let car1 = new Car("BMW", 6500000);
console.log(car1);
let car2 = new Car("Benz", 2800000);
console.log(car2);


class Qspider {
    constructor(course, fees) {
        this.course = course;
        this.fees = fees; // this.price =fees ; here we can change
    }
}
let jsp1= new Qspider("fullstack", 30000);
let jsp2= new Qspider("devops", 25000);
console.log(jsp1);
console.log(jsp2);

//? by using object
let obj1= new Object();
console.log(obj1);
obj1.name="Bishnu";
console.log(obj1);

//? 4th way
let obj2=object();
