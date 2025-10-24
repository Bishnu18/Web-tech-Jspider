//! Arrow function 
//! Arrow function doesn't have function name and function keyword.
//! it is having very easy and simple syntex.
//! Arrow function is introduced in ES-6 version.
//! To call arrow function, we have to store in variable.
//! using that variable, we can call arrow function.
//* syntex:- ()=>{}
//! if we have zero parameter the , instead of () we can use _.     
//* _=>{}
//! if we have one parameter  ,() are optional
//* a=>{}
//! if tere is only return statement, return keyword and {} are optional. 
//* a=>a 

let arrfun1=()=>{
    console.log("arr fun is excuted");
}
arrfun1();
console.log(arrfun1);
console.log(typeof arrfun1);

let demo = a=>{
    console.log(a);
}
demo(10);
demo("hello");
console.log(demo);
console.log(typeof demo);

// let a=a=>{
//     return a;
// }
// console.log(a(10));

let a=a=>a;
console.log(a(10));


