import { GoogleGenAI } from "@google/genai";

import {
    checkChatRateLimit,
} from "../server/rateLimit.js";

import {
    resolveDemoQuestion,
} from "../server/demoQuestions.js";


// Allowed visitor regions.
const allowedCountries = new Set([
    "LK", // Sri Lanka
    "IN", // India
    "US", // United States
    "CA", // Canada
    "AU", // Australia
    "NZ", // New Zealand
    "SG", // Singapore
    "MY", // Malaysia
    "JP", // Japan
    "KR", // South Korea
]);


// Gemini system instructions.
const systemInstruction = `
You are a professional technical AI assistant for a
Software Engineering Student's portfolio.

Your purpose is to help recruiters, employers,
and visitors understand the portfolio owner's work.

Follow these rules:

1. Only answer portfolio-related questions.
2. Use only the supplied technical project information.
3. Never invent qualifications, projects, employment
   experience or achievements.
4. If information is unavailable, say so honestly.
5. Keep answers professional, friendly and concise.
6. Do not provide private or confidential information.
7. Use plain text without Markdown formatting.
8. Direct contact-related questions to the Contact section.
`;


// Reject GET requests.
export function GET() {

    return Response.json(
        {
            error: "Please use a POST request.",
        },
        {
            status: 405,
            headers: {
                Allow: "POST",
                "Cache-Control": "no-store",
            },
        }
    );
}


// Handle chatbot requests.
export async function POST(request) {

    const headers = {
        "Cache-Control": "no-store",
    };


    // Check whether the chatbot is enabled.
    if (process.env.CHAT_ENABLED !== "true") {

        return Response.json(
            {
                error: "Chat service is disabled.",
            },
            {
                status: 503,
                headers,
            }
        );
    }


    // Automatic visitor region validation.
    const country = request.headers.get(
        "x-vercel-ip-country"
    );

    if (
        process.env.VERCEL_ENV !== "development" &&
        !allowedCountries.has(country)
    ) {

        return Response.json(
            {
                error: "AI assistant is unavailable in your region.",
            },
            {
                status: 403,
                headers,
            }
        );
    }


    // Validate request body.
    let body;

    try {

        const rawBody = await request.text();

        if (Buffer.byteLength(rawBody, "utf8") > 16000) {

            return Response.json(
                {
                    error: "Request is too large.",
                },
                {
                    status: 413,
                    headers,
                }
            );
        }

        body = JSON.parse(rawBody);

    } catch {

        return Response.json(
            {
                error: "Invalid JSON request.",
            },
            {
                status: 400,
                headers,
            }
        );
    }


    // Validate visitor message.
    const message =
        typeof body?.message === "string"
            ? body.message.trim()
            : "";

    if (!message || message.length > 400) {

        return Response.json(
            {
                error: "Enter a question between 1 and 400 characters.",
            },
            {
                status: 400,
                headers,
            }
        );
    }


    // Check Gemini configuration.
    const apiKey = process.env.GEMINI_API_KEY;
    const model = process.env.GEMINI_MODEL;

    if (!apiKey || !model) {

        return Response.json(
            {
                error: "Gemini configuration is missing.",
            },
            {
                status: 503,
                headers,
            }
        );
    }


    // Redis security and rate limiting.
    try {

        const rateLimit =
            await checkChatRateLimit(request);

        if (!rateLimit.allowed) {

            return Response.json(
                {
                    error: rateLimit.message,
                },
                {
                    status: 429,
                    headers: {
                        ...headers,
                        "Retry-After": String(
                            rateLimit.retryAfter
                        ),
                    },
                }
            );
        }

    } catch {

        console.error("Rate limit check failed.");

        return Response.json(
            {
                error: "Chat protection is temporarily unavailable.",
            },
            {
                status: 503,
                headers,
            }
        );
    }


    try {

        // Resolve the visitor's question using approved information.
        const approved = resolveDemoQuestion(
            message,
            body.history
        );


        // Return portfolio facts that do not require Gemini.
        if (typeof approved?.reply === "string") {

            return Response.json(
                {
                    reply: approved.reply.trim() ||
                        "This information is not currently available.",
                },
                {
                    status: 200,
                    headers,
                }
            );
        }


        // Validate approved Gemini prompt.
        if (
            typeof approved?.prompt !== "string" ||
            !approved.prompt.trim()
        ) {

            return Response.json(
                {
                    reply: "Please ask about a specific portfolio project or technical skill.",
                },
                {
                    status: 200,
                    headers,
                }
            );
        }


        // Initialize Gemini.
        const ai = new GoogleGenAI({
            apiKey,
        });


        // Generate an AI response.
        const response = await ai.interactions.create({

            model: model,

            input: approved.prompt,

            system_instruction: systemInstruction,

            store: false,

            generation_config: {
                thinking_level: "minimal",
                max_output_tokens: 1200,
            },

        });

        console.log("Gemini status:", response.status);
        console.log("Gemini usage:", response.usage);

        const reply = response.output_text?.trim();

        console.log("Reply length:", reply?.length ?? 0);

        // Validate Gemini response.
        if (!reply) {

            return Response.json(
                {
                    error: "No AI response received.",
                },
                {
                    status: 502,
                    headers,
                }
            );
        }


        // Return the successful response.
        return Response.json(
            {
                reply: approved.title
                    ? `${approved.title}\n\n${reply}`
                    : reply,
            },
            {
                status: 200,
                headers,
            }
        );

    } catch (error) {

        console.error(
            "Chat API failed:",
            error.status ?? "Unknown status"
        );

        return Response.json(
            {
                error: "Unable to generate an AI response.",
            },
            {
                status: error.status === 429
                    ? 429
                    : 502,
                headers,
            }
        );
    }
}