/*
  App component
  - Renders a centered title "coucou"
  - Sets the document title for consistency
*/
import React, { useEffect } from 'react';
import Title from './components/Title';

const App: React.FC = () => {
  // Ensure the browser tab title is "coucou"
  useEffect(() => {
    document.title = 'coucou';
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center bg-white">
      <Title>coucou</Title>
    </main>
  );
};

export default App;
