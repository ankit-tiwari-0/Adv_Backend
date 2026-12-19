import {PDFLoader} from "@langchain/community/document_loaders/fs/pdf";
import {RecursiveCharacterTextSplitter} from "@langchain/textsplitters"
import {PineconeStore} from "@langchain/pinecone"
import { embeddings, nameSpace, pineconeIndex } from "./pinecone.js";

//1. Load a PDF file and extract its text content

const loader = new PDFLoader("./Ankit.pdf");

const docs = await loader.load();

console.log("📄 docs:", docs);

//2. CHUNKS Split the extracted text into smaller chunks for processing

const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 1000,
    chunkOverlap: 200,
});

const chunks = await splitter.splitDocuments(docs);

console.log("🥱 chunks:", chunks);

//3+4. EMBEDDINGS and store the chunks in a vector database (e.g., Pinecone, Weaviate, etc.)

await PineconeStore.fromDocuments(chunks, embeddings, { pineconeIndex, nameSpace,});

console.log("✅ Chunks stored in Pinecone vector database successfully!");





