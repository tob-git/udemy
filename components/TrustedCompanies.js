/**
 * TrustedCompanies Component
 * Displays logos of major companies that trust and use Udemy
 * Shows social proof through brand recognition
 */
const TrustedCompanies = () => {
  return (
    <section className="trusted-companies">
      <div className="container">
        <div className="trusted-companies-content">
          {/* Section heading */}
          <h2 className="trusted-companies-title">
            {trustedCompaniesData.heading}
          </h2>
          
          {/* Company logos grid */}
          <div className="companies-horizontal-grid">
            {trustedCompaniesData.companies.map((company, index) => (
              <div key={index} className="company-logo-item">
                <img 
                  src={company.logo}
                  alt={company.alt}
                  className="company-logo-horizontal"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
