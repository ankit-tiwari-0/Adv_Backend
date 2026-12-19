import dotenv from "dotenv";
dotenv.config();
import { ChatGroq } from "@langchain/groq";

const model = new ChatGroq({
model: "openai/gpt-oss-120b",
temperature: 0,
apiKey: process.env.GROQ_API_KEY,
});

 let getLLM = async (prompt) => {
    const aiMsg = await model.invoke(prompt)
    return aiMsg.content;
}

export default getLLM;

