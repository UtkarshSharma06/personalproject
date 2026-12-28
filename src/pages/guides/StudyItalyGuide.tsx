import GuidePage from '@/components/guides/GuidePage';
import guides from '@/data/guides/italy.js';

export default function StudyItalyGuide() {
    return <GuidePage guides={guides} cluster="study-italy" />;
}
