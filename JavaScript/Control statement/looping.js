//! question 1
let num=12;
if(num%2===0){
    console.log("even number");
}
else{
    console.log("odd number");
}
//! question 2
let a=10;
let b=20;
let c=30;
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

//! question 3
let a1=10;
let b1=20;
let c1=30;
let d=40;
let e=5;
if(a1>b1 && a1>c1 && a1>d && a1>e){
    console.log("a1 is largest number");
}
else if(b1>a1 && b1>c1 && b1>d && b1>e ){
    console.log("b1 is largest");
}
else if (c1>a1 && c1>b1 && c1>d && c1>e){
    console.log("c1 is largest");
}
else if (d>a1 && d>b1 && d>c1 && d>e){
    console.log("d is largest");
}
else if (e>a1 && e>b1 && e>c1 && e>d){
    console.log("e is largest");
}
else{
    console.log("wrong number");
}
//! question 4
let day="friday";
switch(day){
    case "sunday" : console.log("funday");break;
    case "Monday" : console.log("Working day");break;
    case "tuesday" : console.log("Webtech mock");break;
    case "wednesday" : console.log("non veg day");break;
    case "thursday" : console.log("sairam");break;
    case "friday" : console.log("Weekend");break;
    case "saturday" : console.log("waiting for sunday");break;
    default : console.log("dabba fellow no option is matched");
}
//! question 5
for(i=1;i<=10;i++){
    console.log(i)
}
//! question 6
let n = 10; 
let sum = 0;
let j = 1;
while (j <= n) {
    sum += j;
    j++;
}
console.log(sum);

//! question 7
let n1 = 12;
let k = 1;

while (k <= 10) {
    console.log(num + " x " + k + " = " + (n1 * k));
    k++;
}
//! question 8
let n2 = 5; 
let fact = 1;
let i1 = 1;

while (i1 <= n2) {
    fact *= i1;
    i1++;
}

console.log("Factorial of " + n2 + " is: " + fact);

//! question 9
for(j1=1;j1<=100;j1++){
    if(j1%3!=0)
        console.log(j1);
}

//! question 10
let marks = 85;
let grade;

switch (true) {
    case (marks >= 90 && marks <= 100): grade = "A";break;
    case (marks >= 80 && marks < 90): grade = "B";break;
    case (marks >= 70 && marks < 80): grade = "C";break;
    case (marks >= 60 && marks < 70): grade = "D"; break;
    case (marks >= 50 && marks < 60): grade = "E"; break;
    case (marks >= 0 && marks < 50):grade = "F"; break;
    default:grade = "Invalid Marks";
}
console.log("Marks: " + marks + " -> Grade: " + grade);
//! question 11
let base = 2;       
let exponent = 5;  
let result = 1;

for (let i = 1; i <= exponent; i++) {
    result *= base;
}

console.log(base + " ^ " + exponent + " = " + result);

//! question 12
let N = 10;  // you can change or take input
let sum1= 0;

for (let i = 2; i <= N; i += 2) {
    sum1 += i;
}

console.log("Sum of even numbers between 1 and " + N + " is: " + sum1);

//! question 13
let num2 = 5;  // you can change or take input
let word;

switch (num2) {
    case 0:
        word = "Zero";
        break;
    case 1:
        word = "One";
        break;
    case 2:
        word = "Two";
        break;
    case 3:
        word = "Three";
        break;
    case 4:
        word = "Four";
        break;
    case 5:
        word = "Five";
        break;
    case 6:
        word = "Six";
        break;
    case 7:
        word = "Seven";
        break;
    case 8:
        word = "Eight";
        break;
    case 9:
        word = "Nine";
        break;
    default:
        word = "Invalid number (please enter 0–9)";
}

console.log("Number: " + num2 + " -> Word: " + word);
 //! question 14
//?  ****
//?  ****
//?  ****
//?  ****

// let rows=4;
// let cols=4;
// for(let i=1;i<=rows;i++){
//     let p1="";
//     for(let j=1;j<cols;j++){
//         p1 += "* ";
//     }
//     console.log(p1);
// }
let rows=5;
let cols=5;

for(let i=1;i<=rows;i++){
    for(let j=1;j<cols;j++){
        document.write("* ")
    }
    document.write("<br>");
}
//! question 15
//?       *
//?     * *
//?   * * *
//? * * * *

let n3=4;
for(let i=1;i<=n3;i++){
    for(let j=1;j<=n3-i;j++){
        document.write("&nbsp;&nbsp;");
    }
    for(let k=1;k<=i;k++){
        document.write("*");
    }
    document.write("<br>");
}
//! question 16
//? *
//? **
//? ***
//? ****
let n4=4;
for(let i=1;i<=n4;i++){
    for(let j=1;j<=i;j++){
        document.write("*");
    }
    document.write("<br>");
}
//! question 17
//?
//?
//?
//?












