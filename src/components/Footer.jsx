import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3 className="footer-logo">
            Product<span className="logo-highlight">Hub</span>
          </h3>
          <p className="footer-description">
            Your premium marketplace for managing and discovering amazing products.
          </p>
        </div>

        <div className="footer-links">
          <div className="link-group">
            <h4>Platform</h4>
            <ul>
              <li><a href="/products">Browse</a></li>
              <li><a href="/add">Add Product</a></li>
            </ul>
          </div>
          <div className="link-group">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} ProductHub. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
