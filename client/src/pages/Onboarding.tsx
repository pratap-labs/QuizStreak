import { useState } from 'react';
import { useLocation } from 'wouter';
import { InterestSelection } from '@/components/InterestSelection';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleInterestsComplete = async (interests: string[]) => {
    try {
      await apiRequest('/api/user/interests', {
        method: 'POST',
        body: JSON.stringify({ interests }),
        headers: { 'Content-Type': 'application/json' },
      });
      
      await queryClient.invalidateQueries({ queryKey: ['/api/auth/user'] });
      
      toast({
        title: 'Interests saved',
        description: 'Your quiz preferences have been updated!',
      });
      
      setLocation('/');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to save interests. Please try again.',
        variant: 'destructive',
      });
    }
  };

  return <InterestSelection onComplete={handleInterestsComplete} />;
}
