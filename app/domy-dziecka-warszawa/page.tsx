import { LandingPage, landingMetadata } from '@/components/landing/landing-page';

export const metadata = landingMetadata('domy-dziecka-warszawa');

export default function Page() {
  return <LandingPage slug="domy-dziecka-warszawa" />;
}
