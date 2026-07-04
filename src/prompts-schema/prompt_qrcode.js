import chalk from "chalk";

const promptQRCode = [
    {
      name : "link",
      description: chalk.blue("Digite o link para gerar o QR Code"),
      required: true,
    },
    {
        name : "type",
        description: chalk.blue("Escolha o tipo de QR Code (1 - NORMAL ou 2 - TERMINAL)"),
        pattern: /^[1-2]+$/,
        message: chalk.red("Escolha uma opção entre 1 e 2"),
        required: true,
    }
];

export default promptQRCode;