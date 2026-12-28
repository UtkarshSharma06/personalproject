import GuidePage from '@/components/guides/GuidePage';
import guides from '@/data/guides/tolc.js';

export default function TolcGuide() {
    return <GuidePage guides={guides} cluster="tolc" />;
}
