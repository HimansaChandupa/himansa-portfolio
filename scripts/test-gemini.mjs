
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL;

if (!apiKey || !model) {
    console.error("Missing Gemini API configuration.");
    process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });

async function testGemini() {

    try {
        const response = await ai.interactions.create({
            model: model,
            input: "Introduce yourself as an AI portfolio assistant in one sentence.",
        });

        console.log("Gemini API connected successfully!");
        console.log(response.output_text);

    } catch (error) {
        console.error(
            "Gemini API connection failed:",
            error.status ?? "Unknown status"
        );

        process.exitCode = 1;
    }
}

testGemini();
