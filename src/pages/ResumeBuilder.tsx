import { useRef, useEffect, useState } from 'react';
import { Download, LayoutTemplate, Upload, FileJson } from 'lucide-react';
import { ResumeForm } from '../components/resume/ResumeForm';
import { ResumePreview } from '../components/resume/ResumePreview';
import { ResumeAssistant } from '../components/resume/ResumeAssistant';
import { useResumeStore } from '../lib/store';

export function ResumeBuilder() {
    const store = useResumeStore();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(1);

    useEffect(() => {
        const resizeObserver = new ResizeObserver((entries) => {
            for (let entry of entries) {
                // A4 width is 210mm, which is approximately 793.7px at 96 DPI
                const A4_WIDTH_PX = 793.7;
                // Add some padding (e.g., 32px on each side = 64px total)
                const availableWidth = entry.contentRect.width - 64;
                const newScale = Math.min(1, availableWidth / A4_WIDTH_PX);
                setScale(newScale);
            }
        });

        if (containerRef.current) {
            resizeObserver.observe(containerRef.current);
        }

        return () => resizeObserver.disconnect();
    }, []);

    const handleGeneratePDF = () => {
        window.print();
    };

    const handleExportJSON = () => {
        const { personalInfo, experience, education, skills, template } = store;
        const data = { personalInfo, experience, education, skills, template };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `resume-${personalInfo.fullName.toLowerCase().replace(/\s+/g, '-') || 'export'}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target?.result as string);
                store.loadFromJson(data);
            } catch (error) {
                console.error('Failed to parse JSON file', error);
                alert('Invalid JSON file.');
            }
        };
        reader.readAsText(file);
        
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    return (
        <div className="min-h-screen pt-24 pb-12 bg-zinc-50 dark:bg-zinc-900 transition-colors print:pt-0 print:pb-0 print:bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 print:max-w-none print:px-0">
                <div className="flex justify-between items-center mb-10 print:hidden flex-wrap gap-6 bg-white/50 dark:bg-zinc-950/50 backdrop-blur-xl p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl shadow-zinc-200/20 dark:shadow-none">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-500">Professional Studio</span>
                        </div>
                        <h1 className="text-3xl font-black text-zinc-900 dark:text-zinc-50 tracking-tight">Resume Builder</h1>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 font-medium">Craft your story with AI-powered precision.</p>
                    </div>
                    <div className="flex items-center gap-3 flex-wrap">
                        <div className="flex items-center gap-2 bg-zinc-100 dark:bg-zinc-900 px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 focus-within:ring-2 focus-within:ring-primary-500/20 transition-all">
                            <LayoutTemplate className="w-4 h-4 text-zinc-400" />
                            <select 
                                value={store.template}
                                onChange={(e) => store.setTemplate(e.target.value as any)}
                                className="bg-transparent text-sm font-bold text-zinc-700 dark:text-zinc-300 focus:outline-none cursor-pointer pr-2"
                            >
                                <option value="modern">Modern Style</option>
                                <option value="minimal">Minimalist</option>
                                <option value="creative">Creative Edge</option>
                            </select>
                        </div>
                        
                        <div className="h-8 w-[1px] bg-zinc-200 dark:bg-zinc-800 mx-1 hidden md:block" />

                        <div className="flex gap-2">
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm font-bold transition-all shadow-sm hover:shadow-md"
                                title="Import JSON"
                            >
                                <Upload className="w-4 h-4" />
                                <span className="hidden sm:inline">Import</span>
                                <input 
                                    type="file" 
                                    accept=".json" 
                                    className="hidden" 
                                    ref={fileInputRef}
                                    onChange={handleImportJSON}
                                />
                            </button>
                            
                            <button
                                onClick={handleExportJSON}
                                className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm font-bold transition-all shadow-sm hover:shadow-md"
                                title="Export JSON"
                            >
                                <FileJson className="w-4 h-4" />
                                <span className="hidden sm:inline">Export</span>
                            </button>
                        </div>
                        
                        <button
                            onClick={handleGeneratePDF}
                            className="flex items-center gap-2 px-6 py-2.5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-xl text-sm font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-zinc-900/10 dark:shadow-white/5"
                        >
                            <Download className="w-4 h-4" />
                            <span>Download PDF</span>
                        </button>
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8 items-start print:block print:w-full">
                    {/* Form Section */}
                    <div className="bg-white dark:bg-zinc-950 rounded-2xl p-6 shadow-sm border border-zinc-200 dark:border-zinc-800 h-[calc(100vh-200px)] overflow-y-auto custom-scrollbar print:hidden">
                        <ResumeForm />
                    </div>

                    {/* Preview Section */}
                    <div 
                        ref={containerRef}
                        className="sticky top-24 h-[calc(100vh-120px)] overflow-hidden bg-zinc-100 dark:bg-zinc-900/40 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex justify-center items-start pt-8 print:static print:h-auto print:overflow-visible print:block print:p-0 print:bg-transparent print:border-none print-no-border"
                    >
                        <div 
                            className="w-[210mm] min-h-[297mm] transform origin-top shadow-2xl bg-white transition-transform duration-75 resume-print-wrapper print:shadow-none"
                            style={{ 
                                transform: `scale(${scale})`
                            }}
                        >
                            <div className="w-full h-full text-black print:p-0 print:m-0">
                                <ResumePreview />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ResumeAssistant />
        </div>
    );
}

