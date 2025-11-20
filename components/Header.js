/**
 * Header Component
 * Main navigation header with promotional banner, logo, categories dropdown,
 * search functionality, and user action buttons
 */
const Header = () => {
  // State management for categories dropdown visibility
  const [categoriesOpen, setCategoriesOpen] = React.useState(false);
  
  // State management for search input value
  const [searchQuery, setSearchQuery] = React.useState('');

  // Toggle categories dropdown
  const toggleCategories = () => setCategoriesOpen(!categoriesOpen);

  // Handle search input changes
  const handleSearchChange = (event) => setSearchQuery(event.target.value);

  return (
    <header className="header">
      {/* Promotional banner section */}
      <div className="header-top-banner">
        <span className="banner-text">Jump into learning — for less!</span>
        <span className="banner-timer">Sale ends in 5 days</span>
      </div>
      
      {/* Main header navigation */}
      <div className="header-main">
        <div className="container">
          <div className="header-content">
            {/* Logo section */}
            <a href="/" className="header-logo">
              <img 
                src="https://www.udemy.com/staticx/udemy/images/v7/logo-udemy.svg" 
                alt="Udemy" 
                className="logo-image" 
              />
            </a>
            
            {/* Categories dropdown section */}
            <div className="header-categories">
              <button 
                className="categories-btn"
                onClick={toggleCategories}
              >
                Categories
                <i className={`fas fa-chevron-${categoriesOpen ? 'up' : 'down'}`}></i>
              </button>
              
              {/* Render dropdown menu when open */}
              {categoriesOpen && (
                <div className="categories-dropdown">
                  {navigationData.categories.map((category, index) => (
                    <a 
                      key={index} 
                      href="#" 
                      className="category-link"
                    >
                      {category}
                    </a>
                  ))}
                </div>
              )}
            </div>
            
            {/* Search bar section */}
            <div className="header-search">
              <form className="search-form">
                <div className="search-input-wrapper">
                  <i className="fas fa-search search-icon"></i>
                  <input 
                    type="text" 
                    className="search-input" 
                    placeholder="Search for anything"
                    value={searchQuery}
                    onChange={handleSearchChange}
                  />
                </div>
              </form>
            </div>
            
            {/* Navigation links */}
            <nav className="header-nav">
              <a href="#" className="nav-link">Udemy Business</a>
              <a href="#" className="nav-link">Teach on Udemy</a>
            </nav>
            
            {/* User action buttons */}
            <div className="header-actions">
              {/* Wishlist button */}
              <button className="wishlist-btn">
                <i className="far fa-heart"></i>
              </button>
              
              {/* Shopping cart button */}
              <button className="cart-btn">
                <i className="fas fa-shopping-cart"></i>
              </button>
              
              {/* Language selector button */}
              <button className="language-btn">
                <i className="fas fa-globe"></i>
              </button>
              
              {/* Login button */}
              <button className="login-btn">Log in</button>
              
              {/* Sign up button */}
              <button className="signup-btn">Sign up</button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
