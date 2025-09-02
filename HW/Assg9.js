// Write a JavaScript function that checks whether a passed string is a palindrome or not?
function checkPalindrome(word){
    const temp = word.split('').reverse().join('')
    if (word == temp) {
        console.log(`Yes, it is palindrome`);
    }else{
        console.log(`No, it is not palindrome`);        
    }
}

const word = 'madamm'

checkPalindrome(word)

