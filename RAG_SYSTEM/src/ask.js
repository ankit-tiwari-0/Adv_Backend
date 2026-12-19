import getLlmResponse from "./llm.js";
import { getVectorStore } from "./pinecone.js";

let question =
  "What are Ankit Tiwari's core skills, projects, and education from Ankit.pdf?";

let vectorStore = await getVectorStore();

const result = await vectorStore.similaritySearch(question, 3);

const context = result.map((docs) => docs.pageContent).join("\n");

const prompt = `Answer the questions from only this context
if the answer is not in the context just say "i dont know"

context:
${context}

question: ${question}
`;

const answer = await getLlmResponse(prompt);
console.log(answer);