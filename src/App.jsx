import React, { useState, useEffect } from "react";
import "./App.css";
import acicLogo from "/Acic.jpg";
import mietLogo from "/miet.png";

const trainerName = "Mr. Charanjeet Singh Sidhu";
const trainerDesignation = "AI & ML Trainer";

const schoolOptions = [
  "Select Your School",
  "ABM Sr. Sec. School, Haldwani",
  "Evergreen Sr. Sec. School, Haldwani",
  "Gurukul International Sr. Sec. School, Haldwani",
  "Doon Convent Sr. Sec. School, Haldwani",
];

function App() {
  const [form, setForm] = useState({
    school: "",
    name: "",
    phone: "",
    email: "",
    role: "",
    classInfo: "",
    subject: "",
    review: "",
    futureSession: "",
    ratings: {
      sessionQuality: "",
      trainerKnowledge: "",
      interactivity: "",
      contentRelevance: "",
      clarity: "",
      overall: "",
    },
  });

  const [dateTime, setDateTime] = useState("");
  const [message, setMessage] = useState("");
  const [progress, setProgress] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setDateTime(new Date().toLocaleString());
  }, []);

  useEffect(() => {
    const totalFields = 12;
    let filled = 0;

    if (form.school && form.school !== "Select Your School") filled++;
    if (form.name) filled++;
    if (form.phone) filled++;
    if (form.email) filled++;
    if (form.role) filled++;
    if (form.role === "Student" && form.classInfo) filled++;
    if (form.role === "Teacher" && form.subject) filled++;
    Object.values(form.ratings).forEach((r) => r && filled++);
    if (form.review) filled++;
    if (form.futureSession) filled++;

    setProgress(Math.round((filled / totalFields) * 100));
  }, [form]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRatingChange = (e) => {
    setForm({
      ...form,
      ratings: { ...form.ratings, [e.target.name]: e.target.value },
    });
  };

  const validateForm = () => {
    if (!form.school || form.school === "Select Your School") {
      setMessage("⚠️ Please select your school.");
      return false;
    }
    if (!form.name || !form.phone || !form.email || !form.role) {
      setMessage("⚠️ Please fill all mandatory fields.");
      return false;
    }
    if (form.role === "Student" && !form.classInfo) {
      setMessage("⚠️ Please select your class/stream.");
      return false;
    }
    if (form.role === "Teacher" && !form.subject) {
      setMessage("⚠️ Please enter your subject.");
      return false;
    }
    for (let key in form.ratings) {
      if (!form.ratings[key]) {
        setMessage(`⚠️ Please rate "${key}"`);
        return false;
      }
    }
    if (!form.review) {
      setMessage("⚠️ Please write your review.");
      return false;
    }
    if (!form.futureSession) {
      setMessage("⚠️ Please suggest future sessions.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const url =
      "https://script.google.com/macros/s/AKfycbyuLl6NXbmZF1Crc8aEPjTPujyuUJe2Tqz1JRn0RqY8fZKjA22TzfyvEBrHBH78ThXb5w/exec";

    const fullData = { ...form, trainerName, trainerDesignation, dateTime };

    try {
      setLoading(true);

      await fetch(url, {
        method: "POST",
        body: JSON.stringify(fullData),
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
      });

      setTimeout(() => {
        setLoading(false);
        setSubmitted(true);
      }, 1500);
    } catch (err) {
      setLoading(false);
      setMessage("❌ Submission failed. Please check your connection.");
    }
  };

  const ratingLabels = [
    { name: "sessionQuality", label: "How was the session overall?" },
    { name: "trainerKnowledge", label: "Rate the trainer’s knowledge" },
    { name: "interactivity", label: "How interactive was the session?" },
    { name: "contentRelevance", label: "Content relevance & usefulness" },
    { name: "clarity", label: "Trainer clarity & understandability" },
    { name: "overall", label: "Your overall satisfaction" },
  ];

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Submitting your feedback...</p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="thankyou-screen">
        <div className="thankyou-content">
          <span>🎉</span>
          <h1>Thank You! </h1>
          <p>For Your Valueable Feedback</p>
          <p>Your feedback has been successfully submitted.</p>
          <div className="contact-info">
            <p>
              Meanwhile, if you have any queries kindly connect with us at: <br />
              <b>Email:</b> info@acicdevbhumi.org <br />
              <b>Phone:</b>+91-7302360613<br />
              <b>LinkedIn:</b>{" "}
              <a
                href="https://www.linkedin.com/in/acic-devbhumi-93a277357/"
                target="_blank"
                rel="noreferrer"
              >
                Connect Here
              </a>
            </p>
            <p>
              Designed & Developed by ❤️ Charanjeet Singh Sidhu | MIET Kumaon, ACIC Devbhoomi 🌍 Innovation Hub 💡
            </p>
            <button
              onClick={() => (window.location.href = "/")}
              style={{
                padding: "10px 20px",
                marginTop: "15px",
                backgroundColor: "#00796b",
                color: "#fff",
                borderRadius: "8px",
                cursor: "pointer",
                border: "none",
              }}
            >
              Go Back to Form
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-container">
      {/* Animated background with balls */}
      <div className="animated-background">
        <div className="ball"></div>
        <div className="ball"></div>
        <div className="ball"></div>
      </div>

      <header className="header">
        <div className="logo-section">
          <img src={mietLogo} alt="MIET Logo" className="logo large" />
          <img src={acicLogo} alt="ACIC Logo" className="logo large" />
        </div>

        <div className="header-center">
          <h1>AI (Artificial Intelligence) Awareness Session Feedback</h1>
          <h3>
            {trainerName} — {trainerDesignation}
          </h3>
        </div>

        <div className="datetime-box">
          <p>{dateTime}</p>
        </div>
      </header>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        {/* School */}
        <div className="form-group">
          <label>
            School Name <span className="mandatory">*</span>
          </label>
          <select name="school" value={form.school} onChange={handleChange}>
            {schoolOptions.map((school) => (
              <option key={school} value={school}>
                {school}
              </option>
            ))}
          </select>
        </div>

        {/* Name */}
        <div className="form-group">
          <label>
            Name <span className="mandatory">*</span>
          </label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        {/* Phone */}
        <div className="form-group">
          <label>
            Phone <span className="mandatory">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            value={form.phone}
            onChange={handleChange}
          />
        </div>

        {/* Email */}
        <div className="form-group">
          <label>
            Email <span className="mandatory">*</span>
          </label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        {/* Role */}
        <div className="form-group">
          <label>
            Role <span className="mandatory">*</span>
          </label>
          <select name="role" value={form.role} onChange={handleChange}>
            <option value="">Select Role</option>
            <option value="Student">Student</option>
            <option value="Teacher">Teacher</option>
          </select>
        </div>

        {/* Class (if Student) */}
        {form.role === "Student" && (
          <div className="form-group">
            <label>
              Class / Stream <span className="mandatory">*</span>
            </label>
            <select name="classInfo" value={form.classInfo} onChange={handleChange}>
              <option value="">Select Class / Stream</option>
              <option value="9th">9th</option>
              <option value="10th">10th</option>
              <option value="11th Science">11th Science</option>
              <option value="11th Commerce">11th Commerce</option>
              <option value="11th Arts">11th Arts</option>
              <option value="12th Science">12th Science</option>
              <option value="12th Commerce">12th Commerce</option>
              <option value="12th Arts">12th Arts</option>
            </select>
          </div>
        )}

        {/* Subject (if Teacher) */}
        {form.role === "Teacher" && (
          <div className="form-group">
            <label>
              Subject <span className="mandatory">*</span>
            </label>
            <input
              type="text"
              name="subject"
              placeholder="Enter your subject"
              value={form.subject}
              onChange={handleChange}
            />
          </div>
        )}

        {/* Ratings Section */}
        <h3>Rate the session (1-5)</h3>
        {ratingLabels.map((item) => (
          <div className="form-group rating-group" key={item.name}>
            <label>{item.label} <span className="mandatory">*</span></label>
            <div className="rating-balls">
              {[1, 2, 3, 4, 5].map((val) => (
                <span
                  key={val}
                  className={`ball-rating ${form.ratings[item.name] === val.toString() ? "selected" : ""}`}
                  onClick={() =>
                    handleRatingChange({
                      target: { name: item.name, value: val.toString() },
                    })
                  }
                >
                  {val}
                </span>
              ))}
            </div>
          </div>
        ))}

        {/* Review */}
        <div className="form-group">
          <label>
            Your Review <span className="mandatory">*</span>
          </label>
          <textarea
            name="review"
            placeholder="Write your feedback here..."
            value={form.review}
            onChange={handleChange}
          ></textarea>
        </div>

        {/* Future Session Suggestions */}
        <div className="form-group">
          <label>
            Suggest Future Sessions <span className="mandatory">*</span>
          </label>
          <input
            type="text"
            name="futureSession"
            placeholder="Any topics you want in future?"
            value={form.futureSession}
            onChange={handleChange}
          />
        </div>

        {message && <p className="error-message">{message}</p>}

        <button type="submit" className="submit-button">
          Submit Feedback
        </button>
        <p>
          Designed & Developed by ❤️ Charanjeet Singh Sidhu | MIET Kumaon, ACIC Devbhoomi 🌍 Innovation Hub 💡
        </p>
      </form>
    </div>
  );
}

export default App;
