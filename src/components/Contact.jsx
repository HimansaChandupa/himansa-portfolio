
import { profile } from "../data/profile";

export default function Contact() {

    const contactLinks = [
        {
            title: "Email",            
            description: profile.email,
            icon: "✉",
            href: profile.email
                ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`
                : "",
        },
        {
            title: "LinkedIn",
            description: "Connect with me",
            icon: "devicon-linkedin-plain",
            href: profile.linkedin,
        },
        {
            title: "GitHub",
            description: "Explore my projects",
            icon: "devicon-github-original",
            href: profile.github,
        },
    ];

    return (
        <section
            id="contact"
            className="scroll-mt-24 border-t border-white/10
            bg-[#0d1421] py-20"
        >
            <div className="page-width text-center">

                <h2 className="section-title">
                    Let's Connect
                </h2>

                <p className="mx-auto mt-4 max-w-2xl
                leading-relaxed text-slate-400">
                    I am open to software engineering internships,
                    professional opportunities, and collaborations.
                    Feel free to get in touch with me.
                </p>

                {/* Contact Cards */}

                <div className="mx-auto mt-10 grid max-w-4xl
                gap-5 sm:grid-cols-3">

                    {contactLinks
                        .filter((item) => item.href)
                        .map((item) => (

                            <a
                                key={item.title}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group rounded-2xl border
                                border-white/10 bg-[#101829] p-7
                                transition-all duration-300
                                hover:-translate-y-1
                                hover:border-violet-400/50"
                            >

                                {item.title === "Email" ? (
                                    <span
                                        aria-hidden="true"
                                        className="text-4xl text-violet-300"
                                    >
                                        {item.icon}
                                    </span>
                                ) : (
                                    <i
                                        aria-hidden="true"
                                        className={`${item.icon}
                                        text-4xl text-violet-300`}
                                    />
                                )}

                                <h3 className="mt-4 text-lg
                                font-semibold text-white">
                                    {item.title}
                                </h3>

                                <p className="mt-2 text-sm text-slate-400">
                                    {item.description}
                                </p>

                            </a>
                        ))}
                </div>

                {/* CV Download Button */}

                {profile.cv && (
                    <div className="mt-10">
                        <a
                            href={profile.cv}
                            download="Himansa-Chandupa-CV.pdf"
                            className="inline-flex items-center gap-3
                            rounded-lg bg-violet-400 px-6 py-4
                            font-semibold text-slate-950
                            transition-colors hover:bg-violet-300"
                        >
                            <span aria-hidden="true">↓</span>
                            Download CV
                        </a>
                    </div>
                )}

            </div>
        </section>
    );
}
