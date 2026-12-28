import GuidePage from '@/components/guides/GuidePage';
import guides from '@/data/guides/cents.js';

export default function CentsGuide() {
    return <GuidePage guides={guides} cluster="cents" />;
}
