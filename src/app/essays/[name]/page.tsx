'use client';

import { useParams } from 'next/navigation';
import dynamic from 'next/dynamic';

export default function EssayPage() {
  const { name } = useParams();

  // Dynamically import the corresponding essay component
  const EssayContent = dynamic(() =>
    import(`../essayContents/${name}.jsx`)
  );

  return (
    <div className="essay-container essay-padding">
      <EssayContent />
    </div>
  );
}
