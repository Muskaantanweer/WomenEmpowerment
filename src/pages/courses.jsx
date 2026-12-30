
import { Link } from "react-router-dom";

function Courses() {
  const courses = [
    {
      icon: "💻",
      title: "Web Development",
      description: "Learn HTML, CSS, JavaScript and React."
    },
    {
      icon: "🤖",
      title: "Artificial Intelligence",
      description: "Explore AI tools, machine learning and AI applications."
    },
    {
      icon: "📢",
      title: "Digital Marketing",
      description: "Learn SEO, social media and online marketing."
    },
    {
      icon: "🔐",
      title: "Cybersecurity",
      description: "Understand online safety and cyber protection."
    },
    {
      icon: "🗣️",
      title: "Communication Skills",
      description: "Improve your confidence and communication."
    },
    {
      icon: "📊",
      title: "Computer Skills",
      description: "Learn essential computer and office skills."
    }
  ];

  return (
    <div className="courses-page">
      <section className="courses-hero">
        <span>LEARN • GROW • SUCCEED</span>
        <h1>Discover Your Potential</h1>
        <p>
          Learn new skills, build confidence and create a brighter future
          with SheRise.
        </p>
      </section>

      <section className="courses-section">
        <h2>Explore Our Courses</h2>
        <p>Choose a learning path and start building your future.</p>

        <div className="courses-grid">
          {courses.map((course, index) => (
            <div className="course-card" key={index}>
              <div className="course-icon">{course.icon}</div>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <Link to="/application" className="course-btn">
                Apply Now →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Courses;
