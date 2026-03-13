import prompt from 'prompt';
import promptSchemaQRCode from '../../prompts-schema/prompt-schema-qrcode.js';
import handleQr from "./handle-qr.js";

async function createQRCode(){
    prompt.get(promptSchemaQRCode, handleQr);
    
}


export default createQRCode;