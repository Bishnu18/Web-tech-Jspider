//! concatination : joining or mergeing two or more letrals.
//! In js, we can achive by using + and ,
//! + can do addition and concate

//!num + num= add 
//!num + string=concat
//!num + bool=add
//!string + string=concat
//!bool + bool =add
//!bool + string=concate

console.log(10+10);//?20
console.log(10+"hi");//?10hi
console.log(10+true);
console.log(10+false);
console.log("hello"+"world");
console.log("10"+"20");
console.log(true+false);
console.log(true+"false");
console.log(10+20+true+false);
console.log(10+20+"true"+false+30+40);
console.log(10+20+"false"+"hello"+"world");
console.log("true"+false+true+false);
console.log(10+20+"hello"+30+40);
console.log(10+20+"hello"+30,40+50);
console.log(10+20+"true",10+10,5);
console.log(10,20,true+false);
console.log(10,20,true);
console.log(10,20,true+10+20);
console.log(false,true+11,10+20);

//!String Interpolation
let num1=100;
let num2=200;
let sum=num1+num2;
console.log("The value of num1 is" +num1);
console.log("The value of num2 is" +num2);
console.log("The addition of " +num1+"and" +num2+"is"+sum);
console.log("the addition of num1 and num2 is sum");
console.log('the addition of num1 and num2 is sum');
console.log(`the addition of ${num1} and ${num2} is${sum}`);

let lang="HTML";
console.log(` ${lang} stands for hyper text markup language
              ${lang} is introdued in 1991
              ${lang} is case-insenative language.
              ${lang} is used to get structure of webpages.
              To build webpages we need ${lang}`);

let username="Bishnu";
document.writeln(`welcome ${username}..!`);

let boy="ankit";
document.writeln(`${boy} good boy..`)
