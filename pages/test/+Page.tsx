import { useEffect, useState } from 'react';

function SimpleTest() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    console.log('🔥 SimpleTest useEffect running!');
    setMounted(true);
  }, []);
  
  console.log('🔥 SimpleTest render, mounted:', mounted);
  
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Simple Test Page</h1>
      <p>Mounted: {mounted ? '✅ Yes' : '❌ No'}</p>
      <p>This should show hydration working</p>
    </div>
  );
}

export default function TestPage() {
  return <SimpleTest />;
}