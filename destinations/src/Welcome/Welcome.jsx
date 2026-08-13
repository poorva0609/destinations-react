
import { Link } from 'react-router-dom'
import './Welcome.css'

const Welcome = () => {
  return (
    <div className="welcome">

      <div className="hero">
        <div className="hero-content">
          <p className="small-title">WELCOME TO DELHI</p>

          <h1>
            Explore the <span>Heart of India</span>
          </h1>

          <p className="description">
            Discover Delhi's iconic monuments, beautiful places,
            rich history and unforgettable experiences.
          </p>

          <Link to="/CP" className="explore-btn">
            Explore Delhi →
          </Link>
        </div>
      </div>

      <div className="highlights">
        <div>
          <h3>🏛️ Historic Places</h3>
          <p>Explore centuries of Indian history.</p>
        </div>

        <div>
          <h3>📍 Famous Destinations</h3>
          <p>Visit Delhi's most iconic locations.</p>
        </div>

        <div>
          <h3>❤️ Unforgettable Experience</h3>
          <p>Create memories you'll never forget.</p>
        </div>
      </div>

    </div>
  )
}

export default Welcome