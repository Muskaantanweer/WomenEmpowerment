
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-content">

          <span className="hero-tag">
            EMPOWERING WOMEN, BUILDING FUTURES
          </span>

          <h1>
            Her Dreams.
            <br />
            Her Education.
            <br />
            <span>Her Future.</span>
          </h1>

          <p>
            Every woman deserves an opportunity to learn,
            grow and achieve her dreams. Discover scholarships,
            education and career opportunities with SheRise.
          </p>

          <Link to="/scholarships" className="primary-btn">
            Explore Scholarships →
          </Link>

        </div>
      </section>

      <section className="features-section">
        <h2>Opportunities For Every Woman</h2>
        <p>Discover the support you need to achieve your dreams.</p>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>🎓 Scholarships</h3>
            <p>Explore government and private scholarships.</p>
          </div>

          <div className="feature-card">
            <h3>📚 Education</h3>
            <p>Discover courses, subjects and learning opportunities.</p>
          </div>

          <div className="feature-card">
            <h3>💼 Career Support</h3>
            <p>Explore internships, skills and career opportunities.</p>
          </div>

        </div>
      </section>
    </>
  );
}

export default Home;

