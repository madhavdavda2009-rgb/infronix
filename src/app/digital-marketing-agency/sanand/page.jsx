import ServiceLanding from '@/components/ServiceLanding';
import { getService } from '@/lib/services';
import { pageMetadata } from '@/lib/site-seo';
const service = getService('digital-marketing-agency/sanand');
// Reviews and team in the trust section come from Founder OS; refresh hourly.
export const revalidate = 3600;
export const metadata = pageMetadata(service.title, service.description, '/digital-marketing-agency/sanand');
export default function Page() { return <ServiceLanding slug="digital-marketing-agency/sanand" />; }
