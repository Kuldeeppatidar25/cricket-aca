import './Coaches.css'

export default function Coaches() {
  const coaches = [
    {
      icon: '🏏',
      name: 'Harsh Hamrol',
      title: 'Head Coach',
      specialization: 'Batting & Fielding',
      experience: '15+ years',
    },
    {
      icon: '⚡',
      name: 'Expert Training',
      title: 'Bowling Coach',
      specialization: 'Fast & Spin Bowling',
      experience: 'International Level',
    },
    {
      icon: '💪',
      name: 'Fitness Expert',
      title: 'Fitness Coach',
      specialization: 'Physical Training',
      experience: '10+ years',
    },
  ]

  const trainingModules = [
    {
      icon: '🏏',
      name: 'Batting',
      description: 'Master batting techniques and shot selection',
    },
    {
      icon: '⚡',
      name: 'Bowling',
      description: 'Develop accurate and effective bowling skills',
    },
    {
      icon: '🎯',
      name: 'Fielding',
      description: 'Enhance catching and ground fielding abilities',
    },
    {
      icon: '💪',
      name: 'Fitness',
      description: 'Build strength, speed, and endurance',
    },
  ]

  return (
    <section id="coaches" className="coaches">
      <div className="container">
        <div className="section-header">
          <h2>Expert Coaching</h2>
          <p>Learn from professional cricket experts with international experience</p>
        </div>

        <div className="coaches-grid">
          {coaches.map((coach, index) => (
            <div key={index} className="coach-card">
              <div className="coach-icon-badge">{coach.icon}</div>
              <h3>{coach.name}</h3>
              <p className="coach-title">{coach.title}</p>
              <div className="coach-details">
                <span className="detail-badge">{coach.specialization}</span>
                <span className="detail-badge experience">{coach.experience}</span>
              </div>
              <button className="coach-btn">Learn More</button>
            </div>
          ))}
        </div>

        <div className="training-modules">
          <h3>Training Modules</h3>
          <div className="modules-grid">
            {trainingModules.map((module, index) => (
              <div key={index} className="module">
                <div className="module-icon">{module.icon}</div>
                <h4>{module.name}</h4>
                <p>{module.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
