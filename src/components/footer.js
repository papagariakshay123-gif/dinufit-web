import { FaInstagram } from 'react-icons/fa';
import '../assests/footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">

          <div className="footer-brand">
            <div className="footer-logo">DiNu<span>Fit</span></div>
            <div className="footer-tagline">Nourish · Balance · Thrive</div>
            <div className="nutrient-dots">
              <span/><span/><span/><span/><span/>
              <span className="nutrient-dots-label">Balanced nutrients</span>
            </div>
          </div>

          <div className="footer-social">
            <h4>Follow our journey</h4>
            <div className="social-icons">
              <a 
                href="https://www.instagram.com/dinufit_?igsh=MmVkYjU5aHh2emN6"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
              >
                <FaInstagram />
              </a>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">&copy; 2026 DiNuFit. All rights reserved.</p>
          <div className="footer-macros">
            <div className="macro-pill"><span className="macro-dot" style={{background:'#6fcf6f'}}/>Protein</div>
            <div className="macro-pill"><span className="macro-dot" style={{background:'#f0a500'}}/>Carbs</div>
            <div className="macro-pill"><span className="macro-dot" style={{background:'#e05a5a'}}/>Fats</div>
            <div className="macro-pill"><span className="macro-dot" style={{background:'#5ab4e0'}}/>Hydration</div>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;  // ← THIS is what was missing