//! callback function - the function which is passed as an argument to another function is know as callback function.
//! HOF - The function which is accepting another function as an argument is know as higher order function.
//!                  or
//! The function which is accepting callabck function is know as higher oredr function. 
//! the advantages of callback and HOF is to perform a genertic tesk.

function add(a,callback){
    console.log(a+callback());
}
add(10,()=>{
    return 20;
})