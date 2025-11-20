/**
 * Skills Component
 * Displays trending courses organized by category tabs
 * Features a horizontal scrolling carousel of course cards with ratings and pricing
 */
const Skills = () => {
  // Track active category tab
  const [activeTab, setActiveTab] = React.useState('Development');
  
  // Track starting index for visible courses in carousel
  const [currentSlide, setCurrentSlide] = React.useState(0);

  // Configuration constants
  const COURSES_PER_VIEW = 4;
  const totalCourses = coursesData.courses.length;
  
  // Calculate courses to display based on current slide position
  const endSlide = currentSlide + COURSES_PER_VIEW;
  const displayedCourses = coursesData.courses.slice(currentSlide, endSlide);

  /**
   * Advance carousel to show next course
   * Ensures we don't exceed available courses
   */
  const nextSlide = () => {
    if (endSlide < totalCourses) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  /**
   * Move carousel back to show previous course
   * Ensures we don't go below index 0
   */
  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  /**
   * Change active category tab
   * @param {string} categoryName - Name of selected category
   */
  const handleTabChange = (categoryName) => {
    setActiveTab(categoryName);
  };

  /**
   * Generate star rating display
   * @param {number} rating - Course rating value
   * @returns {Array} Array of star elements (filled or empty)
   */
  const renderStarRating = (rating) => {
    const totalStars = 5;
    const filledStars = Math.floor(rating);
    
    return [...Array(totalStars)].map((_, index) => (
      <i 
        key={index} 
        className={index < filledStars ? 'fas fa-star' : 'far fa-star'}
      ></i>
    ));
  };

  return (
    <section className="skills-section">
      <div className="container">
        {/* Section header */}
        <div className="skills-header">
          <h2 className="section-title">Trending courses</h2>
          <p className="section-subtitle">
            Explore our most popular courses that learners are flocking to right now
          </p>
        </div>
        
        {/* Category tabs */}
        <div className="skills-tabs">
          {skillsData.categories.map((category) => (
            <button
              key={category.name}
              className={`skill-tab ${activeTab === category.name ? 'active' : ''}`}
              onClick={() => handleTabChange(category.name)}
            >
              {category.name}
            </button>
          ))}
        </div>
        
        {/* Courses carousel */}
        <div className="skills-courses">
          {/* Carousel navigation controls */}
          <div className="courses-header-nav">
            {/* Previous button */}
            <button 
              className="carousel-nav" 
              onClick={prevSlide} 
              disabled={currentSlide === 0}
              aria-label="Previous courses"
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            
            {/* Next button */}
            <button 
              className="carousel-nav" 
              onClick={nextSlide} 
              disabled={endSlide >= totalCourses}
              aria-label="Next courses"
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
          
          {/* Course cards grid */}
          <div className="skills-courses-grid">
            {displayedCourses.map((course) => (
              <div key={course.id} className="skills-course-card">
                {/* Course thumbnail with optional bestseller badge */}
                <div className="course-image">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="course-thumbnail"
                  />
                  {course.bestseller && (
                    <span className="bestseller-badge">Bestseller</span>
                  )}
                </div>
                
                {/* Course information */}
                <div className="course-content">
                  {/* Course title */}
                  <h3 className="course-title">{course.title}</h3>
                  
                  {/* Instructor name */}
                  <p className="course-instructor">{course.instructor}</p>
                  
                  {/* Rating section */}
                  <div className="course-rating">
                    <span className="rating-score">{course.rating}</span>
                    
                    {/* Star rating display */}
                    <div className="rating-stars">
                      {renderStarRating(course.rating)}
                    </div>
                    
                    {/* Review count */}
                    <span className="rating-count">
                      ({course.reviewCount.toLocaleString()})
                    </span>
                  </div>
                  
                  {/* Price display */}
                  <div className="course-price">
                    <span className="current-price">${course.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Show all courses link */}
        <div className="show-all-link">
          <a href="#" className="show-all-btn">
            Show all {activeTab} courses
            <i className="fas fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </section>
  );
};
