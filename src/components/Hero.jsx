import './Hero.css'
import stadiumBg from '../assets/cricket-stadium-bg.png'
import batHero from '../assets/cricket-bat-hero.png'

export default function Hero() {
  return (
    <section 
      id="hero" 
      className="hero" 
      style={{
        backgroundImage: `url(${stadiumBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <p className="hero-subtitle">Where Talent Meets Opportunity</p>
            <p className="hero-description">
              Join India's leading cricket academy and shape your future in sport.
              Expert coaching, world-class facilities, and personalized training programs.
            </p>
            <div className="hero-cta">
              <button className="btn btn-primary">ENROLL NOW</button>
              <button className="btn btn-secondary">LEARN MORE</button>
            </div>
          </div>
          
          <div className="hero-visual">
            <img 
              src={batHero}
              alt="Cricket bat and ball" 
              className="cricket-image" 
            />
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <div className="stat-content">
              <p className="stat-label">Opening Date</p>
              <p className="stat-value">June 1, 2026</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📍</div>
            <div className="stat-content">
              <p className="stat-label">Location</p>
              <p className="stat-value">Soniya Vihar, Delhi</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-content">
              <p className="stat-label">Monthly Fee</p>
              <p className="stat-value">₹700 Only</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
