
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container">

        <Link className="navbar-brand" to="/">
          SheRise <span>♡</span>
        </Link>

        <div className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/scholarships">Scholarships</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <Link to="/scholarships" className="nav-button">
          Apply Now
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;


