
export default function About() {
    const interests = [
        {
            title: "Web Development",
            description:
                "Building responsive and database-driven web applications.",
        },
        {
            title: "Software Development",
            description:
                "Developing desktop applications and practical software solutions.",
        },
        {
            title: "Software Testing",
            description:
                "Exploring automated testing and software quality assurance.",
        },
    ];

    return (
        <section
            id="about"
            className="page-width scroll-mt-24 py-20"
        >
            <h2 className="section-title">
                About Me
            </h2>

            <div className="mt-10 grid gap-10 md:grid-cols-2">

                <div className="space-y-5 text-slate-300 leading-relaxed">
                    <p>
                        I am a Software Engineering Student
                        with a strong interest in programming,
                        application development, and emerging
                        technologies.
                    </p>

                    <p>
                        Through my academic and personal projects,
                        I have gained practical experience in
                        Java, Python, PHP, JavaScript, and MySQL.
                        I enjoy applying my knowledge to solve
                        real-world problems.
                    </p>

                    <p>
                        My goal is to continuously improve my
                        technical skills and grow into a
                        professional software engineer.
                    </p>
                </div>

                <div className="space-y-4">
                    {interests.map((interest) => (
                        <div
                            key={interest.title}
                            className="rounded-xl border border-white/10
                            bg-[#101829] p-5 transition-colors
                            hover:border-violet-400/50"
                        >
                            <h3 className="font-semibold text-violet-300">
                                {interest.title}
                            </h3>

                            <p className="mt-2 text-sm text-slate-300">
                                {interest.description}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
