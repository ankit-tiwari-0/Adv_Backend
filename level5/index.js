import express from "express"
import dotenv from "dotenv"
import { ChatGroq } from "@langchain/groq"
import { PDFParse } from "pdf-parse"
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { QdrantVectorStore } from "@langchain/qdrant";
import { TaskType } from "@google/generative-ai";
import fs from "node:fs";
import { SystemMessage, HumanMessage } from "@langchain/core/messages";
dotenv.config()

const app = express()
const port = 5000
app.use(express.json());

const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    temperature: 0,
    maxTokens: 156
})

const embeddings = new GoogleGenerativeAIEmbeddings({
  model: "gemini-embedding-001", // 768 dimensions
  taskType: TaskType.RETRIEVAL_DOCUMENT,
  title: "Document title",
});


const vectorStore = await QdrantVectorStore.fromExistingCollection(embeddings, {
  url: process.env.QDRANT_URL,
  collectionName: "grocery-store",
});



const upload = async () => {
    const pdfPath = "./freshmart.pdf";
    const buffer = fs.readFileSync(pdfPath);

    const pdfResult = new PDFParse({ data: buffer });
    const result = await pdfResult.getText();

    const text = result.text;
    const spilitter = new RecursiveCharacterTextSplitter({
        chunkSize:1000,
        chunkOverlap:200
    })
    const docs =await spilitter.createDocuments([text])
    // console.log(docs);
    await vectorStore.addDocuments(docs)
    
};

// upload();

app.post("/ai", async (req, res) => {
    const { input } = req.body;

    const docs = await vectorStore.similaritySearch(input, 5);
    const context = docs.map((d) => d.pageContent).join("\n");

    const response = await llm.invoke([
        new SystemMessage(`You are a RAG AI assistant.

STRICT RULES:
- Answer ONLY from context
- Do not use outside knowledge
- If answer not found say:
  "I don't know from uploaded PDF."

Context:
${context}`),
new HumanMessage(input)
    ]);

    return res.status(200).json({ai:response.content});
});


app.get("/", (req, res) => {
    res.send("Hello from Express")
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})
