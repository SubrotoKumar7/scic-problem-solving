// ? Problem 1: Reverse a String

function reverseIt(text){
    let word = Array(...text);
    word.reverse();
    let result = word.join("");
    console.log(result);
}

reverseIt("Hello World");

