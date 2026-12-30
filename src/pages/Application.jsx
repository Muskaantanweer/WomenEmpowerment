
import { useState } from "react";

function Application() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    dob: "",
    qualification: "",
    address: "",
    applicationType: "Scholarship",
    details: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your application has been submitted successfully!");
    console.log(formData);
  };

  return (
    <div className="application-page">
      <div className="application-layout">

        {/* LEFT IMAGE SECTION */}
        <div className="application-visual">
          <img
            src="/images/women-education.jpg"
            alt="Women pursuing education"
          />

          <div className="image-overlay">
            <h2>Educate. Empower. Excel.</h2>
            <p>Her Education. Her Dreams. Her Future.</p>
          </div>
        </div>

        {/* RIGHT FORM SECTION */}
        <div className="application-container">
          <span className="section-tag">JOIN SHERISE</span>

          <h1>Application Form</h1>

          <p>
            Take the next step towards your education and career goals.
          </p>

          <form onSubmit={handleSubmit} className="application-form">

            <label>Full Name *</label>
            <input type="text" name="name" placeholder="Enter your full name"
              value={formData.name} onChange={handleChange} required />

            <label>Email Address *</label>
            <input type="email" name="email" placeholder="Enter your email"
              value={formData.email} onChange={handleChange} required />

            <label>Mobile Number *</label>
            <input type="tel" name="phone" placeholder="Enter mobile number"
              value={formData.phone} onChange={handleChange} required />

            <label>Date of Birth</label>
            <input type="date" name="dob"
              value={formData.dob} onChange={handleChange} />

            <label>Educational Qualification *</label>
            <input type="text" name="qualification"
              placeholder="e.g. 12th, BCA, Graduation"
              value={formData.qualification} onChange={handleChange} required />

            <label>Address</label>
            <textarea name="address" placeholder="Enter your address"
              value={formData.address} onChange={handleChange} />

            <label>Application Type *</label>
            <select name="applicationType"
              value={formData.applicationType} onChange={handleChange}>
              <option value="Scholarship">Scholarship</option>
              <option value="Courses">Courses</option>
              <option value="Career Support">Career Support / Internship</option>
            </select>

            <label>Scholarship / Course / Career Details</label>
            <input type="text" name="details"
              placeholder="Enter your preferred opportunity"
              value={formData.details} onChange={handleChange} />

            <label>Additional Message</label>
            <textarea name="message"
              placeholder="Tell us about your goals..."
              value={formData.message} onChange={handleChange} />

            <button type="submit" className="application-submit">
              Submit Application
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Application;


