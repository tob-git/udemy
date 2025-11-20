/**
 * Hero Component
 * Main promotional banner section with carousel functionality
 * Displays hero content with text, CTA button, and featured image/video thumbnail
 */
const Hero = () => {
  // Track current slide index
  const [currentSlide, setCurrentSlide] = React.useState(0);
  
  // Array of hero slide data
  const heroSlides = [heroData, heroData.alternativeOffer];
  
  // Total number of slides
  const totalSlides = heroSlides.length;

  /**
   * Navigate to next slide
   * Uses modulo to cycle back to first slide
   */
  const nextSlide = () => {
    setCurrentSlide((previousSlide) => (previousSlide + 1) % totalSlides);
  };

  /**
   * Navigate to previous slide
   * Adds total slides before modulo to handle negative values
   */
  const prevSlide = () => {
    setCurrentSlide((previousSlide) => 
      (previousSlide - 1 + totalSlides) % totalSlides
    );
  };

  // Get data for currently displayed slide
  const currentHero = currentSlide === 0 
    ? heroData 
    : heroData.alternativeOffer;

  return (
    <section className="hero">
      {/* Previous slide navigation button */}
      <button 
        className="hero-nav hero-nav-prev" 
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        <i className="fas fa-chevron-left"></i>
      </button>
      
      <div className="container">
        <div className="hero-content">
          {/* Hero content card with text and CTA */}
          <div className="hero-card">
            <div className="hero-text">
              <h1 className="hero-title">{currentHero.title}</h1>
              <p className="hero-subtitle">{currentHero.description}</p>
              <button className="hero-cta-btn">
                {currentHero.ctaButton}
              </button>
            </div>
          </div>
          
          {/* Hero image/video thumbnail section */}
          <div className="hero-image">
            <div className="video-thumbnail">
              <img 
                src={currentHero.heroImage} 
                alt="Hero promotional content" 
                className="thumbnail-img"
              />
              {/* Video play button overlay */}
              <div className="play-button">
                <i className="fas fa-play"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Next slide navigation button */}
      <button 
        className="hero-nav hero-nav-next" 
        onClick={nextSlide}
        aria-label="Next slide"
      >
        <i className="fas fa-chevron-right"></i>
      </button>
    </section>
  );
};
