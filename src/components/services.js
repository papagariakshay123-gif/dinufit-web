import { useState } from "react";
import '../assests/services.css';

const services = [
  {
    title: "Basic Plan",
    price: "£49",
    period: "/month",
    whoItsFor: "Beginners, busy professionals, students, or anyone who wants a clear plan without confusion.",
    focus: "Build consistency. Learn discipline. Create sustainable habits. This plan is about laying the foundation. Structure replaces guesswork. You follow the system, and the system works.",
    features: [
      "Personalized workout plan (home or gym based)",
      "Customized diet plan based on your goal (fat loss, muscle gain, diabetes management, etc.)",
      "Weekly check-in and progress tracking",
      "Basic calorie and macro guidance",
      "WhatsApp/email support for queries"
    ]
  },
  {
    title: "Premium Plan",
    price: "£89",
    period: "/month",
    whoItsFor: "People serious about transformation. Those who want closer monitoring and stronger accountability.",
    focus: "Optimised results with personal mentorship. This is not just a plan. It's guided execution. Adjustments are made based on real data, not assumptions.",
    features: [
      "Everything in Basic",
      "Detailed macro tracking with adjustments",
      "Bi-weekly video consultations",
      "Form correction support (video analysis)",
      "Body composition tracking",
      "Habit-building strategy and lifestyle coaching",
      "Priority support"
    ],
    featured: true
  },
  {
    title: "Elite Plan",
    price: "£119",
    period: "/month",
    whoItsFor: "Athletes, entrepreneurs, competitors, or individuals who demand peak performance.",
    focus: "Maximum performance. Maximum accountability. Maximum results. This is partnership-level coaching. We build not just your body, but your discipline, mindset, and performance system.",
    features: [
      "Everything in Premium",
      "Fully customised nutrition strategy with advanced micronutrient focus",
      "Weekly 1:1 strategy calls",
      "Performance optimisation (strength, endurance, recovery)",
      "Supplement guidance",
      "Competition or event preparation (if applicable)",
      "Direct priority access"
    ]
  }
];

function Services() {
  const [openIndices, setOpenIndices] = useState([]);

  const toggleDropdown = (index) => {
    if (openIndices.includes(index)) {
      setOpenIndices(openIndices.filter(i => i !== index));
    } else {
      setOpenIndices([...openIndices, index]);
    }
  };

  return (
    <section id="services">
      <div className="services-container">
        <div className="services-header">
          <h1 className="services-title">Our Services</h1>
          <p className="services-subtitle">
            Simple, structured support designed for long-term health
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div
              key={index}
              className={`service-card ${service.featured ? 'featured' : ''} ${openIndices.includes(index) ? 'expanded' : ''}`}
            >
              {service.featured && <div className="featured-badge">Most Popular</div>}
              
              <div className="card-header">
                <h2 className="service-title">{service.title}</h2>
                <div className="service-price">
                  <span className="price">{service.price}</span>
                  <span className="period">{service.period}</span>
                </div>
              </div>

              <div className="card-body">
                <h3 className="features-title">Who it's for:</h3>
                <p className="who-its-for">{service.whoItsFor}</p>

                <h3 className="features-title">Focus:</h3>
                <p className="focus-text">{service.focus}</p>
              </div>

              <div className="card-footer">
                <button
                  className="details-btn"
                  onClick={() => toggleDropdown(index)}
                >
                  {openIndices.includes(index) ? "Hide What's Included" : "View What's Included"}
                  <span className={`arrow ${openIndices.includes(index) ? 'open' : ''}`}>
                    ↓
                  </span>
                </button>

                {openIndices.includes(index) && (
                  <div className="details-content">
                    <h4>What's included:</h4>
                    <ul className="features-list">
                      {service.features.map((feature, i) => (
                        <li key={i}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <a href="https://docs.google.com/forms/d/e/1FAIpQLSff5mwqxBTqWdgkweZBv5VhHzQorce31DJ2uKBAhH8tedmj5Q/viewform" target="_blank" rel="noopener noreferrer" className="cta-btn">Get Started</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;