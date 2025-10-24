//! Generator function
function* demo(){
    console.log("first");
    yield 100;
    console.log("Seconda");
    yield 200;
    console.log("Third");
    yield 300;
}
let gen = demo();
console.log(gen);
let rv1=gen.next();
console.log(rv1);
let rv2=gen.next();
console.log(rv2);
let rv3=gen.next();
console.log(rv3);
let rv4=gen.next();
console.log(rv4);
