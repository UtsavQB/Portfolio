import { useResumeStore } from '../../../lib/store';

export function MinimalTemplate() {
    const store = useResumeStore();
    const { personalInfo, experience, education, skills } = store;

    return (
        <div className="w-full h-full bg-white text-black font-serif p-12 flex flex-col break-words">
            <header className="mb-8">
                <h1 className="text-3xl font-normal tracking-wide text-black mb-2 uppercase">
                    {personalInfo.fullName || 'Your Name'}
                </h1>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-600">
                    {personalInfo.email && <span>{personalInfo.email}</span>}
                    {personalInfo.phone && <span>• {personalInfo.phone}</span>}
                    {personalInfo.location && <span>• {personalInfo.location}</span>}
                    {personalInfo.website && <span>• {personalInfo.website.replace(/^https?:\/\//, '')}</span>}
                </div>
            </header>

            <div className="flex flex-col gap-6 flex-1">
                {(personalInfo.summary || !personalInfo.fullName) && (
                    <section>
                        <p className="text-sm text-zinc-800 leading-relaxed whitespace-pre-line italic">
                            {personalInfo.summary || 'Write a short professional summary highlighting your key achievements and goals.'}
                        </p>
                    </section>
                )}

                <section>
                    <h3 className="text-sm font-bold text-black uppercase tracking-widest mb-4">Experience</h3>
                    <div className="space-y-6">
                        {experience.length > 0 ? (
                            experience.map((exp) => (
                                <div key={exp.id}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h4 className="font-semibold text-black">{exp.company}</h4>
                                        <span className="text-xs text-zinc-600">
                                            {exp.startDate} {exp.endDate ? `— ${exp.endDate}` : ''}
                                        </span>
                                    </div>
                                    <div className="text-sm italic text-zinc-700 mb-2">
                                        {exp.position}
                                    </div>
                                    <p className="text-sm text-zinc-800 leading-relaxed whitespace-pre-line pl-4 border-l border-zinc-200 break-all overflow-hidden max-w-full">
                                        {exp.description.join('\n')}
                                    </p>
                                </div>
                            ))
                        ) : (
                            <div>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h4 className="font-semibold text-black">Example Tech Corp</h4>
                                    <span className="text-xs text-zinc-600">Jan 2020 — Present</span>
                                </div>
                                <div className="text-sm italic text-zinc-700 mb-2">Software Engineer</div>
                                <p className="text-sm text-zinc-800 leading-relaxed pl-4 border-l border-zinc-200">
                                    - Developed and maintained critical web applications.<br />
                                    - Improved application performance by 40%.
                                </p>
                            </div>
                        )}
                    </div>
                </section>

                <section>
                    <h3 className="text-sm font-bold text-black uppercase tracking-widest mb-4">Education</h3>
                    <div className="space-y-4">
                        {education && education.length > 0 ? (
                            education.map((edu) => (
                                <div key={edu.id} className="flex justify-between items-baseline">
                                    <div>
                                        <h4 className="font-semibold text-black">{edu.school}</h4>
                                        <div className="text-sm italic text-zinc-700">{edu.degree} in {edu.field}</div>
                                    </div>
                                    <span className="text-xs text-zinc-600">
                                        {edu.startDate} {edu.endDate ? `— ${edu.endDate}` : ''}
                                    </span>
                                </div>
                            ))
                        ) : (
                            <div className="flex justify-between items-baseline">
                                <div>
                                    <h4 className="font-semibold text-black">University of Technology</h4>
                                    <div className="text-sm italic text-zinc-700">Bachelor of Science in Computer Science</div>
                                </div>
                                <span className="text-xs text-zinc-600">Sep 2016 — May 2020</span>
                            </div>
                        )}
                    </div>
                </section>

                <section>
                    <h3 className="text-sm font-bold text-black uppercase tracking-widest mb-4">Skills</h3>
                    <p className="text-sm text-zinc-800 leading-relaxed">
                        {skills && skills.length > 0
                            ? skills.join(', ')
                            : 'React, TypeScript, Node.js, Tailwind, Git'}
                    </p>
                </section>
            </div>
        </div>
    );
}
