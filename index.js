// ? Problem 1: Reverse a String
function reverseIt(text){
    let word = Array(...text);
    word.reverse();
    let result = word.join("");
    console.log(result);
}

// reverseIt("Hello World");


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

// countVowel("Programming");


// ? Problem 3: Check for Palindrome
function isPalindrome(text) {
    const str = text.toLowerCase();
    let left = 0;
    let right = str.length - 1;

    while (left < right) {
        if (str[left] !== str[right]) {
            return false;
        }
        left++;
        right--;
    }

    console.log(true);
}

// isPalindrome("Madam");


// ? Problem 4: Find the Maximum Number
function maxNumber(arr){    
    let a = Math.max(...arr);
    console.log(a);
}

// maxNumber([1,5,7,3]);



// ? Problem 5: Remove Duplicates from an Array
function removeDuplicate(arr){
    const unique = new Set(arr);
    const result = Array(...unique);
    console.log(result);
}

// removeDuplicate([1, 2, 2, 3, 4, 4, 7, 7]);




// ? Problem 6: Sum of All Numbers in an Array
function sum(arr){
    const list = arr;
    let total = 0;
    for(let i of list){
        total += i;
    }
    console.log(total);
}

// sum([1,2,3,4]);


// ? Problem 7: Find Even Numbers in an Array
function evenNumber(arr){
    const allNumbers = arr;
    let evenNumber = [];
    for(let i of allNumbers){
        if(i % 2 === 0){
            evenNumber.push(i);
        }
    }
    console.log(evenNumber);
}

// evenNumber([1,2,3,4,5,6]);



// ? Problem 8: Capitalize First Letter of Each Word
function capitalizeWord(sentence){
    const word = sentence.split(" ");
    let uppercase = [];
    for(let i of word){
        let a = i.at(0).toUpperCase();
        let full = a + i.slice(1);
        uppercase.push(full);
    }
    const result = uppercase.join(" ");
    console.log(result);
}

// capitalizeWord("hello world");



// ? Problem 9: Find the Factorial of a Number
function factorialNumber(num){
    let result = 1;
    for(let i = 1; i <= num; i++){
        result *= i;
    }
    console.log(result);
}

// factorialNumber(4);



// ? Problem 10: PingPong Challenge
function pingPong(n){
    let num = n || 20;
    let numbers = [];
    for(let i = 1; i <= num; i++){
        if(i % 3 === 0 && i % 5 === 0){
            numbers.push('PingPong');
        }
        else if(i % 3 === 0){
            numbers.push("Ping");
        }
        else if(i % 5 === 0){
            numbers.push('Pong');
        }
        else{
            numbers.push(i);
        }
    }
    const result = numbers.toString();
    console.log(result);
}


pingPong(20);