import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="contact" className="footer">
      <div className="footer-content">
        <div className="footer-container">
          <div className="footer-section">
            <h4>FUTURE Cricket Academy</h4>
            <p>Where Talent Meets Opportunity</p>
            <p className="tagline">Build your cricket dreams with us</p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#hero">Home</a></li>
              <li><a href="#facilities">Facilities</a></li>
              <li><a href="#coaches">Coaches</a></li>
              <li><a href="#admission-form">Admission</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <p>Phone: <strong>8510003529</strong></p>
            <p>Address: CH Hans Cricket Ground<br />Soniya Vihar, Delhi 110094</p>
            <p>Mon-Fri: 7:00 AM - 10:00 AM</p>
          </div>

          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#" className="social-btn">Facebook</a>
              <a href="#" className="social-btn">Instagram</a>
              <a href="#" className="social-btn">Twitter</a>
              <a href="https://wa.me/8510003529" className="social-btn whatsapp">WhatsApp</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-stats">
            <div className="stat">
              <h5>Rs. 700</h5>
              <p>Monthly Fee</p>
            </div>
            <div className="stat">
              <h5>Professional</h5>
              <p>Coaching</p>
            </div>
            <div className="stat">
              <h5>World-Class</h5>
              <p>Facilities</p>
            </div>
            <div className="stat">
              <h5>All Ages</h5>
              <p>Welcome</p>
            </div>
          </div>

          <div className="footer-divider"></div>

          <p className="copyright">
            (c) {currentYear} FUTURE Cricket Academy. All rights reserved. |
            <a href="#"> Privacy Policy</a> |
            <a href="#"> Terms & Conditions</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
