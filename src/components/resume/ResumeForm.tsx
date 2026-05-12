import React, { useState } from 'react';
import { Plus, Trash2, Sparkles, Key, Loader2, Settings, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useResumeStore } from '../../lib/store';
import { improveBulletPointsWithGemini } from '../../lib/ai';

export function ResumeForm() {
    const store = useResumeStore();
    const [isImproving, setIsImproving] = useState<Record<string, boolean>>({});
    const [showAiSettings, setShowAiSettings] = useState(false);

    const handleImprove = async (id: string, description: string[]) => {
        if (!store.apiKey) {
            alert('Please set your Gemini API Key in the AI Assistant Settings first.');
            setShowAiSettings(true);
            return;
        }

        const text = description.join('\n').trim();
        if (!text) {
            alert('Please write a basic description first before improving.');
            return;
        }

        try {
            setIsImproving(prev => ({ ...prev, [id]: true }));
            const improved = await improveBulletPointsWithGemini(text, store.apiKey);
            store.updateExperience(id, { description: improved });
            store.setApiKeyError(null);
        } catch (error: any) {
            let errorMessage = `Failed to improve with AI: ${error.message}`;
            
            if (error.message.includes('API_KEY_INVALID') || error.message.includes('400')) {
                errorMessage = "The API Key provided is invalid. Please check the AI Assistant Settings at the top of the form.";
                store.setApiKeyError(errorMessage);
                setShowAiSettings(true);
            }
            
            alert(errorMessage);
        } finally {
            setIsImproving(prev => ({ ...prev, [id]: false }));
        }
    };

    // Basic Info Handlers
    const handlePersonalInfoChange = (field: keyof typeof store.personalInfo, value: string) => {
        store.updatePersonalInfo({ [field]: value });
    };

    // Experience Handlers
    const addExperience = () => {
        store.addExperience({
            id: crypto.randomUUID(),
            company: '',
            position: '',
            startDate: '',
            endDate: '',
            description: [],
        });
    };

    const updateExperience = (id: string, field: keyof typeof store.experience[0], value: any) => {
        if (field === 'description') {
            const arr = Array.isArray(value) ? value : typeof value === 'string' ? value.split('\n') : [];
            store.updateExperience(id, { [field]: arr });
        } else {
            store.updateExperience(id, { [field]: value });
        }
    };

    const removeExperience = (id: string) => {
        store.removeExperience(id);
    };

    // Education Handlers
    const addEducation = () => {
        store.addEducation({
            id: crypto.randomUUID(),
            school: '',
            degree: '',
            field: '',
            startDate: '',
            endDate: '',
        });
    };

    const updateEducation = (id: string, field: keyof typeof store.education[0], value: string) => {
        store.updateEducation(id, { [field]: value });
    };

    const removeEducation = (id: string) => {
        store.removeEducation(id);
    };

    // Skills Handlers
    const handleSkillsChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const skillsList = e.target.value.split(',').map((skill) => skill.trim());
        store.updateSkills(skillsList);
    };

    return (
        <div className="space-y-8">
            {/* Error Banner */}
            <AnimatePresence>
                {store.apiKeyError && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-2xl p-4 flex gap-3 items-start shadow-sm"
                    >
                        <div className="p-2 bg-red-100 dark:bg-red-900/40 rounded-xl text-red-600 dark:text-red-400">
                            <X className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-sm font-bold text-red-900 dark:text-red-200">Invalid API Key</h3>
                            <p className="text-xs text-red-700 dark:text-red-300 mt-1 leading-relaxed">
                                {store.apiKeyError}
                            </p>
                        </div>
                        <button 
                            onClick={() => store.setApiKeyError(null)}
                            className="text-red-400 hover:text-red-600 dark:hover:text-red-200"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* AI Settings Section */}
            <motion.section 
                initial={false}
                animate={showAiSettings ? "open" : "closed"}
                className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden transition-all duration-300"
            >
                <button 
                    onClick={() => setShowAiSettings(!showAiSettings)}
                    className="w-full flex items-center justify-between p-5 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors group"
                >
                    <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-xl transition-colors ${store.apiKey ? 'bg-green-500/10 text-green-600' : 'bg-primary-500/10 text-primary-600'}`}>
                            <Sparkles className="w-5 h-5" />
                        </div>
                        <div className="text-left">
                            <h2 className="font-bold text-zinc-900 dark:text-zinc-50">AI Assistant Settings</h2>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                {store.apiKey ? '✅ API Key Configured' : '⚡ Enter API Key to unlock AI features'}
                            </p>
                        </div>
                    </div>
                    <Settings className={`w-5 h-5 text-zinc-400 group-hover:text-primary-500 transition-all duration-500 ${showAiSettings ? 'rotate-180 text-primary-500' : ''}`} />
                </button>

                <AnimatePresence>
                    {showAiSettings && (
                        <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                            <div className="px-5 pb-6 space-y-4 pt-1 border-t border-zinc-100 dark:border-zinc-800/50">
                                <div className="p-4 bg-zinc-50 dark:bg-zinc-950/50 rounded-xl border border-zinc-200 dark:border-zinc-800/50">
                                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                        Use Google Gemini to automatically rewrite your experience into professional bullet points. Get your key for free from Google AI Studio.
                                    </p>
                                </div>
                                
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 dark:text-zinc-500 uppercase tracking-wider ml-1">Gemini API Key</label>
                                    <div className="flex gap-3">
                                        <div className="relative flex-1 group">
                                            <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 group-focus-within:text-primary-500 transition-colors" />
                                            <input
                                                type="password"
                                                value={store.apiKey}
                                                onChange={(e) => store.setApiKey(e.target.value)}
                                                placeholder="AIzaSy..."
                                                className="w-full pl-10 pr-4 py-3 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-zinc-900 dark:text-zinc-100 text-sm transition-all"
                                            />
                                        </div>
                                        <a
                                            href="https://aistudio.google.com/app/apikey"
                                            target="_blank"
                                            rel="noreferrer"
                                            className="px-5 py-3 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-xl text-sm font-bold hover:scale-[1.02] active:scale-[0.98] transition-all whitespace-nowrap shadow-lg shadow-zinc-900/10 dark:shadow-white/5"
                                        >
                                            Get Free Key
                                        </a>
                                    </div>
                                    <p className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-2 px-1">
                                        * Your key is stored only in your browser's local storage.
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.section>

            {/* Basic Info Section */}
            <section className="space-y-4">
                <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 border-b border-zinc-200 dark:border-zinc-800 pb-2">Basic Information</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Full Name</label>
                        <input
                            type="text"
                            value={store.personalInfo.fullName}
                            onChange={(e) => handlePersonalInfoChange('fullName', e.target.value)}
                            className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 transition-colors"
                            placeholder="John Doe"
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Email</label>
                        <input
                            type="email"
                            value={store.personalInfo.email}
                            onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
                            className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                            placeholder="john@example.com"
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Phone</label>
                        <input
                            type="tel"
                            value={store.personalInfo.phone}
                            onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
                            className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                            placeholder="+1 (555) 000-0000"
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Location</label>
                        <input
                            type="text"
                            value={store.personalInfo.location}
                            onChange={(e) => handlePersonalInfoChange('location', e.target.value)}
                            className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                            placeholder="San Francisco, CA"
                        />
                    </div>

                    <div className="space-y-1 md:col-span-2">
                        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Website</label>
                        <input
                            type="url"
                            value={store.personalInfo.website || ''}
                            onChange={(e) => handlePersonalInfoChange('website', e.target.value)}
                            className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                            placeholder="https://yourwebsite.com"
                        />
                    </div>

                    <div className="space-y-1 md:col-span-2">
                        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Professional Summary</label>
                        <textarea
                            value={store.personalInfo.summary}
                            onChange={(e) => handlePersonalInfoChange('summary', e.target.value)}
                            rows={3}
                            className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-zinc-900 dark:text-zinc-100 transition-colors custom-scrollbar"
                            placeholder="Passionate developer with 5+ years of experience..."
                        />
                    </div>
                </div>
            </section>

            {/* Experience Section */}
            <section className="space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2">
                    <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Experience</h2>
                    <button
                        onClick={addExperience}
                        className="flex items-center text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors pt-1"
                    >
                        <Plus className="w-4 h-4 mr-1" />
                        Add Experience
                    </button>
                </div>

                <div className="space-y-6">
                    {store.experience.map((exp) => (
                        <div key={exp.id} className="relative p-4 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900/50">
                            <button
                                onClick={() => removeExperience(exp.id)}
                                className="absolute top-4 right-4 text-zinc-400 hover:text-red-500 transition-colors"
                                title="Remove Experience"
                            >
                                <Trash2 className="w-5 h-5" />
                            </button>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Company</label>
                                    <input
                                        type="text"
                                        value={exp.company}
                                        onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                                        className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Position</label>
                                    <input
                                        type="text"
                                        value={exp.position}
                                        onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                                        className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Start Date</label>
                                    <input
                                        type="text"
                                        value={exp.startDate}
                                        onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                                        className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                                        placeholder="e.g. Jan 2020"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">End Date</label>
                                    <input
                                        type="text"
                                        value={exp.endDate}
                                        onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                                        className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                                        placeholder="e.g. Present"
                                    />
                                </div>
                                <div className="space-y-1 md:col-span-2">
                                    <div className="flex justify-between items-center mb-1">
                                        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Description (Bullet Points)</label>
                                        <button
                                            onClick={() => handleImprove(exp.id, exp.description)}
                                            disabled={isImproving[exp.id]}
                                            className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 bg-gradient-to-r from-primary-500 to-indigo-500 hover:from-primary-600 hover:to-indigo-600 text-white rounded shadow-sm transition-all disabled:opacity-70"
                                            title="Rewrite description with AI"
                                        >
                                            {isImproving[exp.id] ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                                            {isImproving[exp.id] ? 'Improving...' : 'Improve with AI'}
                                        </button>
                                    </div>
                                    <textarea
                                        value={exp.description.join('\n')}
                                        onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                                        rows={3}
                                        className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-zinc-900 dark:text-zinc-100 transition-colors custom-scrollbar"
                                        placeholder="Describe your responsibilities and achievements..."
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                    {store.experience.length === 0 && (
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 italic">No experience added yet. Click &quot;Add Experience&quot; to begin.</p>
                    )}
                </div>
            </section>

            {/* Education Section */}
            <section className="space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2">
                    <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Education</h2>
                    <button
                        onClick={addEducation}
                        className="flex items-center text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors pt-1"
                    >
                        <Plus className="w-4 h-4 mr-1" />
                        Add Education
                    </button>
                </div>

                <div className="space-y-6">
                    {store.education.map((edu) => (
                        <div key={edu.id} className="relative p-4 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900/50">
                            <button
                                onClick={() => removeEducation(edu.id)}
                                className="absolute top-4 right-4 text-zinc-400 hover:text-red-500 transition-colors"
                                title="Remove Education"
                            >
                                <Trash2 className="w-5 h-5" />
                            </button>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">School/University</label>
                                    <input
                                        type="text"
                                        value={edu.school}
                                        onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                                        className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Degree</label>
                                    <input
                                        type="text"
                                        value={edu.degree}
                                        onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                                        className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Field</label>
                                    <input
                                        type="text"
                                        value={edu.field}
                                        onChange={(e) => updateEducation(edu.id, 'field', e.target.value)}
                                        className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Start Date</label>
                                    <input
                                        type="text"
                                        value={edu.startDate}
                                        onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                                        className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                                        placeholder="e.g. Sep 2016"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">End Date</label>
                                    <input
                                        type="text"
                                        value={edu.endDate}
                                        onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                                        className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-zinc-900 dark:text-zinc-100 transition-colors"
                                        placeholder="e.g. May 2020"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                    {store.education.length === 0 && (
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 italic">No education added yet. Click &quot;Add Education&quot; to begin.</p>
                    )}
                </div>
            </section>

            {/* Skills Section */}
            <section className="space-y-4">
                <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 border-b border-zinc-200 dark:border-zinc-800 pb-2">Skills</h2>
                <div className="space-y-1">
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Comma-separated skills</label>
                    <textarea
                        value={store.skills.join(', ')}
                        onChange={handleSkillsChange}
                        rows={2}
                        className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-zinc-900 dark:text-zinc-100 transition-colors custom-scrollbar"
                        placeholder="React, TypeScript, Node.js, Tailwind CSS..."
                    />
                </div>
            </section>
        </div>
    );
}
