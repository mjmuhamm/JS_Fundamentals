//Create variables
//let, var, and const

// let is a block scope
// let can not be redeclared
// let is not hoisted


let a = 10;
a = 20;
a = 30;

// this let is restricted to this block scope
{
    let a = 20;
    console.log(a);
    //this will execute because it is in the local block scope
    
}

const b = 10;


//const is a block scope
// const can not be redeclared & reinitialized/assigned
// const in not hoisted

const a1 = 10;
{
const a1 = 20;
// this only declares a1 in the block scope
}

//var can be redeclared
//var can be reinitialized
//var has global scope
// var is hoisted
//we dont use var anymore

x = 20;
y = "19";

//declare 3 variables at the same time
let f, h, g;
//declare later
f = 5;
h = 8;
g = 10;


//immutable
const asd = "asdf"





