//! function : set of instruction / block of code used to perform a specific task and an action.
//! Advantages of function is code reusabilty
//! Types of function like
//! Named/general/normal/function declaration
//! Anonymous function 
//! arrow Function
//! function Expression
//! first class function
//! SIF ( self invoking function)/ IIFE(immediadtly invoking fun expression)
//! callback function
//! HOF(higher order function)
//! nested function
//! Generator Function


//! Named/general/normal/function declaration
//? Syntex :
//? function funName(parametter){
//? .....
//? return value
//? }
//? funname(argument);

//* parameter - variable which are declared in the function declaration.
//* To declare we no need to mention any datatype or keywords(var,let,const)
//* we can take n no of parameter
//* it can store any type of value in it
//* its default value is undefined
//* it is not mendetoty to have parameter inside function
//* Parameter have local scope ( can be accessed only inside the function).


//* argument- values which are passed from the function calling statement
//* we can take n no of argument. (extra argument are ignored)
//* we can pass any type of args.
//* it is not mandatory.(argument are optional)


//* Return statement- used to return a value back to the function calling statement.
//* its function can be return any type of value in it .
//* return keyword will stop the execution of function.
//* return statement must be the last statement in side the function block.
//* After return statement if we write any code it will no get excuted.
//* if we dont write return statement then it will be add implicity and returns undefined.

//* NOTE :-
//*  without calling the function it will not be executed.
//* we can call n no. of times.
//? function with parameter and with return statement.

function add(a,b){
    console.log(a+b);
}
add(1,2)
add(1,2,3,4,5);
add(10,20);
add();

//? function without parameters and with return statement.

function printName(){
    return "jhon"
}
console.log(printName());
console.log(printName());

//? function without parameter  and without return statement

function sayHi(){
    console.log("hi");
}
sayHi();
sayHi();
sayHi();

//? function with parameter and with return statement
function fullname(fname,lname){
       return fname+lname;
}
console.log(fullname("king","bishnu"));
console.log(fullname("rockey","yash"));

//? create function to return the double value of given number
function double(num){
   return (num*2)
}
 let n=double(5);
 console.log(n);

 //? 
 function print(from, to){
     for(let i=1;i<=to;i++){
        console.log(i);
     }
 }
 print(1,1000);
 print(100,200);

 //? largeest of three number
 function largest(a,b,c){
     if(a>b && a>c){
    console.log("a is largest number");
}
else if(b>a && b>c ){
    console.log("b is largest");
}
else if (c>a && c>b){
    console.log("c is largest");
}
else{
    console.log("wrong number");
}
 }
 largest(34,26,54);
 
 //? power 
 function power(base,exponent){
for (let i = 1; i <= exponent; i++) {
    result *= base;
}

console.log(base + " ^ " + exponent + " = " + result);
 }
 power(2,5);
 power(20,10);
