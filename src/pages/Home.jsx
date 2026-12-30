
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="sherise-home">

      {/* HERO SECTION */}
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

          <div className="hero-buttons">
            <Link to="/scholarships" className="primary-btn">
              Explore Scholarships →
            </Link>

            <Link to="/about" className="secondary-btn">
              Discover SheRise
            </Link>
          </div>

          <div className="hero-note">
            ✨ Education is the first step towards empowerment.
          </div>

        </div>
      </section>

      {/* STATISTICS SECTION */}
      <section className="stats-section">
        <div className="stat-card">
          <h2>100+</h2>
          <p>Learning Opportunities</p>
        </div>

        <div className="stat-card">
          <h2>50+</h2>
          <p>Scholarship Resources</p>
        </div>

        <div className="stat-card">
          <h2>25+</h2>
          <p>Career Resources</p>
        </div>

        <div className="stat-card">
          <h2>24/7</h2>
          <p>Online Access</p>
        </div>
      </section>

      {/* OPPORTUNITIES SECTION */}
      <section className="features-section">

        <span className="section-tag">WHAT WE OFFER</span>

        <h2>Opportunities For Every Woman</h2>

        <p className="section-description">
          Discover the support you need to achieve your dreams.
        </p>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon">🎓</div>
            <h3>Scholarships</h3>
            <p>
              Explore government and private scholarships
              to support your education.
            </p>
            <Link to="/scholarships">Explore More →</Link>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Education & Courses</h3>
            <p>
              Discover learning resources, professional
              courses and new skills.
            </p>
            <Link to="/courses">Explore Courses →</Link>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💼</div>
            <h3>Career Support</h3>
            <p>
              Explore internships, job opportunities
              and career guidance.
            </p>
            <Link to="/career">Explore Careers →</Link>
          </div>

        </div>
      </section>

      {/* WHY CHOOSE SHERISE */}
      <section className="why-section">

        <div className="why-content">

          <span className="section-tag">WHY SHERISE?</span>

          <h2>
            Your Dreams Matter.
            <span> Your Future Matters.</span>
          </h2>

          <p>
            SheRise aims to make education and opportunities
            more accessible to women. We bring learning,
            scholarship information and career resources
            together on one platform.
          </p>

          <ul>
            <li>✓ Easy access to scholarship information</li>
            <li>✓ Educational and skill development resources</li>
            <li>✓ Career and internship guidance</li>
            <li>✓ A platform designed to encourage women</li>
          </ul>

          <Link to="/about" className="primary-btn">
            Learn More About Us →
          </Link>

        </div>

      </section>

      {/* JOIN SECTION */}
      <section className="join-section">

        <h2>Ready to Rise and Shine?</h2>

        <p>
          Take the first step towards your educational
          and professional dreams with SheRise.
        </p>

        <Link to="/scholarships" className="join-btn">
          Start Exploring →
        </Link>

      </section>

    </div>
  );
}

export default Home;


