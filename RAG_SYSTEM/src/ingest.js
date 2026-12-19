import {PDFLoader} from "@langchain/community/document_loaders/fs/pdf";
import {RecursiveCharacterTextSplitter} from "@langchain/textsplitters"

//1. Load a PDF file and extract its text content

const loader = new PDFLoader("./Ankit.pdf");

const docs = await loader.load();

console.log(docs);

//2. CHUNKS Split the extracted text into smaller chunks for processing

const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 1000,
    chunkOverlap: 200,
});

const chunks = await splitter.splitDocuments(docs);

console.log(chunks);
