let sum=10;
if(sum>0){
    console.log(`${sum} is posetive number`);
}
//! if else statement
if(sum>0){
    console.log(`${sum} is posetive number`);
}
else{
    console.log(`${sum} is negative number`);
}
//! else if ladder

let age=46;
let height=6;
let weight=60;

if(age<18){
    console.log("you are not eligible beacause age is <18.");
}
else if(height<6){
    console.log("you are not elegible because height is < 6.");
}
else if(weight<50){
    console.log("you are not eleigible beacause weight is <50.");
}
else{
    console.log("selected for army");
}

//!nested if
num=13;
if(num%2==0){
    console.log("given number is even number and");
    if(num>0){
        console.log("posetive number");
    }
    else{
        console.log("negative number");
    }
}
else{
    console.log("given number is odd number and");
    if(num>0){
        console.log("posetive number");
    }
    else{
        console.log("negative nymber");
    }
}
//! switch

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