//! SIF/IIFE
//! function calling itself is known as self invoking function.
//! it excuted only once 
//! Syntex : 
//* ()()
//! we cannot store the sif in avariable.
//! it is used to avoid global namespace pollutionb.
//! while writing sif, the privious line of code must terminated with;
console.log("dohgs");
(function named(a){
    console.log("first");
    console.log(a);
})(10)

console.log("object");
let anyfun =(function(a){
    console.log("anonymous function executed");
    console.log(a);
})(20)

((a)=>{
    console.log("arrow function executed");
    console.log(a)
})(30)

