// How do you shuffle an array randomly in Javascript?

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1)); // Random index from 0 to i
        [array[i], array[j]] = [array[j], array[i]]; // Swap elements
    }
    return array;
}

const arr = [1, 2, 3, 4, 5];
console.log(shuffleArray(arr));
