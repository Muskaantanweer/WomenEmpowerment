
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg sherise-navbar">
      <div className="container">

        {/* Logo */}
        <NavLink className="navbar-brand sherise-logo" to="/">
          SheRise<span>.</span>
          <small>Empowering Every Woman</small>
        </NavLink>

        {/* Mobile Menu Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#sheriseMenu"
          aria-controls="sheriseMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="sheriseMenu">
          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/about">
                About Us
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/scholarships">
                Scholarships
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/courses">
                Courses
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/career">
                Career
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/contact">
                Contact
              </NavLink>
            </li>

            {/* AI Chatbot */}
            <li className="nav-item">
              <NavLink className="nav-link" to="/chatbot">
                AI Chatbot
              </NavLink>
            </li>

            <li className="nav-item ms-lg-3">
              <NavLink className="sherise-login" to="/login">
                Login / Sign Up
              </NavLink>
            </li>

            <li className="nav-item ms-lg-3">
              <NavLink className="sherise-apply-btn" to="/application">
                Apply Now
              </NavLink>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;


