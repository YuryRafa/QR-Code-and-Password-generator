import chalk from "chalk";
import handlePass from "./handle-pass.js";


async function createPassword(){
    try{
        console.log(chalk.yellow.bold("Password generated with success:\n"));
        const password = await handlePass();
        console.log(password,"\n");
    } catch (err) {
        console.error(
            chalk.red.bold("Failed to generate password:"),
            err.message || err
        );
    }
}

export default createPassword;