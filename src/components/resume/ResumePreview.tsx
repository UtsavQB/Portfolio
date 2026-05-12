import { useResumeStore } from '../../lib/store';
import { ModernTemplate } from './templates/ModernTemplate';
import { MinimalTemplate } from './templates/MinimalTemplate';
import { CreativeTemplate } from './templates/CreativeTemplate';

export function ResumePreview() {
    const template = useResumeStore((state) => state.template);

    switch (template) {
        case 'minimal':
            return <MinimalTemplate />;
        case 'creative':
            return <CreativeTemplate />;
        case 'modern':
        default:
            return <ModernTemplate />;
    }
}
