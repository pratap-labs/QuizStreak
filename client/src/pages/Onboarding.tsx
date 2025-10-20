import { useState } from 'react';
import { useLocation } from 'wouter';
import { OnboardingWelcome } from '@/components/OnboardingWelcome';
import { InterestSelection } from '@/components/InterestSelection';

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<'welcome' | 'interests'>('welcome');

  const handleWelcomeContinue = () => {
    setStep('interests');
  };

  const handleInterestsComplete = (interests: string[]) => {
    console.log('Selected interests:', interests);
    setLocation('/');
  };

  return (
    <div>
      {step === 'welcome' ? (
        <OnboardingWelcome onContinue={handleWelcomeContinue} />
      ) : (
        <InterestSelection onComplete={handleInterestsComplete} />
      )}
    </div>
  );
}
