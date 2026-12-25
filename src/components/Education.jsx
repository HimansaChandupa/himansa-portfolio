
import {
    education,
    certifications,
} from "../data/education";

export default function Education() {
    return (
        <section
            id="education"
            className="page-width scroll-mt-24 py-20"
        >
            <h2 className="section-title">
                Education & Certifications
            </h2>

            <p className="mt-3 text-slate-400">
                My academic background and professional learning journey.
            </p>

            <div className="mt-10 grid gap-10 lg:grid-cols-2">

                {/* Education Section */}

                <div>
                    <h3 className="mb-6 text-2xl font-semibold text-violet-300">
                        Education
                    </h3>

                    <div className="space-y-5">
                        {education.map((item) => (
                            <article
                                key={item.id}
                                className="rounded-2xl border border-white/10
                                bg-[#101829] p-6 transition-colors
                                hover:border-violet-400/50"
                            >
                                <span className="text-xs font-medium
                                text-violet-300">
                                    {item.period}
                                </span>

                                <h4 className="mt-3 text-lg
                                font-semibold text-white">
                                    {item.title}
                                </h4>

                                <p className="mt-1 text-violet-300">
                                    {item.institution}
                                </p>

                                <p className="mt-4 text-sm leading-relaxed
                                text-slate-300">
                                    {item.description}
                                </p>

                                {item.subjects.length > 0 && (
                                    <div className="mt-5 flex flex-wrap gap-2">
                                        {item.subjects.map((subject) => (
                                            <span
                                                key={subject}
                                                className="tech-tag"
                                            >
                                                {subject}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </article>
                        ))}
                    </div>
                </div>

                {/* Certifications Section */}

                <div id="certifications" className="scroll-mt-24">
                    <h3 className="mb-6 text-2xl font-semibold text-violet-300">
                        Certifications
                    </h3>

                    <div className="space-y-5">
                        {certifications.map((cert) => (
                            <article
                                key={cert.id}
                                className="rounded-2xl border border-white/10
                                bg-[#101829] p-6 transition-colors
                                hover:border-violet-400/50"
                            >
                                <span className="rounded-full bg-emerald-400/10
                                px-3 py-1 text-xs text-emerald-400">
                                    Completed
                                </span>

                                <h4 className="mt-5 text-xl
                                font-semibold text-white">
                                    {cert.title}
                                </h4>

                                <p className="mt-2 text-violet-300">
                                    {cert.issuer}
                                </p>

                                {cert.date && (
                                    <p className="mt-2 text-xs text-slate-400">
                                        Issued: {cert.date}
                                    </p>
                                )}

                                <p className="mt-4 text-sm leading-relaxed
                                text-slate-300">
                                    {cert.description}
                                </p>

                                <div className="mt-5 flex flex-wrap gap-4">

                                    {cert.credentialUrl && (
                                        <a
                                            href={cert.credentialUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm font-semibold
                                            text-violet-300 hover:text-white"
                                        >
                                            Verify Credential ↗
                                        </a>
                                    )}

                                    {cert.certificate && (
                                        <a
                                            href={cert.certificate}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm font-semibold
                                            text-violet-300 hover:text-white"
                                        >
                                            View Certificate ↗
                                        </a>
                                    )}

                                </div>
                            </article>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
