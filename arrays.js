//arrays
const sampleArray = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m" ,"n", "o", "p"]

//changes array to a string
console.log(sampleArray.toString());

//index
console.log(sampleArray[3]);

//Join - joins array elements into a string with the variable (placed in parameters) separating each value
console.log(sampleArray.join("6"));


//push - pushes an element to the end of an array
sampleArray.push(123)
console.log(sampleArray);

//shift - returns the element that was shifted out and shifts remaining elements to their index - 1
console.log(sampleArray.shift());

//unshift - adds an element to the beginning of an array and transitions other elements to back of the array
//returns new array length
console.log(sampleArray.unshift("newElement"));

//change array element
sampleArray[4] = "new Array element"
console.log(sampleArray);

//deletes an element and leaves it to undefined 
delete sampleArray[sampleArray.length - 1]

//pop - deletes an element from the array without leaving it undefined
console.log(sampleArray.pop(4));

//Copy-Within - copies array elements at the specified parameters
console.log(sampleArray.copyWithin(1, 5, 1));

//sort - sorts an array alphabetically
console.log(sampleArray.sort());

//reverse - reverses the elements in a array
console.log(sampleArray.reverse());

//toSorted - creates a new array that is sorted
console.log(sampleArray.toSorted());


//iteration 
sampleArray.forEach(value => sampleFunction(value));

function sampleFunction(value) {
    console.log(`${value} asdljsf`);
}













