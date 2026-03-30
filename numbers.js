//Exponential notation is accepted
let x = 8923e4
console.log(x);
let y = 13498e-2
console.log(y);


//accurate up to 15 digits
// this will round the integer up to the nearest number with 15 digits
let z = 9999999999999999

let t = "123"
let b = 4345
//this will produce a string
console.log(t+b);

// this will subtract an integer 123 from 4
console.log(t-b);


//this will divide 123 from 4
console.log(t/4);

let dd = "Apple"
//this will produce a NaN reference
console.log(t/dd);

//tells if a value is NaN or not
console.log(isNaN(t/b));

//changes value to string
console.log(b.toString());


//changes number to a different basis
console.log(b.toString(2));


//raises integer to the exponent of number passed
console.log(b.toExponential(2));

//returns a string with a number written with decimal places of the number passed as a parameter
console.log(b.toFixed(6));





