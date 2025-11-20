/**
 * App Component
 * Main application component that renders all sections
 * of the Udemy clone homepage
 */
const App = () => {
  return (
    <div className="App">
      {/* Site header with navigation */}
      <Header />
      
      {/* Main content sections */}
      <main>
        {/* Hero banner section */}
        <Hero />
        
        {/* Popular skills section */}
        <CareerSkills />
        
        {/* AI learning promotion */}
        <AIEra />
        
        {/* Trending courses section */}
        <Skills />
        
        {/* Trusted companies logos */}
        <TrustedCompanies />
      </main>
    </div>
  );
};

// Initialize and render the React application
const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement);
root.render(<App />);
