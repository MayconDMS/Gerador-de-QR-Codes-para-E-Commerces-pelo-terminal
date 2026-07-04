# 🎯 Gerador de QR Codes para E-Commerces pelo Terminal

Um projeto Node.js que oferece uma interface interativa em terminal para gerar QR Codes e senhas seguras, ideal para e-commerces e necessidades comerciais.

## 📋 Objetivo do Projeto

Este projeto foi desenvolvido como atividade prática do **curso de Node.js da DIO**, combinando a implementação proposta com a **prática de boas práticas de desenvolvimento**. O foco principal foi exercitar:

- ✅ Arquitetura MVC com Services e Utils
- ✅ Modularização e separação de responsabilidades
- ✅ Uso de variáveis de ambiente com `dotenv`
- ✅ Módulos ES (ESM) para importações
- ✅ Funções assincronas para operações não-bloqueantes

---

## 🚀 Funcionalidades

### 1️⃣ **Gerador de QR Codes**
Crie QR Codes para seus produtos e links de e-commerce de forma rápida e eficiente:

- **Dois tipos de geração:**
  - **QR Code Normal**: Exibição padrão do código QR
  - **QR Code Terminal**: Versão compacta otimizada para terminal
- **Entrada interativa**: Digite o link desejado e escolha o tipo
- **Geração instantânea**: Visualize o código diretamente no terminal

### 2️⃣ **Gerador de Senhas Seguras**
Gere senhas aleatórias e customizáveis para suas necessidades:

- **Caracteres configuráveis via `.env`:**
  - Letras maiúsculas
  - Letras minúsculas
  - Números
  - Caracteres especiais
- **Comprimento personalizável** através de variável de ambiente
- **Geração segura**: Utiliza algoritmos de randomização do JavaScript

---

## 🏗️ Arquitetura do Projeto

O projeto segue a arquitetura **MVC adaptada para Node.js CLI**, com separação clara de responsabilidades:

```
src/
├── index.js                          # Ponto de entrada da aplicação
├── prompts-schema/                   # Schemas de validação de entrada
│   ├── prompt_main.js               # Menu principal
│   └── prompt_qrcode.js             # Validação de entrada para QR Code
└── services/                         # Camada de serviços
    ├── qr-code/
    │   ├── create.js                # Controlador da funcionalidade QR Code
    │   └── handle.js                # Lógica de negócio para QR Code
    └── password/
        ├── create.js                # Controlador da funcionalidade Password
        ├── handle.js                # Lógica de negócio para Password
        └── utils/
            └── permitted-Characters.js  # Utilitário para caracteres permitidos
```

### 📌 Padrão de Organização

- **Services**: Contêm a lógica de negócio e controladores
- **Utils**: Funções auxiliares e reutilizáveis
- **Schemas**: Validações e configurações de entrada de dados
- **Modularização**: Cada funcionalidade é independente e reutilizável

---

## 🔧 Tecnologias Utilizadas

| Tecnologia | Descrição |
|-----------|-----------|
| **Node.js** | Runtime JavaScript |
| **ESM (ES Modules)** | Sistema de módulos moderno do JavaScript |
| **dotenv** | Gerenciamento de variáveis de ambiente |
| **prompt** | Interface interativa de linha de comando |
| **qrcode-terminal** | Geração de QR Codes no terminal |
| **chalk** | Formatação de cores no terminal |

---

## 📦 Instalação

### Pré-requisitos
- Node.js (versão 14+)
- npm ou yarn

### Passos

1. **Clone o repositório:**
```bash
git clone https://github.com/MayconDMS/Gerador-de-QR-Codes-para-E-Commerces-pelo-terminal.git
cd Gerador-de-QR-Codes-para-E-Commerces-pelo-terminal
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Configure as variáveis de ambiente:**
Crie um arquivo `.env` na raiz do projeto:

```env
# Configurações de Senha
PASSWORD_LENGTH=12
UPPERCASE_LETTERS=true
LOWERCASE_LETTERS=true
NUMBERS=true
SPECIAL_CHARACTERS=true
```

**Variáveis disponíveis:**
- `PASSWORD_LENGTH`: Comprimento das senhas geradas (padrão: 12)
- `UPPERCASE_LETTERS`: Incluir letras maiúsculas (true/false)
- `LOWERCASE_LETTERS`: Incluir letras minúsculas (true/false)
- `NUMBERS`: Incluir números (true/false)
- `SPECIAL_CHARACTERS`: Incluir caracteres especiais (true/false)

---

## 🎮 Como Usar

1. **Inicie a aplicação:**
```bash
npm start
```

2. **Escolha uma opção no menu:**
```
Escolha a ferramenta (1 - QRCODE ou 2 - PASSWORD)
```

### Opção 1: Gerar QR Code
```
Digite o link para gerar o QR Code: https://www.exemplo.com.br
Escolha o tipo de QR Code (1 - NORMAL ou 2 - TERMINAL): 1
```

### Opção 2: Gerar Senha
```
Senha: X#9kL@2mP!q5
```

---

## 📝 Exemplos de Uso

### Gerando um QR Code normal para um link de vendas:
```bash
$ npm start
Escolha a ferramenta (1 - QRCODE ou 2 - PASSWORD): 1
Digite o link para gerar o QR Code: https://loja.exemplo.com.br/produto/123
Escolha o tipo de QR Code (1 - NORMAL ou 2 - TERMINAL): 1

QR Code gerado com sucesso:
█████████████████████████████████
█                             █
█  ██ ██ █████ █ █ █ ██ ██ █
█                             █
█████████████████████████████████
```

### Gerando uma senha segura:
```bash
$ npm start
Escolha a ferramenta (1 - QRCODE ou 2 - PASSWORD): 2

Password: aB3$kL9@mP
```

---

## 🤝 Contribuições

Este é um projeto de aprendizado. Sugestões e melhorias são bem-vindas! Sinta-se livre para:

- Reportar bugs
- Sugerir novas funcionalidades
- Fazer melhorias no código

---

## 📄 Licença

Este projeto está sob a licença **ISC**.

---

## 👨‍💻 Autor

**Maycon DMS** - Desenvolvedor em Node.js

- GitHub: [@MayconDMS](https://github.com/MayconDMS)
- Repositório: [Gerador-de-QR-Codes-para-E-Commerces-pelo-terminal](https://github.com/MayconDMS/Gerador-de-QR-Codes-para-E-Commerces-pelo-terminal)

---

**Desenvolvido como parte do curso de Node.js da DIO** 🎓
