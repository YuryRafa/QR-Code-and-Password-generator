// Picks a single random character from the provided string to inject a stronger RNG without touching the password logic.
function getRandomChar(str){
    const index = Math.floor(Math.random() * str.length);
    return str[index];
}

// In‑place Fisher–Yates shuffle. This is important to avoid predictable positions like "first N chars are,always from each category";
function shuffleArray(arr){
    for(let i = arr.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i+1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

export {
    getRandomChar,
    shuffleArray
};