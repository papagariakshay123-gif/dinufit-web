import { Link } from "react-router-dom";
import '../assests/hero.css';
import heroImage from '../assests/hero.jfif';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <img src={heroImage} alt="Fitness Training" />
      </div>

      <div className="container">
        <div className="hero-content">
          <div className="hero-badge animate-fade-in-up">
            ⚡ Fuel your Fitness with Diet and Nutrition
          </div>

          <h1 className="hero-title animate-fade-in-up delay-100">
            Your Journey to a{" "}
            <span className="highlight">Healthier Life</span> Starts Here
          </h1>

          <p className="hero-description animate-fade-in-up delay-200">
            Personalized workout plans, nutrition guidance, and expert coaching
            to help you achieve your fitness goals faster than ever.
          </p>

          <div className="hero-buttons animate-fade-in-up delay-300">
            {/* <button className="btn-primary">
              Get Started Free →
            </button> */}
            <button className="btn-primary"> 
              <Link to="/services">
              View Services
              </Link>
            </button>
          </div>

          <div className="hero-stats animate-fade-in-up delay-400">
            <div className="hero-stat">
              <h3>35</h3>
              <p>Active Members</p>
            </div>
            <div className="hero-stat">
              <h3>500+</h3>
              <p>Diet Plans</p>
            </div>
            <div className="hero-stat">
              <h3>100%</h3>
              <p>Sustainable Results</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;