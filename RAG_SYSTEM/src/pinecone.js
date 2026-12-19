import dotenv from 'dotenv';
dotenv.config();
import { Pinecone } from '@pinecone-database/pinecone';

const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
}); // reads PINECONE_API_KEY

await pc.indexes.create({
  name: 'first-rag-system',
  schema: {
    fields: {
      chunk_text: { type: 'string', fullTextSearch: { language: 'en' }, embed: {} },
    },
  },
  waitUntilReady: true,
  suppressConflicts: true,
});

const index = pc.index({ name: 'first-rag-system', namespace: '__default__' });