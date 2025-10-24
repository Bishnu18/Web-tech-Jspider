//!operator : used to perform an ooperation between the operands
//! a+b
//! a and b are operands, + is operator 
//? Types of operator
//Arithmatic operator(+,-,*,/,%)
//Assignment operator(=,+=,-=,*=,/=,%=)
//relational operator(<,>,<=,>=,==,===,!=,!==)
//logical operator(&&, ||, !)
//biwise operator(&,|)
//unary operator(++,--)
//ternary operator()
//typeof operator()
//nullish coelscing operator (??)

//! Arithmatic operator(+,-,*,/,%)
//? ********************  +  ***********
console.log(10+20);
console.log(true+falsa);
console.log(10+"hi");
console.log(10+null);
console.log(10+undefined);
console.log("hi"+false);


//? ****************   -   ********************
console.log(10 - 10);
console.log(10-"10");
console.log("10"-"10");
console.log(10-"hi");
console.log(10-false);
console.log(10-true);
console.log(10-undefined);
console.log(10-null);
console.log("hi"- 10);
console.log("hi"- false);
console.log("hi"- true);
console.log("hi"- "hi");
console.log("hi"-"hello" );
console.log("hi"-undefined );
console.log("hi"-null );
console.log(true - 10);
console.log(true - "hi" );
console.log(true -true );
console.log(true - undefined );
console.log(true -null );
console.log(undefined - 100);
console.log(undefined - "hi");
console.log(undefined - true );
console.log(undefined - undefined);
console.log(undefined -null );
console.log(null - 10 );
console.log(null - "hi");
console.log(null - true );
console.log(null -false );
console.log(null - undefined );
console.log(null -null );

//? *************** *  ************

console.log(10 * 10);
console.log(10* "hi");
console.log(10* true);
console.log(10* false);
console.log(10* undefined );
console.log(10*null );
console.log(10* "10");
console.log("10" *"10");
console.log("hi" * 10);
console.log("hi" * true);
console.log("hi" * false);
console.log("hi" *undefined );
console.log("hi" *null );
//? ****************** / ***************
console.log(10/5);
console.log(10 / 10);
console.log(10/ "hi");
console.log(10/ true);
console.log(10/ false);
console.log(10/ undefined );
console.log(10/null );
console.log(10/ "10");
console.log("10" /"10");
console.log("hi" / 10);
console.log("hi" / true);
console.log("hi" / false);
console.log("hi" /undefined );
console.log("hi" /null );
//? ***************** % *************
console.log(10%5);
console.log(10%5);
console.log(10 % 10);
console.log(10%"hi");
console.log(10% true);
console.log(10% false);
console.log(10% undefined );
console.log(10%null );
console.log(10% "10");
console.log("10" %"10");
console.log("hi" % 10);
console.log("hi" % true);
console.log("hi" % false);
console.log("hi" %undefined );
console.log("hi" %null );


//! Assignment operator(=)
let a=10;
let b=20;
let c=0;
// a=b;
// b=c;
// a=b=c;
console.log(a);
console.log(b);
console.log(c);
//? shorthand operator - combination of arthemetic and relation operator
a+=b;
console.log(a);

b-=10;
console.log(b);

//! relation operator 
a = 10;
b = 20;
c = 30;
//? ******************** < > *************
console.log(a > b > c);
console.log(a < b);
console.log(c <= b);
console.log(10 > 20);
console.log("hi" > "hello");
console.log("100" < "50");
// boolean is output
//* strctly equality operator(===)
console.log(10===10);//true
console.log(10==="10");//false

//! Logical operator (&& , ||, !)
//? ***************** && ****************
//* if both the condition are true then it retuns true
//* input and ouput is boolean
console.log((10=="10") && (undefined=="undefined") && ("hi"==="Hi"));
//            true             true                      false
//false
//? ***************** || ***************
console.log((10=="10") || (undefined=="undefined") || ("hi"==="Hi"));
//            true             true                      false
//true

//? ***************** ! ***************



//! bitwise operator (& , | )
console.log(20 & 30);
console.log(20 | 30);
console.log(120 & 50);
console.log(120 | 50);
console.log(60 & 80);
console.log(60 | 80);


//! unary opertor (++, --)
//* increment ++
//* pre-increment(++a) - increase by 1 and use
//* post- increment(a++) - use and increase by 1
a=10;
b=9;
console.log(10++ + ++9 + ++10 + 9++);
//* decrement --
a=10;
b=9;
console.log(a++ + ++b + ++a + b++);
console.log(a,b);

//! ternary opertaor 
//* condition ? satatement1 : statement2
c? console.log("false"):console.log("true");

//! typeof
console.log(typeof 100);






