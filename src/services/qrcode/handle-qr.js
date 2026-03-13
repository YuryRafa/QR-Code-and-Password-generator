import qrcode from "qrcode-terminal";
import chalk from "chalk";

async function handleQr(err, result){
    if(err) {
        console.error(chalk.red.bold("Application error while generating QR code:"),
        err.message || err
    );
    return;
        
    };

    const isSmall = result.type == 2;
    qrcode.generate(result.link, {small: isSmall}, (qrcodeText) => { // asking if user wants the qrcode normal or in terminal in a more compact mode
        console.log(chalk.green.bold("QR Code generated with success\n"));
        console.log(qrcodeText);

    });

}

export default handleQr;