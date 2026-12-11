import { LandingPage, landingMetadata } from '@/components/landing/landing-page';

export const metadata = landingMetadata('darowizna');

export default function Page() {
  return <LandingPage slug="darowizna" />;
}
