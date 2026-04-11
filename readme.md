# QR Code & Password Generator CLI

A simple **command-line (CLI)** tool built with **Node.js** to generate **QR Codes** and **configurable random passwords** directly in the terminal.

This project was created for learning purposes, with the goal of practicing important backend development concepts such as:

- Code organization
- Modularization
- Separation of concerns
- Environment variables
- Terminal interaction

---

## Features

The project currently has two main tools.

### QR Code Generator

Generates a **QR Code directly in the terminal** from a link provided by the user.

Available options:

- Normal QR Code
- Compact QR Code (ideal for terminal display)

---

### Password Generator

Generates **configurable random passwords** using rules defined by **environment variables**.

The generator ensures:

- Use of all enabled character categories
- At least one character from each active category
- Password shuffling to avoid predictable patterns

---

## Project Structure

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

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/your-repository.git
```

Enter the project folder:

```bash
cd project-name
```

Install dependencies:

```bash
npm install
```

Run the project:

```bash
node src/index.js
```

---

## Usage

When you run the project:

```bash
node src/index.js
```

You will see the menu in the terminal:

```
Choose your tool (1 - QRCODE or 2 - PASSWORD)
```

---

### Generating a password

```
Choose your tool (1 - QRCODE or 2 - PASSWORD)
2
Password generated with success:
k8a92js0qpl2
```

---

### Generating a QR Code

```
Choose your tool (1 - QRCODE or 2 - PASSWORD)
1
Provide your link to generate your QR CODE
https://google.com
QR Code generated with success
```

The QR Code will be displayed directly in the terminal.

---

## Environment Variables

The password generator uses **environment variables** to define the password rules.

Create a `.env` file at the project root:

```env
UPPERCASE_LETTERS=false
LOWERCASE_LETTERS=true
NUMBERS=true
SPECIAL_CHARACTERS=false
PASSWORD_LENGTH=12
```

---

## Environment Variables Reference

| Variable           | Description                                   |
|--------------------|-----------------------------------------------|
| UPPERCASE_LETTERS  | Allow uppercase letters (A-Z)                 |
| LOWERCASE_LETTERS  | Allow lowercase letters (a-z)                 |
| NUMBERS            | Allow numbers (0-9)                           |
| SPECIAL_CHARACTERS | Allow special characters                      |
| PASSWORD_LENGTH    | Defines the length of the generated password  |

---

## Configuration Example

```env
UPPERCASE_LETTERS=true
LOWERCASE_LETTERS=true
NUMBERS=true
SPECIAL_CHARACTERS=true
PASSWORD_LENGTH=16
```

In this example, the password may contain:

- Uppercase letters
- Lowercase letters
- Numbers
- Special characters

With a length of **16 characters**.

---

## `.env.example`

An `.env.example` file is included at the project root as a reference for the required environment variables. Copy it and fill in your own values:

```bash
cp .env.example .env
```

---

## Technologies

- Node.js
- prompt
- chalk
- qrcode-terminal

---

## Roadmap

Ideas for future development:

- [ ] Transform features into a **REST API**
- [ ] More utilities focused on **e-commerce**