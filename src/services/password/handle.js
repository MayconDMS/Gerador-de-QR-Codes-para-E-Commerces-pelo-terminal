import permittedCharacters from "./utils/permitted-Characters.js";

async function handle() {
    let characters = []; // Array to hold permitted characters
    let password = ''; // String to hold the generated password
    
    const charactersLength = parseInt(process.env.PASSWORD_LENGTH);
    characters = await permittedCharacters();

    for(let i = 0; i < charactersLength; i++) {
            const index = Math.floor(Math.random() * characters.length);
            password += characters[index];
        }

        return password;
    }

export default handle;