import chalk from "chalk";

const promptSchemaMain = [
    {
        name: "select",
        description: chalk.green.bold("Choose your tool => |1| - QRCODE |2| - PASSWORD |3| EXIT"),
        pattern: /^[123]+$/,
        message:chalk.red.bold("invalid option!"),
        required: true,
    }
]

export default promptSchemaMain;