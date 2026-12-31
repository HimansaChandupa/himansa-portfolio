import { portfolioKnowledge } from "./portfolioKnowledge.js";

const approvedProjects = [
    {
        title: "CampusHub",
        aliases: ["campushub", "campus hub"],
        facts: "A campus management web application using PHP, MySQL, JavaScript and Bootstrap. Features include student records, events, registrations and announcements.",
    },
    {
        title: "GlowCeylon",
        aliases: ["glowceylon", "glow ceylon"],
        facts: "A beauty and cosmetics mobile shopping application developed using React Native, Expo and Firebase. Includes product browsing, shopping cart and order management.",
    },
    {
        title: "Car Booking System",
        aliases: ["car booking", "car rental"],
        facts: "A desktop vehicle management application using Java Swing, JDBC and MySQL. Includes vehicle, customer, booking, return and payment management. Invoice generation is an unfinished prototype.",
    },
    {
        title: "SkillHub Training Portal",
        aliases: ["skillhub", "skill hub"],
        facts: "A Java web application developed using JSP and Servlets for a training portal, using in-memory data storage.",
    },
    {
        title: "DemoBlaze Test Automation",
        aliases: ["demoblaze", "demo blaze", "selenium"],
        facts: "An automated web testing project using Java, Selenium, TestNG and Maven.",
    },
];

function findProject(text) {
    const question = text.toLowerCase();

    return approvedProjects.find((project) =>
        project.aliases.some((alias) =>
            question.includes(alias)
        )
    );
}

export function resolveDemoQuestion(message, history) {

    const question = message.toLowerCase();

    let project = findProject(message);

    // Identify a project from recent conversation history.
    if (
        !project &&
        /\b(it|that project|this project)\b/.test(question) &&
        Array.isArray(history)
    ) {

        for (const item of history.slice(-6).reverse()) {

            if (item?.role !== "user") continue;

            const text = item.content ?? item.text;

            if (typeof text === "string") {
                project = findProject(text.slice(0, 400));
            }

            if (project) break;
        }
    }

    if (project) {

        const focus =
            /technolog|stack|language|framework/.test(question)
                ? "the technology stack"
                : "the purpose and key features";

        return {
            title: project.title,
            prompt: `Explain ${focus} of this software project.
Use only these approved facts: ${project.facts}`,
        };
    }

    if (/certificate|certification/.test(question)) {

        return {
            reply: portfolioKnowledge.certifications
                .map((item) =>
                    `${item.title} — ${item.issuer}`
                )
                .join("\n\n"),
        };
    }

    if (/education|degree|qualification/.test(question)) {

        return {
            reply: portfolioKnowledge.education
                .map((item) =>
                    `${item.title} — ${item.institution}`
                )
                .join("\n\n"),
        };
    }

    if (/contact|email|cv|resume|linkedin/.test(question)) {

        return {
            reply: "Please visit the Contact section or use the Download CV button on the portfolio.",
        };
    }

    if (/skills|programming|languages/.test(question)) {

        return {
            prompt: "Explain these software development technologies concisely: Java, Python, PHP, JavaScript, React, React Native, MySQL, Firebase and Selenium.",
        };
    }

    if (/projects|applications/.test(question)) {

        return {
            reply: portfolioKnowledge.projects
                .map((item) => `• ${item.title}`)
                .join("\n"),
        };
    }

    if (/^(hi|hello|hey)[!. ]*$/.test(question)) {

        return {
            reply: "Hello! Ask me about the technologies or features of a portfolio project.",
        };
    }

    return {
        reply: "Ask me about a specific project, technical skills, education or certifications.",
    };
}