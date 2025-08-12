# Tokenizer CLI

A simple Node.js CLI tool to count and display GPT tokens using [js-tiktoken](https://www.npmjs.com/package/js-tiktoken).

## Prerequisites

- Node.js >= v20
- npm

## Installation

```bash
npm install
```

## Usage

Run the tool in your terminal:

```bash
npm run dev
```

You’ll see:

```
Token Playground
Type text and press Enter to see tokens. Type 'exit' to quit.

>
```

Type any text and press Enter to get:

- Total token count
- Encoded tokens
- Decoded text

Type `exit` or press `Ctrl+C` to quit.

## Example

```
> Hello, how are you?
Total Tokens: 6
Encoded Tokens: [13225, 11, 1495, 553, 481, 30]
Your entered query: Hello, how are you?
```
