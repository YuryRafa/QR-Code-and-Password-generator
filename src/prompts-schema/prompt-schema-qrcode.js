import chalk from "chalk";

const promptSchemaQRCode = [
    {
        name:"link",
        description: chalk.yellow.bold("Provide your link to generate your QR CODE")

    },
    {
        name:"type",
        description:chalk.yellow.bold("Choose the type of QR CODE(1- Normal or (2 - Terminal"),
        pattern:/^[12]+$/,
        message: chalk.red.bold("Invalid option!! Choose only between 1 and 2"),
        required:true
    }

];

export default promptSchemaQRCode;