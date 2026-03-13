import permittedCharacters from "./utils/permitted-characters.js";
import chalk from "chalk";
import {getRandomChar,shuffleArray} from "./utils/random-helper.js"

// Generates a password based on configuration from the environment.
async function handlePass(){
    const rawLength = process.env.PASSWORD_LENGTH;
    const passwordLength = Number.parseInt(rawLength,10);

    // Fails if PASSWORD_LENGTH is missing, not a number, or non‑positive.
    if (Number.isNaN(passwordLength) || passwordLength <= 0) {
        throw new Error(chalk.red.bold("Invalid PASSWORD_LENGTH in environment"));
    }

    const groups = await permittedCharacters();
    
    if(groups.length === 0){
        throw new Error(chalk.red.bold("No characters were allowed for password generation, check your .env file"));
    }
    
    // To guarantee at least one character from each enabled category, the length must be at least the number of active groups.
    if(passwordLength < groups.length){
        throw new Error(chalk.red.bold("PASSWORD_LENGTH must be at least the number of selected character categories"));
    }

    const chars = [];
    // guarantee one character from each category.
    for(const group of groups){
        chars.push(getRandomChar(group));
    }

    // allChars is the union of all enabled categories;.
    const allChars = groups.join("");

    while(chars.length < passwordLength){
        chars.push(getRandomChar(allChars));
    }

    // Shuffle at the very end so the required characters are not clustered in predictable positions 
    shuffleArray(chars);
    
    const password = chars.join("");
    return password;
}

export default handlePass;