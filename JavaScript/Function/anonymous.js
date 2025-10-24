//! ananoynous function
//! A function without any name is know as anonymous function.
//! To call anonymous function, we have to store it in a variable.
//! using that variable, we can call the anonymous function

//* var/let/const variableName = function (){
//* set of instruction
//* return value
//* }

//? function witt parameter with return statement
let multi =function(a,b){
    return a*b;
}
 let multi1= multi(10,20);
 console.log(multi1);

 //? function with parameter without return 
 let sum= function(num1,num2){
    console.log(num1+num2);
 }
   sum(10,20);

//? function without parameter with
