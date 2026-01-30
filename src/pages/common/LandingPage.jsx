import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "../../styles/global.css";

const LandingPage = () => {
  const features = [
    {
      icon: "🚜",
      title: "Equipment Rental",
      description: "Access modern farming equipment without heavy investments. Rent tractors, harvesters, and more from verified providers."
    },
    {
      icon: "🤝",
      title: "Direct Connections",
      description: "Connect directly with service providers in your area. No middlemen, transparent pricing, and trusted reviews."
    },
    {
      icon: "📱",
      title: "Easy Booking",
      description: "Book equipment and services with just a few taps. Track your bookings and get real-time updates."
    },
    {
      icon: "💰",
      title: "Fair Pricing",
      description: "Competitive rates set by providers. Compare prices and choose what works best for your budget."
    },
    {
      icon: "🌾",
      title: "Seasonal Support",
      description: "Get timely access to resources during peak seasons. Plan ahead and never miss the harvest window."
    },
    {
      icon: "📊",
      title: "Smart Analytics",
      description: "Track your farming activities, expenses, and equipment usage with intuitive dashboards."
    }
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Farmer, Punjab",
      image: "👨‍🌾",
      quote: "KisaanBridge helped me rent a harvester during peak season. Saved me weeks of manual labor and increased my yield value!"
    },
    {
      name: "Priya Sharma",
      role: "Service Provider, Haryana",
      image: "👩‍💼",
      quote: "As a tractor owner, I now earn extra income by renting out my equipment when not in use. Great platform!"
    },
    {
      name: "Venkatesh Reddy",
      role: "Farmer, Telangana",
      image: "👨‍🌾",
      quote: "The booking process is so simple. Even my father who isn't tech-savvy can use this app easily."
    }
  ];

  const stats = [
    { number: "10,000+", label: "Happy Farmers" },
    { number: "2,500+", label: "Service Providers" },
    { number: "50,000+", label: "Successful Bookings" },
    { number: "15+", label: "States Covered" }
  ];

  const howItWorks = [
    { step: "1", title: "Register", description: "Create your account as a farmer or service provider in minutes" },
    { step: "2", title: "Browse", description: "Explore available equipment and services in your area" },
    { step: "3", title: "Book", description: "Select dates, confirm booking, and make secure payment" },
    { step: "4", title: "Grow", description: "Use the equipment, complete your work, and grow your harvest" }
  ];

  return (
    <div className="landing-page">
      <Navbar />

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-icon">🌿</span>
            <span>Smart Agriculture Platform</span>
          </div>

          <h1 className="hero-title">
            Bridging Farmers & <span className="highlight">Resources</span>
            <br />
            with Technology
          </h1>

          <p className="hero-text">
            Empowering Indian farmers with easy access to modern equipment,
            trusted service providers, and smart agricultural solutions.
            Join the farming revolution today!
          </p>

          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary btn-lg">
              <span>Get Started Free</span>
              <span className="btn-arrow">→</span>
            </Link>
            <Link to="/login" className="btn btn-outline-light btn-lg">
              <span>Sign In</span>
            </Link>
          </div>

          <div className="hero-trust">
            <div className="trust-avatars">
              <span className="avatar">👨‍🌾</span>
              <span className="avatar">👩‍🌾</span>
              <span className="avatar">👨‍🌾</span>
              <span className="avatar">👩‍🌾</span>
            </div>
            <p>Trusted by <strong>10,000+</strong> farmers across India</p>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-container">
            <div className="floating-card card-1">
              <span className="card-icon">🚜</span>
              <span>Equipment Ready</span>
            </div>
            <div className="floating-card card-2">
              <span className="card-icon">✅</span>
              <span>Booking Confirmed!</span>
            </div>
            <div className="floating-card card-3">
              <span className="card-icon">⭐</span>
              <span>4.9 Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <h3 className="stat-number">{stat.number}</h3>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Features</span>
            <h2 className="section-title">Everything You Need to Grow</h2>
            <p className="section-subtitle">
              Comprehensive tools and services designed specifically for the Indian farming community
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section" id="how-it-works">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Simple Process</span>
            <h2 className="section-title">How KisaanBridge Works</h2>
            <p className="section-subtitle">
              Get started in just 4 simple steps
            </p>
          </div>

          <div className="steps-grid">
            {howItWorks.map((item, index) => (
              <div key={index} className="step-card">
                <div className="step-number">{item.step}</div>
                <h3 className="step-title">{item.title}</h3>
                <p className="step-description">{item.description}</p>
                {index < howItWorks.length - 1 && <div className="step-connector"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section" id="testimonials">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Testimonials</span>
            <h2 className="section-title">What Our Community Says</h2>
            <p className="section-subtitle">
              Real stories from real farmers and service providers
            </p>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-content">
                  <p className="testimonial-quote">"{testimonial.quote}"</p>
                </div>
                <div className="testimonial-author">
                  <div className="author-avatar">{testimonial.image}</div>
                  <div className="author-info">
                    <h4 className="author-name">{testimonial.name}</h4>
                    <p className="author-role">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Transform Your Farming?</h2>
            <p className="cta-text">
              Join thousands of farmers who are already using KisaanBridge to access
              modern equipment and grow their harvest.
            </p>
            <div className="cta-actions">
              <Link to="/register" className="btn btn-white btn-lg">
                Start Your Journey
              </Link>
              <Link to="/login" className="btn btn-outline-white btn-lg">
                Already a Member? Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
