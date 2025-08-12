import readline from "readline";
import { Tiktoken } from "js-tiktoken/lite";
import o200k_base from "js-tiktoken/ranks/o200k_base";

const tokenizer = new Tiktoken(o200k_base);

console.log("Token Playground");
console.log("Type text and press Enter to see tokens. Type 'exit' to quit.\n");

const readlineInterface = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "> ",
});

readlineInterface.prompt();

readlineInterface.on("line", (inputText) => {
  if (!inputText || inputText.trim().toLowerCase() === "exit") {
    readlineInterface.close();
    return;
  }

  const encodedTokens = tokenizer.encode(inputText);

  console.log(`Total Tokens: ${encodedTokens.length}`);
  console.log(`Encoded Tokens: [${encodedTokens.join(", ")}]`);

  const decodedText = tokenizer.decode(encodedTokens);

  console.log(`Decoded text: ${decodedText}\n`);

  readlineInterface.prompt();
});

readlineInterface.on("close", () => {
  console.log("Goodbye!");
  process.exit(0);
});
