import { Link } from "react-router-dom";
import Logo from "./Logo";

const Footer = () => (
  <footer className="site-footer no-print">
    <div className="container-x footer-inner">
      <div className="footer-brand">
        <Link to="/" className="brand">
          <Logo size={28} />
          <span className="brand__text">
            ATS<span> Resume Builder</span>
          </span>
        </Link>
        <p>Free, private and ATS-friendly. Your resume never leaves your browser.</p>
      </div>
      <div className="footer-links">
        <a href="#features">Features</a>
        <a href="#templates">Templates</a>
        <Link to="/builder">Open builder</Link>
      </div>
    </div>
    <div className="container-x footer-legal">
      © {new Date().getFullYear()} ATS Resume Builder. All rights reserved. Developed and managed by{" "}
      <a href="http://github.com/Naitik-Dholakiya/" target="_blank" rel="noreferrer">
        naitik-dholakiya
      </a>
      .
    </div>
  </footer>
);

export default Footer;
