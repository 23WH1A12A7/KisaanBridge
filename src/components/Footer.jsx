import { Link } from "react-router-dom";
import "../styles/global.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { label: "Features", path: "/#features" },
      { label: "How It Works", path: "/#how-it-works" },
      { label: "Pricing", path: "/pricing" },
      { label: "Testimonials", path: "/#testimonials" }
    ],
    company: [
      { label: "About Us", path: "/about" },
      { label: "Careers", path: "/careers" },
      { label: "Blog", path: "/blog" },
      { label: "Press", path: "/press" }
    ],
    support: [
      { label: "Help Center", path: "/help" },
      { label: "Contact Us", path: "/contact" },
      { label: "FAQs", path: "/faqs" },
      { label: "Community", path: "/community" }
    ],
    legal: [
      { label: "Privacy Policy", path: "/privacy" },
      { label: "Terms of Service", path: "/terms" },
      { label: "Cookie Policy", path: "/cookies" },
      { label: "Disclaimer", path: "/disclaimer" }
    ]
  };

  const socialLinks = [
    { icon: "📘", label: "Facebook", url: "https://facebook.com" },
    { icon: "🐦", label: "Twitter", url: "https://twitter.com" },
    { icon: "📸", label: "Instagram", url: "https://instagram.com" },
    { icon: "💼", label: "LinkedIn", url: "https://linkedin.com" },
    { icon: "📺", label: "YouTube", url: "https://youtube.com" }
  ];


  return (
    <footer className="footer">
      {/* Main Footer */}
      <div className="footer-main">
        <div className="footer-container">
          {/* Brand Column */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="logo-icon">🌾</span>
              <span className="logo-text">KisaanBridge</span>
            </Link>
            <p className="footer-tagline">
              Empowering Indian farmers with modern agricultural solutions. 
              Connect, grow, and thrive with our trusted community.
            </p>
            <div className="footer-social">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            {/* Contact Section */}
            <div className="footer-contact" style={{ marginTop: 20 }}>
              <h4 style={{ color: "var(--primary-green)", marginBottom: 6 }}>Contact</h4>
              <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--primary-green-dark)", fontWeight: 500 }}>
                <span role="img" aria-label="email">📧</span>
                <a href="mailto:kisaanbridge@gmail.com" style={{ color: "var(--primary-green-dark)", fontWeight: 600 }}>kisaanbridge@gmail.com</a>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div className="footer-links-grid">
            <div className="footer-links-column">
              <h4>Product</h4>
              <ul>
                {footerLinks.product.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-links-column">
              <h4>Company</h4>
              <ul>
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-links-column">
              <h4>Support</h4>
              <ul>
                {footerLinks.support.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-links-column">
              <h4>Legal</h4>
              <ul>
                {footerLinks.legal.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="footer-newsletter">
        <div className="footer-container">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h4>Stay Updated</h4>
              <p>Get the latest news, tips, and updates from the farming community.</p>
            </div>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="newsletter-input"
              />
              <button type="submit" className="btn btn-primary">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <div className="footer-container">
          <p className="copyright">
            © {currentYear} KisaanBridge. All rights reserved. Made with ❤️ for Indian Farmers.
          </p>
          <div className="footer-badges">
            <span className="badge">🔒 Secure</span>
            <span className="badge">🇮🇳 Made in India</span>
            <span className="badge">🌱 Eco-Friendly</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
