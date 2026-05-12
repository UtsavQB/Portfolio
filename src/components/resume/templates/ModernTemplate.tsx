import { Globe, Mail, Phone, MapPin } from 'lucide-react';
import { useResumeStore } from '../../../lib/store';

export function ModernTemplate() {
    const store = useResumeStore();
    const { personalInfo, experience, education, skills } = store;

    const SectionHeader = ({ title }: { title: string }) => (
        <h3 className="text-lg font-bold text-zinc-900 pb-1 border-b-2 border-zinc-200 mb-4 uppercase tracking-wider">
            {title}
        </h3>
    );

    return (
        <div className="w-full h-full bg-white text-zinc-900 font-sans p-10 flex flex-col break-words">
            <header className="flex flex-col items-center mb-6 text-center border-b-2 border-zinc-200 pb-6">
                <h1 className="text-4xl font-bold tracking-tight text-zinc-900 mb-1">
                    {personalInfo.fullName || 'Your Name'}
                </h1>
                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-zinc-600 mt-4">
                    {personalInfo.email && (
                        <div className="flex items-center gap-1.5"><Mail className="w-4 h-4" /> {personalInfo.email}</div>
                    )}
                    {personalInfo.phone && (
                        <div className="flex items-center gap-1.5"><Phone className="w-4 h-4" /> {personalInfo.phone}</div>
                    )}
                    {personalInfo.location && (
                        <div className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {personalInfo.location}</div>
                    )}
                    {personalInfo.website && (
                        <div className="flex items-center gap-1.5">
                            <Globe className="w-4 h-4" />
                            <a href={personalInfo.website} target="_blank" rel="noreferrer" className="hover:text-primary-600">{personalInfo.website.replace(/^https?:\/\//, '')}</a>
                        </div>
                    )}
                </div>
            </header>

            <div className="flex flex-col gap-6 flex-1">
                {(personalInfo.summary || !personalInfo.fullName) && (
                    <section>
                        <SectionHeader title="Professional Summary" />
                        <p className="text-sm text-zinc-700 leading-relaxed whitespace-pre-line">
                            {personalInfo.summary || 'Write a short professional summary highlighting your key achievements and goals.'}
                        </p>
                    </section>
                )}

                <section>
                    <SectionHeader title="Experience" />
                    <div className="space-y-5">
                        {experience.length > 0 ? (
                            experience.map((exp) => (
                                <div key={exp.id}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h4 className="font-bold text-zinc-800">{exp.position}</h4>
                                        <span className="text-xs font-medium text-zinc-500 whitespace-nowrap ml-2">
                                            {exp.startDate} {exp.endDate ? `- ${exp.endDate}` : ''}
                                        </span>
                                    </div>
                                    <div className="text-sm font-medium text-primary-600 mb-2">
                                        {exp.company}
                                    </div>
                                    <p className="text-sm text-zinc-700 leading-relaxed whitespace-pre-line break-all overflow-hidden max-w-full">
                                        {exp.description.join('\n')}
                                    </p>
                                </div>
                            ))
                        ) : (
                            <div>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h4 className="font-bold text-zinc-800">Software Engineer</h4>
                                    <span className="text-xs font-medium text-zinc-500 whitespace-nowrap ml-2">Jan 2020 - Present</span>
                                </div>
                                <div className="text-sm font-medium text-primary-600 mb-2">Example Tech Corp</div>
                                <p className="text-sm text-zinc-700 leading-relaxed">
                                    - Developed and maintained critical web applications using React and Node.js.<br />
                                    - Improved application performance by 40% through code optimization and lazy loading.<br />
                                    - Collaborated with cross-functional teams to deliver features on time.
                                </p>
                            </div>
                        )}
                    </div>
                </section>

                <section>
                    <SectionHeader title="Education" />
                    <div className="space-y-4">
                        {education && education.length > 0 ? (
                            education.map((edu) => (
                                <div key={edu.id}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h4 className="font-bold text-zinc-800">{edu.degree} in {edu.field}</h4>
                                        <span className="text-xs font-medium text-zinc-500 whitespace-nowrap ml-2">
                                            {edu.startDate} {edu.endDate ? `- ${edu.endDate}` : ''}
                                        </span>
                                    </div>
                                    <div className="text-sm font-medium text-primary-600 mb-1">
                                        {edu.school}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h4 className="font-bold text-zinc-800">Bachelor of Science in Computer Science</h4>
                                    <span className="text-xs font-medium text-zinc-500 whitespace-nowrap ml-2">Sep 2016 - May 2020</span>
                                </div>
                                <div className="text-sm font-medium text-primary-600 mb-1">University of Technology</div>
                            </div>
                        )}
                    </div>
                </section>

                <section>
                    <SectionHeader title="Skills" />
                    {skills && skills.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                            {skills.map((skill, index) => (
                                skill.trim() && (
                                    <span
                                        key={index}
                                        className="px-2.5 py-1 bg-zinc-100/80 text-zinc-800 text-xs rounded-md font-medium border border-zinc-200"
                                    >
                                        {skill.trim()}
                                    </span>
                                )
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-wrap gap-2">
                            {['React', 'TypeScript', 'Node.js', 'Tailwind', 'Git'].map((skill) => (
                                <span
                                    key={skill}
                                    className="px-2.5 py-1 bg-zinc-100/80 text-zinc-800 text-xs rounded-md font-medium border border-zinc-200"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}
