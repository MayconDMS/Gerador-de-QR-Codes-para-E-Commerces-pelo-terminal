import handle from "./handle.js";
import chalk from "chalk";


async function createPassword() {
    const password = await handle();
    console.log(chalk.green(`Password: ${password}`));
};

export default createPassword;