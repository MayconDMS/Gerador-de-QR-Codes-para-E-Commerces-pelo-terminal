import prompt from "prompt";
import schemaPromptMain from "./prompts-schema/prompt_main.js";
import createQRCode from "./services/qr-code/create.js";
import createPassword from "./services/password/create.js";
import dotenv from "dotenv";

dotenv.config();

function main() {
    prompt.get(schemaPromptMain, async (err, choose) => {
        if (err) console.log("Error: ", err);
        if (choose.select == "1") await createQRCode();
        if (choose.select == "2") await createPassword();
    });
    
    prompt.start();
};

main()
