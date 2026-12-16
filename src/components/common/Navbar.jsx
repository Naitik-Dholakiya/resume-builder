import { Link, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Logo from "./Logo";

const Navbar = () => {
  const { pathname } = useLocation();
  const onBuilder = pathname === "/builder";

  return (
    <header className="site-nav no-print">
      <div className={`site-nav__inner ${onBuilder ? "site-nav__inner--wide" : ""}`}>
        <Link to="/" className="brand" aria-label="ATS Resume Builder home">
          <Logo />
          <span className="brand__text">
            ATS<span> Resume Builder</span>
          </span>
        </Link>

        {!onBuilder && (
          <nav className="site-nav__links" aria-label="Primary">
            <a href="#features">Features</a>
            <a href="#templates">Templates</a>
            <a href="#how">How it works</a>
            <a href="#faq">FAQ</a>
          </nav>
        )}

        <div className="site-nav__cta">
          {onBuilder ? (
            <Link to="/" className="ui-btn ui-btn--ghost ui-btn--sm">
              Home
            </Link>
          ) : (
            <Link to="/builder" className="ui-btn ui-btn--ink ui-btn--sm">
              Build resume <ArrowRight size={15} />
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
