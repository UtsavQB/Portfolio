import { Globe, Mail, Phone, MapPin } from 'lucide-react';
import { useResumeStore } from '../../../lib/store';

export function CreativeTemplate() {
    const store = useResumeStore();
    const { personalInfo, experience, education, skills } = store;

    return (
        <div className="w-full h-full bg-[#fdfcfb] text-zinc-800 font-sans p-0 flex break-words">
            {/* Sidebar */}
            <div className="w-1/3 bg-[#2d3748] text-white p-8 flex flex-col h-full shrink-0">
                <div className="mb-8">
                    <h1 className="text-3xl font-extrabold tracking-tighter text-white mb-1 leading-tight">
                        {personalInfo.fullName || 'Your Name'}
                    </h1>
                </div>

                <div className="space-y-4 text-sm text-zinc-300 mb-12">
                    {personalInfo.email && (
                        <div className="flex items-center gap-3"><Mail className="w-4 h-4 text-primary-400" /> <span className="break-all">{personalInfo.email}</span></div>
                    )}
                    {personalInfo.phone && (
                        <div className="flex items-center gap-3"><Phone className="w-4 h-4 text-primary-400" /> <span>{personalInfo.phone}</span></div>
                    )}
                    {personalInfo.location && (
                        <div className="flex items-center gap-3"><MapPin className="w-4 h-4 text-primary-400" /> <span>{personalInfo.location}</span></div>
                    )}
                    {personalInfo.website && (
                        <div className="flex items-center gap-3">
                            <Globe className="w-4 h-4 text-primary-400" />
                            <a href={personalInfo.website} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">{personalInfo.website.replace(/^https?:\/\//, '')}</a>
                        </div>
                    )}
                </div>

                <div className="mt-auto">
                    <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-widest border-b border-zinc-600 pb-2">Skills</h3>
                    <div className="flex flex-col gap-2">
                        {(skills && skills.length > 0 ? skills : ['React', 'TypeScript', 'Node.js', 'Tailwind CSS']).map((skill, i) => (
                            <div key={i} className="text-sm text-zinc-300 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-primary-400 rounded-full" />
                                {skill}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="w-2/3 p-8 bg-white flex flex-col gap-8 h-full">
                {(personalInfo.summary || !personalInfo.fullName) && (
                    <section>
                        <h3 className="text-lg font-bold text-[#2d3748] mb-3 uppercase tracking-widest flex items-center gap-2">
                            <span className="w-8 h-[2px] bg-primary-500" /> Profile
                        </h3>
                        <p className="text-sm text-zinc-600 leading-relaxed whitespace-pre-line">
                            {personalInfo.summary || 'Write a short professional summary highlighting your key achievements and goals.'}
                        </p>
                    </section>
                )}

                <section>
                    <h3 className="text-lg font-bold text-[#2d3748] mb-5 uppercase tracking-widest flex items-center gap-2">
                        <span className="w-8 h-[2px] bg-primary-500" /> Experience
                    </h3>
                    <div className="space-y-6">
                        {experience.length > 0 ? (
                            experience.map((exp) => (
                                <div key={exp.id} className="relative pl-6 border-l-2 border-zinc-100">
                                    <div className="absolute w-3 h-3 bg-primary-500 rounded-full -left-[7.5px] top-1.5 ring-4 ring-white" />
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h4 className="font-bold text-zinc-800">{exp.position}</h4>
                                    </div>
                                    <div className="text-sm font-medium text-primary-600 mb-1 flex justify-between">
                                        <span>{exp.company}</span>
                                        <span className="text-xs text-zinc-500 font-normal">
                                            {exp.startDate} {exp.endDate ? `- ${exp.endDate}` : ''}
                                        </span>
                                    </div>
                                    <p className="text-sm text-zinc-600 leading-relaxed whitespace-pre-line mt-2">
                                        {exp.description.join('\n')}
                                    </p>
                                </div>
                            ))
                        ) : (
                            <div className="relative pl-6 border-l-2 border-zinc-100">
                                <div className="absolute w-3 h-3 bg-primary-500 rounded-full -left-[7.5px] top-1.5 ring-4 ring-white" />
                                <h4 className="font-bold text-zinc-800">Software Engineer</h4>
                                <div className="text-sm font-medium text-primary-600 mb-1 flex justify-between">
                                    <span>Example Tech Corp</span>
                                    <span className="text-xs text-zinc-500 font-normal">Jan 2020 - Present</span>
                                </div>
                                <p className="text-sm text-zinc-600 leading-relaxed mt-2">
                                    - Developed and maintained critical web applications.<br />
                                    - Improved application performance by 40%.
                                </p>
                            </div>
                        )}
                    </div>
                </section>

                <section>
                    <h3 className="text-lg font-bold text-[#2d3748] mb-5 uppercase tracking-widest flex items-center gap-2">
                        <span className="w-8 h-[2px] bg-primary-500" /> Education
                    </h3>
                    <div className="space-y-5">
                        {education && education.length > 0 ? (
                            education.map((edu) => (
                                <div key={edu.id} className="relative pl-6">
                                    <div className="absolute w-2 h-2 bg-zinc-300 rounded-full -left-[4px] top-2" />
                                    <h4 className="font-bold text-zinc-800">{edu.degree} in {edu.field}</h4>
                                    <div className="text-sm font-medium text-primary-600 flex justify-between">
                                        <span>{edu.school}</span>
                                        <span className="text-xs text-zinc-500 font-normal">
                                            {edu.startDate} {edu.endDate ? `- ${edu.endDate}` : ''}
                                        </span>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="relative pl-6">
                                <div className="absolute w-2 h-2 bg-zinc-300 rounded-full -left-[4px] top-2" />
                                <h4 className="font-bold text-zinc-800">Bachelor of Science in CS</h4>
                                <div className="text-sm font-medium text-primary-600 flex justify-between">
                                    <span>University of Technology</span>
                                    <span className="text-xs text-zinc-500 font-normal">Sep 2016 - May 2020</span>
                                </div>
                            </div>
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
}
