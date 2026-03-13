import prompt from 'prompt';
import promptSchemaMain from "./prompts-schema/prompt-schema-main.js"
import createQRCode from './services/qrcode/create-qr.js';
import createPassword from './services/password/create-pass.js';
import chalk from 'chalk';

async function main(){
    prompt.start();
    prompt.get(promptSchemaMain, async (err, choice) => {
        if (err) {
            console.error(chalk.red.bold("Failed to read option"));
            return;
        }
        
        if(choice.select == 1) await createQRCode();
        if(choice.select == 2) await createPassword();
    
    });
    
    

}

main();