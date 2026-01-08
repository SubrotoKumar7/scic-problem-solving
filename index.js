// ? Problem 1: Reverse a String
function reverseIt(text){
    let word = Array(...text);
    word.reverse();
    let result = word.join("");
    console.log(result);
}

reverseIt("Hello World");


// ? Problem 2: Count Vowels in a String
function countVowel(input){
    const vowels = ["a", "e", "i", "o", "u"];
    const sentence = Array(...input); 
    let totalVowel = 0;
    for (const i of sentence) {
        if(vowels.includes(i.toLowerCase())){
            totalVowel++;
        }
    }
    console.log(totalVowel);;
}

countVowel("Programming")