
import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="navbar">
        <h2>EducationApp</h2>
        <nav>
          <a href="#home">Home</a>
          <a href="#courses">Courses</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>

      <section id="home" className="hero">
        <h1>Welcome to EducationApp</h1>
        <p>Learn Programming and Build Your Future</p>
        <button onClick={() => setCount(count + 1)}>
          Students Enrolled: {count}
        </button>
      </section>

      <section id="courses" className="courses">
        <h1>Our Courses</h1>

        <div className="course-container">
          <div className="course-card">
            <h2>Java</h2>
            <p>Learn Core Java and Advanced Java.</p>
          </div>

          <div className="course-card">
            <h2>Python</h2>
            <p>Learn Python programming from basics.</p>
          </div>

          <div className="course-card">
            <h2>AWS Cloud</h2>
            <p>Learn Cloud Computing and AWS services.</p>
          </div>

          <div className="course-card">
            <h2>DevOps</h2>
            <p>Learn Jenkins, Docker and Kubernetes.</p>
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <h1>About EducationApp</h1>
        <p>
          EducationApp provides practical training to students
          and helps them develop industry-ready skills.
        </p>
      </section>

      <section id="contact" className="contact">
        <h1>Contact Us</h1>
        <p>Email: info@educationapp.com</p>
        <p>Phone: 9876543210</p>
      </section>

      <footer>
        <p>© 2026 EducationApp. All Rights Reserved.</p>
      </footer>
    </>
  )
}

export default App
