import llm from "./src/llm.js";

let prompt = "Hello, how are you?";

let response = await llm(prompt);

console.log(response);
