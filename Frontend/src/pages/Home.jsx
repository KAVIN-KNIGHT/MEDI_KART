import { Link } from 'react-router-dom';
import '../styles/home.css';
import deliveryIcon from '../assets/images/delivery.png';
import trustedQualityIcon from '../assets/images/partners.png';
import satisfactionIcon from '../assets/images/satisfaction.png';
export default function Home() { return (<>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to MediKart</h1>
          <p>Your trusted online pharmacy for quality medicines and healthcare products.</p>
          <Link to="/products" className="hero-btn shop-link">Shop Now</Link>
        </div>
      </section>

      {/* Services Section */}
      <section className="services">
        <Link to="/products" className="service-card" style={{ background: 'linear-gradient(to right, #fff7fa, #fdeef2)' }}>
          <span className="card-icon" aria-hidden="true">🧴</span>
          <span>Explore Skin Care</span>
        </Link>
        <Link to="/products" className="service-card" style={{ background: 'linear-gradient(to right, #faf5ff, #f3ebff)' }}>
          <span className="card-icon" aria-hidden="true">✂️</span>
          <span>Explore Hair Care</span>
        </Link>
        <Link to="/doctors" className="service-card" style={{ background: 'linear-gradient(to right, #f7fff8, #ecfaed)' }}>
          <span className="card-icon" aria-hidden="true">🏥</span>
          <span>Browse specialties</span>
        </Link>
        <Link to="/contact" className="service-card" style={{ background: 'linear-gradient(to right, #f5fbff, #e8f4ff)' }}>
          <span className="card-icon" aria-hidden="true">💻</span>
          <span>Ask about consultations</span>
        </Link>
        <Link to="/contact" className="service-card" style={{ background: 'linear-gradient(to right, #f9f7ff, #f0ebff)' }}>
          <span className="card-icon" aria-hidden="true">🔬</span>
          <span>Ask about lab tests</span>
        </Link>
      </section>

      {/* Health Categories Section */}
      <section className="health-categories">
        <h2>Browse by Health Conditions</h2>
        <div className="categories">
          <Link to="/categories/diabetes-care" className="category-card" style={{ background: 'linear-gradient(to right, #fff7fa, #fdeef2)' }}>
            <span className="card-icon" aria-hidden="true">🩸</span>
            <span>Diabetes Care</span>
          </Link>
          <Link to="/categories/cardiac-care" className="category-card" style={{ background: 'linear-gradient(to right, #faf5ff, #f3ebff)' }}>
            <span className="card-icon" aria-hidden="true">❤️</span>
            <span>Cardiac Care</span>
          </Link>
          <Link to="/categories/stomach-care" className="category-card" style={{ background: 'linear-gradient(to right, #f7fff8, #ecfaed)' }}>
            <span className="card-icon" aria-hidden="true">🩺</span>
            <span>Stomach Care</span>
          </Link>
          <Link to="/categories/pain-relief" className="category-card" style={{ background: 'linear-gradient(to right, #f5fbff, #e8f4ff)' }}>
            <span className="card-icon" aria-hidden="true">💊</span>
            <span>Pain Relief</span>
          </Link>
          <Link to="/categories/oral-care" className="category-card" style={{ background: 'linear-gradient(to right, #f9f7ff, #f0ebff)' }}>
            <span className="card-icon" aria-hidden="true">🦷</span>
            <span>Oral Care</span>
          </Link>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <h2>Why Choose Us?</h2>
        <div className="reasons">
          <div className="reason-card" style={{ background: 'linear-gradient(to right, #fff7fa, #fdeef2)' }}>
            <div className="reason-image">
              <img src={deliveryIcon} alt="Fast Delivery Icon" />
            </div>
            <h3>Fast Delivery</h3>
            <p>We guarantee quick and reliable delivery for your convenience, no matter where you are.</p>
          </div>
          <div className="reason-card" style={{ background: 'linear-gradient(to right, #f9f7ff, #f0ebff)' }}>
            <div className="reason-image">
              <img src={trustedQualityIcon} alt="Trusted Quality Icon" />
            </div>
            <h3>Trusted Quality</h3>
            <p>All our products come from certified suppliers and are tested for quality, ensuring your safety.</p>
          </div>
          <div className="reason-card" style={{ background: 'linear-gradient(to right, #f5fbff, #e8f4ff)' }}>
            <div className="reason-image">
              <img src={satisfactionIcon} alt="Customer Satisfaction Icon" />
            </div>
            <h3>Customer Satisfaction</h3>
            <p>We care about your health and satisfaction, providing top-notch customer service and support.</p>
          </div>
        </div>
      </section>

</>); }
