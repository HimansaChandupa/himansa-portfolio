import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";
import { createHmac } from "node:crypto";

let limiters;

function getLimiters() {

    if (
        !process.env.UPSTASH_REDIS_REST_URL ||
        !process.env.UPSTASH_REDIS_REST_TOKEN ||
        !process.env.CHAT_RATE_LIMIT_SECRET
    ) {
        throw new Error("Rate limiter configuration is missing.");
    }

    if (!limiters) {

        const redis = Redis.fromEnv();

        limiters = {

            perIp: new Ratelimit({
                redis,
                limiter: Ratelimit.fixedWindow(5, "60 s"),
                prefix: "portfolio-chat:ip",
                analytics: false,
                timeout: 3000,
            }),

            daily: new Ratelimit({
                redis,
                limiter: Ratelimit.fixedWindow(30, "86400 s"),
                prefix: "portfolio-chat:daily",
                analytics: false,
                timeout: 3000,
            }),

        };
    }

    return limiters;
}

export async function checkChatRateLimit(request) {

    const { perIp, daily } = getLimiters();

    const ip = request.headers
        .get("x-vercel-forwarded-for")
        ?.split(",")[0]
        .trim() || "unknown";

    // Hash the IP address before sending it to Redis.
    const identifier = createHmac(
        "sha256",
        process.env.CHAT_RATE_LIMIT_SECRET
    )
        .update(ip)
        .digest("hex");

    const checks = [
        {
            limiter: perIp,
            identifier,
            message: "Too many requests. Please try again later.",
        },
        {
            limiter: daily,
            identifier: "all-visitors",
            message: "The chatbot's daily usage limit has been reached.",
        },
    ];

    for (const check of checks) {

        const result = await check.limiter.limit(
            check.identifier
        );

        if (result.reason === "timeout") {
            throw new Error("Rate limit check timed out.");
        }

        if (!result.success) {

            const retryAfter = Math.max(
                1,
                Math.ceil(
                    (result.reset - Date.now()) / 1000
                )
            );

            return {
                allowed: false,
                message: check.message,
                retryAfter,
            };
        }
    }

    return { allowed: true };
}