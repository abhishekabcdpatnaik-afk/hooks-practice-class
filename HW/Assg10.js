// Write a JavaScript function that accepts a string as a parameter and counts the number of vowels within the string.

function countVowel(str){
    let txt=str.toLowerCase().split("");
    let count=0;
    txt.forEach( (val) => {
        if(val==="a" || val==="e" || val==="i" || val==="o" || val==="u"){
            count=count+1;
        }

    })
    return count;
    

}

let txt="umbrella";
console.log(countVowel(txt));