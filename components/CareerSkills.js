/**
 * CareerSkills Component
 * Displays popular skills and topics with learner statistics
 * Features a paginated carousel showing skill cards with gradient backgrounds
 */
const CareerSkills = () => {
  // Track current page in carousel
  const [currentPage, setCurrentPage] = React.useState(0);
  
  // Configuration constants
  const ITEMS_PER_PAGE = 3;
  const totalPages = Math.ceil(skillsData.topSkills.length / ITEMS_PER_PAGE);

  // Calculate which skills to display on current page
  const startIndex = currentPage * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const displayedSkills = skillsData.topSkills.slice(startIndex, endIndex);

  // Skill icon images from Udemy CDN
  const skillImages = [
    'https://s.udemycdn.com/home/non-student-cta/ai-icon.svg',
    'https://s.udemycdn.com/home/non-student-cta/python-icon.svg',
    'https://s.udemycdn.com/home/non-student-cta/excel-icon.svg',
    'https://s.udemycdn.com/home/non-student-cta/ai-agents-icon.svg',
    'https://s.udemycdn.com/home/non-student-cta/digital-marketing-icon.svg',
    'https://s.udemycdn.com/home/non-student-cta/aws-icon.svg',
    'https://s.udemycdn.com/home/non-student-cta/web-development-icon.svg',
    'https://s.udemycdn.com/home/non-student-cta/data-science-icon.svg'
  ];

  // Gradient backgrounds for skill cards
  const skillBackgrounds = [
    'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)', // Purple to pink
    'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', // Light to dark blue
    'linear-gradient(135deg, #10b981 0%, #059669 100%)', // Light to dark green
    'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', // Light to dark amber
    'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', // Light to dark red
    'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)', // Light to dark violet
    'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)', // Light to dark cyan
    'linear-gradient(135deg, #ec4899 0%, #db2777 100%)'  // Light to dark pink
  ];

  /**
   * Navigate to previous page
   * Prevents going below page 0
   */
  const goToPreviousPage = () => {
    setCurrentPage((prevPage) => Math.max(0, prevPage - 1));
  };

  /**
   * Navigate to next page
   * Prevents going beyond last page
   */
  const goToNextPage = () => {
    setCurrentPage((prevPage) => Math.min(totalPages - 1, prevPage + 1));
  };

  /**
   * Navigate to specific page
   * @param {number} pageIndex - Target page index
   */
  const goToPage = (pageIndex) => {
    setCurrentPage(pageIndex);
  };

  return (
    <section className="career-skills">
      <div className="container">
        <div className="career-skills-content">
          {/* Section header */}
          <div className="career-skills-text">
            <h2 className="career-skills-title">
              Skills to transform your career and life
            </h2>
            <p className="career-skills-subtitle">
              From critical skills to technical topics, Udemy supports your professional development.
            </p>
          </div>
          
          {/* Skills carousel */}
          <div className="career-skills-carousel">
            {/* Grid of skill cards */}
            <div className="skills-grid">
              {displayedSkills.map((skill, localIndex) => {
                // Calculate global index for consistent styling
                const globalIndex = startIndex + localIndex;
                
                return (
                  <div 
                    key={globalIndex}
                    className="skill-card-large"
                    style={{ 
                      background: skillBackgrounds[globalIndex % skillBackgrounds.length]
                    }}
                  >
                    {/* Skill icon */}
                    <div className="skill-card-image">
                      <img 
                        src={skillImages[globalIndex % skillImages.length]} 
                        alt={skill.name} 
                      />
                    </div>
                    
                    {/* Skill information */}
                    <div className="skill-card-content">
                      {/* Learner count */}
                      <div className="skill-learners-count">
                        <i className="fas fa-user"></i>
                        <span>{skill.learners} learners</span>
                      </div>
                      
                      {/* Skill name */}
                      <h3 className="skill-card-title">{skill.name}</h3>
                      
                      {/* Arrow indicator */}
                      <div className="skill-card-arrow">
                        <i className="fas fa-arrow-right"></i>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* Carousel navigation controls */}
            <div className="carousel-navigation">
              {/* Previous button */}
              <button 
                className="carousel-nav" 
                onClick={goToPreviousPage}
                disabled={currentPage === 0}
                aria-label="Previous page"
              >
                <i className="fas fa-chevron-left"></i>
              </button>
              
              {/* Page indicators */}
              <div className="carousel-indicators">
                {[...Array(totalPages)].map((_, pageIndex) => (
                  <button
                    key={pageIndex}
                    className={`carousel-indicator ${pageIndex === currentPage ? 'active' : ''}`}
                    onClick={() => goToPage(pageIndex)}
                    aria-label={`Go to page ${pageIndex + 1}`}
                  />
                ))}
              </div>
              
              {/* Next button */}
              <button 
                className="carousel-nav"
                onClick={goToNextPage}
                disabled={currentPage === totalPages - 1}
                aria-label="Next page"
              >
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
