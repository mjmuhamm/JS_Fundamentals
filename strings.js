//Multi-Line Strings

let firstMultiLineString = `This is a
multi-line
string
that continues.`

//String Interpolation
let subject1 = "Math"
let subject2 = "History"

let lessons = `${subject1}, ${subject2}!`;
console.log(lessons);


//String Methods
let example = "This is a String"

//shows the character at index 5
console.log(example.charAt(5));

//the number that uniquely identifies the string
console.log(example.codePointAt(0));

//Concatenation
let concatLessons = subject1.concat(" ", subject2)
console.log(concatLessons);

//Slice = creates a new word starting from the number of positions to the left
let newWord = subject1.slice(2)
console.log(newWord);

//Substring = counts from the left and from the right

//from the end
let anotherWord = subject1.substring(-2)
console.log(anotherWord);

//from the start
let anotherWord1 = subject1.substring(22)
console.log(anotherWord1);


//Uppercase
let word123 = "asdflkjsdf"
console.log(word123.toUpperCase());

//Lowercase
console.log(word123.toLowerCase());

//Trim - takes out all of the spaces at the beginning and the end of a string
let xsd = "  lkjsdf. lkjsd. lksjdfasdf     "
console.log(xsd.trim());

//TrimStart - takes all spaces away in the beginning 
//TrimEnd - takes all spaces away in the end


//=============//

//String-Search

//Index-Of
let search = "This is a sentence"

//index
let index = search.indexOf("sentence");
console.log(index);

//starts index at position 3
let index1 = search.indexOf("a", 3)

//==============//

//Other 
let exampleWord = "asdlfkjsfd"
//.length - call to tell the length of a string, or array
console.log(exampleWord.length);

















