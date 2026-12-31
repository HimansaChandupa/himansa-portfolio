
import { useState, useEffect, useRef } from "react";
import { Bot, MessageCircle, Send, X } from "lucide-react";

export default function ChatBot() {

    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [messages, setMessages] = useState([
        {
            role: "assistant",
            text: "Hi! I'm Himansa's AI portfolio assistant. Ask me about his projects, skills, education or certifications.",
        },
    ]);

    const chatRef = useRef(null);

    const suggestions = [
        "What are Himansa's projects?",
        "What are his technical skills?",
        "What certifications does he have?",
    ];

    useEffect(() => {
        if (chatRef.current) {
            chatRef.current.scrollTop =
                chatRef.current.scrollHeight;
        }
    }, [messages, loading, isOpen, error]);

    const sendMessage = async (value) => {

        const question = value.trim();

        if (!question || loading) return;

        setError("");
        setInput("");
        setLoading(true);

        const history = messages.slice(1).slice(-6);

        setMessages((prev) => [
            ...prev,
            {
                role: "user",
                text: question,
            },
        ]);

        try {

            const response = await fetch("/api/chat", {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                },

                body: JSON.stringify({
                    message: question,
                    history: history,
                }),
            });

            const data = await response.json().catch(() => null);

            // Handle rate limiting.
            if (response.status === 429) {

                setError(
                    data?.error ||
                    "The AI assistant has reached a usage limit. Please try again later."
                );

                return;
            }

            // Handle regional restrictions.
            if (response.status === 403) {

                setError(
                    "The AI assistant is unavailable in your region."
                );

                return;
            }

            // Handle other API errors.
            if (!response.ok) {

                throw new Error(
                    data?.error ||
                    `API request failed (${response.status})`
                );
            }

            // Validate the assistant's reply.
            if (
                typeof data?.reply !== "string" ||
                !data.reply.trim()
            ) {

                throw new Error(
                    "The server returned an invalid or empty reply."
                );
            }

            // Display the assistant's reply.
            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    text: data.reply,
                },
            ]);

        } catch (err) {

            console.error("Chat error:", err.message);

            setError(
                err.message ||
                "Unable to get an AI response. Please try again."
            );

        } finally {

            setLoading(false);

        }
    };

    return (
        <>
            {/* Floating Chat Button */}

            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle AI assistant"
                aria-expanded={isOpen}
                className="fixed bottom-5 right-5 z-50
                flex h-14 w-14 items-center justify-center
                rounded-full bg-violet-500 text-white
                shadow-lg shadow-violet-500/30
                transition-all duration-300
                hover:scale-110 hover:bg-violet-400"
            >
                {isOpen ? <X size={26} /> : <MessageCircle size={26} />}
            </button>

            {/* Chat Window */}

            {isOpen && (
                <section
                    aria-label="Portfolio AI assistant"
                    className="fixed bottom-24 left-4 right-4 z-50
                    flex h-[520px] max-h-[70dvh] flex-col
                    overflow-hidden rounded-2xl border
                    border-white/10 bg-[#101829] shadow-2xl
                    sm:left-auto sm:right-5 sm:w-96"
                >

                    {/* Chat Header */}

                    <div className="flex items-center justify-between
                    border-b border-white/10 bg-[#0B101B] p-4">

                        <div className="flex items-center gap-3">

                            <div className="rounded-xl
                            bg-violet-500/20 p-3 text-violet-300">
                                <Bot size={25} />
                            </div>

                            <div>
                                <h3 className="font-semibold text-white">
                                    Himansa AI Assistant
                                </h3>

                                <p className="text-xs text-slate-400">
                                    Portfolio assistant
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            aria-label="Close chat"
                            onClick={() => setIsOpen(false)}
                            className="text-slate-400 hover:text-white"
                        >
                            <X size={22} />
                        </button>

                    </div>

                    {/* Chat Messages */}

                    <div
                        ref={chatRef}
                        role="log"
                        aria-live="polite"
                        className="min-h-0 flex-1 space-y-4
                        overflow-y-auto p-4"
                    >

                        {messages.map((message, index) => (

                            <div
                                key={index}
                                className={`flex ${message.role === "user"
                                    ? "justify-end"
                                    : "justify-start"
                                    }`}
                            >

                                <div
                                    className={`max-w-[90%] rounded-2xl
                                    px-4 py-3 text-sm leading-relaxed
                                    whitespace-pre-wrap break-words ${message.role === "user"
                                            ? "bg-violet-600 text-white"
                                            : "bg-[#1e293b] text-slate-200"
                                        }`}
                                >
                                    {message.text}
                                </div>

                            </div>

                        ))}

                        {/* Suggested Questions */}

                        {messages.length === 1 && (
                            <div className="flex flex-wrap gap-2">

                                {suggestions.map((question) => (
                                    <button
                                        key={question}
                                        type="button"
                                        onClick={() => sendMessage(question)}
                                        disabled={loading}
                                        className="rounded-xl border
                                        border-violet-400/30 px-3 py-2
                                        text-xs text-violet-300
                                        hover:bg-violet-500/10"
                                    >
                                        {question}
                                    </button>
                                ))}

                            </div>
                        )}

                        {/* Loading Animation */}

                        {loading && (
                            <div className="flex w-fit items-center
                            gap-2 rounded-xl bg-[#1e293b] p-4">

                                {[0, 1, 2].map((dot) => (
                                    <span
                                        key={dot}
                                        className="h-2 w-2 animate-bounce
                                        rounded-full bg-violet-300"
                                        style={{
                                            animationDelay: `${dot * 150}ms`,
                                        }}
                                    />
                                ))}

                                <span className="sr-only">
                                    Generating response
                                </span>

                            </div>
                        )}

                        {error && (
                            <p role="alert" className="text-sm text-red-400">
                                {error}
                            </p>
                        )}

                    </div>

                    {/* Message Input */}

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            sendMessage(input);
                        }}
                        className="flex items-center gap-2
                        border-t border-white/10 p-3"
                    >

                        <input
                            type="text"
                            aria-label="Your question"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask a question..."
                            maxLength={400}
                            disabled={loading}
                            className="min-w-0 flex-1 rounded-xl
                            border border-white/10 bg-[#0B101B]
                            px-4 py-3 text-sm text-white outline-none
                            focus:border-violet-400"
                        />

                        <button
                            type="submit"
                            aria-label="Send message"
                            disabled={loading || !input.trim()}
                            className="rounded-xl bg-violet-500 p-3
                            text-white transition-colors
                            hover:bg-violet-400
                            disabled:opacity-50"
                        >
                            <Send size={19} />
                        </button>

                    </form>

                    <p className="px-3 pb-3 text-center
                    text-[10px] text-slate-400">
                        Powered by Gemini. Do not share sensitive information.
                    </p>

                </section>
            )}
        </>
    );
}
