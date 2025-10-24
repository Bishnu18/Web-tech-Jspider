//! Nested function - One function inside another function is know as nested function .
//! Here is closure scope is created.
//! Closure - The binding between the parent and its child function.
//! in anested function , if we try to access the outer function parameter or variable inside the inner function then closure scope is created.
//! All nested function are not closure but all closures are nested functions.

function outer(){
    console.log("outer func executed");
    let num=100;
    function inner(){
        console.log("inner func is executed");
        console.log(num);
    }
    inner();
}
outer();