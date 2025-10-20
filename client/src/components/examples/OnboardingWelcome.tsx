import { OnboardingWelcome } from '../OnboardingWelcome';

export default function OnboardingWelcomeExample() {
  return (
    <OnboardingWelcome onContinue={() => console.log('Continue clicked')} />
  );
}
