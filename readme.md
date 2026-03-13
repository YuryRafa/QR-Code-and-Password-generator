# QR Code & Password Generator CLI

Uma ferramenta simples de **linha de comando (CLI)** desenvolvida em **Node.js** para gerar **QR Codes** e **senhas aleatórias configuráveis** diretamente no terminal.

Este projeto foi criado com fins de estudo, com o objetivo de praticar conceitos importantes do desenvolvimento backend, como:

* organização de código
* modularização
* separação de responsabilidades
* uso de variáveis de ambiente
* interação via terminal

---

# Funcionalidades

Atualmente o projeto possui duas ferramentas principais.

## Gerador de QR Code

Permite gerar um **QR Code diretamente no terminal** a partir de um link fornecido pelo usuário.

Opções disponíveis:

* QR Code normal
* QR Code compacto (ideal para visualização no terminal)

---

## Gerador de Senhas

Gera **senhas aleatórias configuráveis**, utilizando regras definidas por **variáveis de ambiente**.

O gerador garante:

* uso das categorias de caracteres habilitadas
* pelo menos um caractere de cada categoria ativa
* embaralhamento da senha para evitar padrões previsíveis

---

# Estrutura do Projeto

```
src
 ├ prompts-schema
 │   ├ prompt-schema-main.js
 │   └ prompt-schema-qrcode.js
 │
 ├ services
 │   ├ password
 │   │   ├ create-pass.js
 │   │   ├ handle-pass.js
 │   │   └ utils
 │   │       ├ permitted-characters.js
 │   │       └ random-helper.js
 │   │
 │   └ qrcode
 │       ├ create-qr.js
 │       └ handle-qr.js
 │
 └ index.js
```

---

# Instalação

Clone o repositório:

```
git clone https://github.com/seu-usuario/seu-repositorio.git
```

Entre na pasta do projeto:

```
cd nome-do-projeto
```

Instale as dependências:

```
npm install
```

Execute o projeto:

```
node src/index.js
```

---

# Exemplo de Uso

Ao executar o projeto:

```
node src/index.js
```

Você verá o menu no terminal:

```
Choose your tool (1 - QRCODE ou 2 - PASSWORD)
```

---

## Gerando uma senha

```
Choose your tool (1 - QRCODE ou 2 - PASSWORD)

2

Password generated with success:

k8a92js0qpl2
```

---

## Gerando um QR Code

```
Choose your tool (1 - QRCODE ou 2 - PASSWORD)

1

Provide your link to generate your QR CODE
https://google.com

QR Code generated with success
```

O QR Code será exibido diretamente no terminal.

---

# Variáveis de Ambiente

O gerador de senhas utiliza **variáveis de ambiente** para definir as regras da senha.

Crie um arquivo `.env` na raiz do projeto:

Cole as seguintes variáveis no arquivo:

```
UPPERCASE_LETTERS=false
LOWERCASE_LETTERS=true
NUMBERS=true
SPECIAL_CHARACTERS=false
PASSWORD_LENGTH=12
```

---

# Explicação das Variáveis De Ambiente

| Variável           | Descrição                                |
| ------------------ | ---------------------------------------- |
| UPPERCASE_LETTERS  | Permite utilizar letras maiúsculas (A-Z) |
| LOWERCASE_LETTERS  | Permite utilizar letras minúsculas (a-z) |
| NUMBERS            | Permite utilizar números (0-9)           |
| SPECIAL_CHARACTERS | Permite utilizar caracteres especiais    |
| PASSWORD_LENGTH    | Define o tamanho da senha gerada         |

---

# Exemplo de Configuração

```
UPPERCASE_LETTERS=true
LOWERCASE_LETTERS=true
NUMBERS=true
SPECIAL_CHARACTERS=true
PASSWORD_LENGTH=16
```

Neste exemplo, a senha poderá conter:

* letras maiúsculas
* letras minúsculas
* números
* caracteres especiais

Com **16 caracteres de comprimento**.

---

# Arquivo `.env.example`

esse arquivo serve como exemplo para o .env original que deve ser adicionado.

---

# Tecnologias Utilizadas

* Node.js
* prompt
* chalk
* qrcode-terminal

---

# Melhorias Futuras

Ideias para evolução futura do projeto:

* transformar as funcionalidades em **API REST**
* Mais utilidades voltadas para **e-commerce**
