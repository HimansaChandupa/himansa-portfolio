
import { GoogleGenAI } from "@google/genai";

const systemInstruction = `
You are Himansa Chandupa's AI portfolio assistant.

Himansa is a Software Engineering Student.

His projects include:
- CampusHub
- GlowCeylon
- Car Booking System
- SkillHub Training Portal
- DemoBlaze Test Automation
- BookVerse

His certifications include:
- Python for Beginners, University of Moratuwa
- Crash Course: Docker For Absolute Beginners, KodeKloud

Answer questions professionally and concisely.
Only answer questions related to Himansa's portfolio.
Do not invent qualifications, experience or personal information.
If information is unavailable, say so honestly.
Use plain text without Markdown.
`;

export function GET() {
    return Response.json(
        { error: "Please use a POST request." },
        {
            status: 405,
            headers: { Allow: "POST" },
        }
    );
}

export async function POST(request) {

    const headers = {
        "Cache-Control": "no-store",
    };

    // Keep the assistant disabled unless explicitly enabled.
    if (process.env.CHAT_ENABLED !== "true") {
        return Response.json(
            { error: "Chat service is disabled." },
            { status: 503, headers }
        );
    }

    let body;

    try {
        body = await request.json();
    } catch {
        return Response.json(
            { error: "Invalid JSON request." },
            { status: 400, headers }
        );
    }

    const message =
        typeof body?.message === "string"
            ? body.message.trim()
            : "";

    if (!message || message.length > 400) {
        return Response.json(
            { error: "Enter a question between 1 and 400 characters." },
            { status: 400, headers }
        );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const model = process.env.GEMINI_MODEL;

    if (!apiKey || !model) {
        return Response.json(
            { error: "Gemini configuration is missing." },
            { status: 503, headers }
        );
    }

    try {

        const ai = new GoogleGenAI({ apiKey });

        const response = await ai.interactions.create({
            model: model,
            input: message,
            system_instruction: systemInstruction,
            store: false,
            generation_config: {
                max_output_tokens: 600,
            },
        });

        const reply = response.output_text?.trim();

        if (!reply) {
            return Response.json(
                { error: "No AI response received." },
                { status: 502, headers }
            );
        }

        return Response.json(
            { reply },
            { status: 200, headers }
        );

    } catch (error) {

        console.error(
            "Gemini API failed:",
            error.status ?? "Unknown status"
        );

        return Response.json(
            { error: "Unable to generate an AI response." },
            {
                status: error.status === 429 ? 429 : 502,
                headers,
            }
        );
    }
}
