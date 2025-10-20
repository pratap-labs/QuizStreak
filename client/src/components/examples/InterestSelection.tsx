import { InterestSelection } from '../InterestSelection';

export default function InterestSelectionExample() {
  return (
    <InterestSelection
      onComplete={(interests) => console.log('Selected interests:', interests)}
    />
  );
}
