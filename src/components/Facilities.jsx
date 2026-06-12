import './Facilities.css'

export default function Facilities() {
  const facilities = [
    {
      icon: '🌾',
      name: 'Turf Nets',
      description: 'Professional quality turf nets for safe and realistic batting practice',
    },
    {
      icon: '🏟️',
      name: 'Open Nets',
      description: 'Multiple open practice nets for all skill levels',
    },
    {
      icon: '🎯',
      name: 'Personal Training',
      description: 'One-on-one coaching sessions with expert trainers',
    },
    {
      icon: '👨‍🏫',
      name: 'Professional Coaching',
      description: 'Certified coaches with international experience',
    },
    {
      icon: '💧',
      name: 'Cold Water Available',
      description: 'Fresh drinking water and hydration stations',
    },
    {
      icon: '🏆',
      name: 'Match Practice',
      description: 'Regular practice matches and tournaments',
    },
  ]

  return (
    <section id="facilities" className="facilities">
      <div className="container">
        <div className="section-header">
          <h2>Our Facilities</h2>
          <p>World-class infrastructure for your cricket development</p>
        </div>

        <div className="facilities-grid">
          {facilities.map((facility, index) => (
            <div key={index} className="facility-card">
              <div className="facility-icon">{facility.icon}</div>
              <h3>{facility.name}</h3>
              <p>{facility.description}</p>
              <div className="card-glow"></div>
            </div>
          ))}
        </div>

        <div className="academy-info">
          <div className="info-card">
            <h3>Academy Timing</h3>
            <p className="timing-label">Morning Session</p>
            <p className="timing-value">7:00 AM - 10:00 AM</p>
          </div>
          <div className="info-card">
            <h3>Open Days</h3>
            <p className="timing-label">Monday to Friday</p>
            <p className="timing-value">All Year Round</p>
          </div>
          <div className="info-card">
            <h3>Location</h3>
            <p className="timing-label">CH Hans Cricket Ground</p>
            <p className="timing-value">Soniya Vihar, Delhi 110094</p>
          </div>
        </div>
      </div>
    </section>
  )
}
