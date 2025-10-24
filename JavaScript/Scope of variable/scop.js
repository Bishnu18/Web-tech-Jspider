//! scope - it is the  place or the area where the variable can be accessed.
//!var has global scope
//!let  and const have local scope
//!if we declared a variable with var keyword inside any block( except function),then we canaccess it outside the block also.
//! If we declared avariable with let / const keyword inside any block, then we cannot acess it outside the block.

//? ******************Example 1************************
//? if we declared the variable outside the block then it can be accessed throughout the program.
//var a=10
//let b=20;
//const c=30;
//console.log(a,b,c);       //*10 20 30

//? ********************Example 2**********************
{
//var a=10
//let b=20;
//const c=30;
//console.log(a,b,c);        

}
//console.log(a);          //*10

//? ********************Example 3**********************
//? we can have two variable with same name in different scopes(same scope not possible);
//? in such cases,
//? if we try to access locally, first preference is given to local variables.
//? if we try to access globally, first prefernce is given to global variable.
// var a=10;
// let b=20;
// const c=30;
// console.log(a,b,c);    //*10 20 30

// {
//      var a=100;
//      let b=200;
//      const c=300;
//      console.log(a,b,c);   //*100 200 300
//     }
//     console.log(a,b,c);    //*100 20 30

//? ***************Example 4*******************
// var a=10;
// console.log(a,b,c);  //*10 err err
// {
//      let b=20;
//      console.log(a,b,c); //*10 20 err
//      {
//           const c=30;
//           console.log(a,b,c); //*10 20 30
//      }
//      console.log(a,b,c);  //*10 20 err
// }
// console.log(a,b,c);//* 10 err err

//? ********************code Snippet 1*************

console.log(a); 
console.log(b);
console.log(c);//*undefined err err
var a=10;
console.log(a);
console.log(b);
console.log(c); //*10 err err
let b=20;
console.log(a); 
console.log(b);
console.log(c);//*10 20 err
{
   console.log(a);
   console.log(b);
   console.log(c); //*10 20 err
   const c=30;         
   console.log(a);
   console.log(b);
   console.log(c);//*10 20 30
}
console.log(a);
console.log(b);
console.log(b); //*10 20 err

//? *****************code snippet2***********
console.log(a,b,c);
{
     console.log(a,b,c);
     var a=10;
     let b=20;
     const c=30;
     console
}
     
