import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { PineconeStore } from "@langchain/pinecone";
import { embeddings, namespace, pineconeIndex } from "./pinecone.js";

// 1. Load PDF
const loader = new PDFLoader("./Ankit.pdf");
const docs = await loader.load();
console.log("📄 docs:", docs.length);

// 2. Split into chunks
const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 1000,
  chunkOverlap: 200,
});
const chunks = await splitter.splitDocuments(docs);
console.log("🧩 chunks:", chunks.length);

// 3. Embed and store in Pinecone
await PineconeStore.fromDocuments(chunks, embeddings, {
  pineconeIndex,
  namespace,
});

console.log(`✅ Chunks stored in namespace "${namespace}" successfully!`);