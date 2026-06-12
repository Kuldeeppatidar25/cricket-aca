import { useState } from 'react'
import './Admission.css'

export default function Admission() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    age: '',
    experience: 'beginner',
    cricketExperience: '',
    selectedProgram: 'all-ages',
    message: '',
    agreeTerms: false,
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.fullName || !formData.email || !formData.phone || !formData.age || !formData.agreeTerms) {
      alert('Please fill in all required fields')
      return
    }

    console.log('Form submitted:', formData)
    setSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        age: '',
        experience: 'beginner',
        cricketExperience: '',
        selectedProgram: 'all-ages',
        message: '',
        agreeTerms: false,
      })
    }, 3000)
  }

  return (
    <section id="admission-form" className="admission">
      <div className="admission-container">
        <div className="admission-header">
          <h2>Join FUTURE Cricket Academy</h2>
          <p>Start your cricket journey with us today</p>
        </div>

        <div className="admission-content">
          <div className="form-info">
            <div className="info-box">
              <div className="info-icon">📋</div>
              <h3>Why Join Us?</h3>
              <ul>
                <li>Professional coaching from certified trainers</li>
                <li>World-class facilities and infrastructure</li>
                <li>Personalized training programs</li>
                <li>Regular matches and tournaments</li>
                <li>Affordable monthly fees (₹700 only)</li>
              </ul>
            </div>

            <div className="info-box">
              <div className="info-icon">⏰</div>
              <h3>Schedule</h3>
              <p><strong>Morning Session:</strong></p>
              <p>7:00 AM - 10:00 AM</p>
              <p style={{ marginTop: '1rem' }}><strong>Location:</strong></p>
              <p>CH Hans Cricket Ground<br />Soniya Vihar, Delhi</p>
              <p style={{ marginTop: '1rem' }}><strong>Days:</strong></p>
              <p>Monday to Friday<br />All Year Round</p>
            </div>
          </div>

          <form className="admission-form" onSubmit={handleSubmit}>
            {submitted ? (
              <div className="success-message">
                <div className="success-icon">✓</div>
                <h3>Thank You!</h3>
                <p>Your admission form has been submitted successfully.</p>
                <p>Our team will contact you soon at {formData.phone}</p>
              </div>
            ) : (
              <>
                <div className="form-section">
                  <h3>Personal Information</h3>
                  
                  <div className="form-group">
                    <label htmlFor="fullName">Full Name *</label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email">Email *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        placeholder="+91 XXXXXXXXXX"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="age">Age *</label>
                      <input
                        type="number"
                        id="age"
                        name="age"
                        placeholder="Enter your age"
                        min="5"
                        max="50"
                        value={formData.age}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="experience">Experience Level</label>
                      <select
                        id="experience"
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                      >
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                        <option value="professional">Professional</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="form-section">
                  <h3>Cricket Details</h3>
                  
                  <div className="form-group">
                    <label htmlFor="cricketExperience">Cricket Experience</label>
                    <textarea
                      id="cricketExperience"
                      name="cricketExperience"
                      placeholder="Tell us about your cricket background..."
                      rows="3"
                      value={formData.cricketExperience}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  <div className="form-group">
                    <label htmlFor="selectedProgram">Preferred Program</label>
                    <select
                      id="selectedProgram"
                      name="selectedProgram"
                      value={formData.selectedProgram}
                      onChange={handleChange}
                    >
                      <option value="all-ages">All Ages</option>
                      <option value="batting">Batting Focused</option>
                      <option value="bowling">Bowling Focused</option>
                      <option value="fielding">Fielding Focused</option>
                      <option value="fitness">Fitness Training</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Additional Message</label>
                    <textarea
                      id="message"
                      name="message"
                      placeholder="Any additional information you'd like to share..."
                      rows="3"
                      value={formData.message}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>

                <div className="form-section">
                  <div className="form-group checkbox">
                    <input
                      type="checkbox"
                      id="agreeTerms"
                      name="agreeTerms"
                      checked={formData.agreeTerms}
                      onChange={handleChange}
                      required
                    />
                    <label htmlFor="agreeTerms">
                      I agree to the terms and conditions and privacy policy *
                    </label>
                  </div>
                </div>

                <button type="submit" className="submit-btn">
                  Submit Admission Form
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
