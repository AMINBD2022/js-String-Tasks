// Task-1:
// Count how many times a string has the letter a

// Task-2:
// Count how many times a string has the letter a or A

// Task-3:
// Check whether a string contains all the vowels a, e, i, o, u

// Task-4:
// If a given string has either x, replace x by y. if the given string has X, replace it by Y.

// Hint: You should be able to check whether x or X exists. After that, search online how to replace a character in a string.
// Task-5:
// Capitalize Every first Letter of each word in a String






// Task-1:
 let women = "At a busy street corner, A young woman with A bright smile stood next to a a bus to take her home. and a barger";

let countA = women.split("a").length -1;
console.log(countA);




















// Task-4:
let replacedStr = "If a given string has either x, replace x by y. if the given string has X, replace it by Y.";

let replacedDone = replacedStr.replace("x" , "y").replace("X" ,"Y");

// let replacedDone = replacedStr.replace(/x/g , "y").replace(/X/g ,"Y");  // global expression

console.log(replacedDone);


//  Task-5:

let boys = "At a busy street corner, A young boys with A bright smile stood next to a a bus to take her home.";

    let changed = boys.replace(/\b\w/g, char => char.toUpperCase());
    console.log(changed);

// let word = "aminul islam khan";

// let CapitalizeWord = word.charAt(0).toUpperCase() + word.slice
// (1);

// console.log(CapitalizeWord);



let word = "aminul islam khan";

let CapitalizeWord = word.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

console.log(CapitalizeWord); 
