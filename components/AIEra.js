/**
 * AIEra Component
 * Promotional section highlighting AI learning features and Udemy Business
 * Features a dark theme with gradient visual elements and feature checkmarks
 */
const AIEra = () => {
  return (
    <section className="ai-era">
      <div className="container">
        <div className="ai-era-content">
          {/* Left side: Text content and features */}
          <div className="ai-era-text">
            {/* Section title */}
            <h2 className="ai-era-title">
              Learning designed for the AI era
            </h2>
            
            {/* Section description */}
            <p className="ai-era-subtitle">
              The pace of change in work is accelerating. We're helping millions of learners prepare for what's next.
            </p>
            
            {/* Feature list with checkmarks */}
            <div className="ai-era-features">
              {/* First row of features */}
              <div className="ai-era-features-row">
                <div className="ai-feature">
                  <i className="fas fa-check"></i>
                  <span>Hands-on training in AI</span>
                </div>
                <div className="ai-feature">
                  <i className="fas fa-check"></i>
                  <span>Skills benchmarking</span>
                </div>
              </div>
              
              {/* Second row of features */}
              <div className="ai-era-features-row">
                <div className="ai-feature">
                  <i className="fas fa-check"></i>
                  <span>Customized learning paths</span>
                </div>
                <div className="ai-feature">
                  <i className="fas fa-check"></i>
                  <span>Courses in 75+ languages</span>
                </div>
              </div>
            </div>
            
            {/* Call-to-action section */}
            <div className="ai-era-cta">
              <button className="ai-era-btn">
                Try Udemy Business
              </button>
              <p className="ai-era-pricing">
                Starting at $30 per month per user
              </p>
            </div>
          </div>
          
          {/* Right side: Visual composition */}
          <div className="ai-era-visual">
            {/* Background gradient element */}
            <div className="ai-era-background">
              <div className="ai-era-gradient"></div>
            </div>
            
            {/* Person image overlay */}
            <div className="ai-era-person">
              <img 
                src="https://img-c.udemycdn.com/notices/home_carousel_slide/image_compressed/9fb11ff5-1719-48e3-a99a-98f8dba3d4b0.jpg" 
                alt="Professional learning AI technologies" 
                className="ai-person-image"
              />
            </div>
            
            {/* Decorative icon elements */}
            <div className="ai-era-icons">
              {/* Star icon */}
              <div className="ai-icon ai-icon-1">
                <div className="ai-icon-star"></div>
              </div>
              
              {/* VR headset icon */}
              <div className="ai-icon ai-icon-2">
                <div className="ai-icon-vr"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
