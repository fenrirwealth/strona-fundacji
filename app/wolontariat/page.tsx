import { LandingPage, landingMetadata } from '@/components/landing/landing-page';

export const metadata = landingMetadata('wolontariat');

export default function Page() {
  return <LandingPage slug="wolontariat" />;
}
