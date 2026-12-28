import GuidePage from '@/components/guides/GuidePage';
import guides from '@/data/guides/imat.js';

export default function ImatGuide() {
    return <GuidePage guides={guides} cluster="imat" />;
}
