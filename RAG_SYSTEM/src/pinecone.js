import dotenv from 'dotenv';
dotenv.config();
import { Pinecone } from '@pinecone-database/pinecone';
import { PineconeEmbeddings,PineconeStore} from '@langchain/pinecone'


export const embeddings = new PineconeEmbeddings({
    model: "multilingual-e5-large",
}); // reads PINECONE_API_KEY and PINECONE_ENVIRONMENT


const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
}); // reads PINECONE_API_KEY

export const pineconeIndex = pc.Index("first-rag-system"); 

export const nameSpace = "rag-system"; // reads PINECONE_INDEX_NAME

export const getVectorStore = async () => {
 PineconeStore.fromExistingIndex(embeddings, { pineconeIndex, nameSpace });   
}