function reverseString(input) {
    let characters = input.split("");
    let reversedString = "";

    for (let index = characters.length - 1; index >= 0; index--) {
        reversedString = reversedString + characters[index];
    }

    console.log(reversedString);
    return reversedString;
}

function isPalindrome(input) {
    let reversedString = reverseString(input);

    if (input === reversedString) {
        return true;
    } else {
        return false;
    }
}

let word = "MadaM";
let palindromeResult = isPalindrome(word);

console.log(palindromeResult);
