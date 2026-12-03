import './App.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import InfoCard from './components/InfoCard';
import Footer from './components/Footer';
import { useEffect, useState } from "react";

function App() {
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("theme") ||
            (window.matchMedia("(prefers-color-scheme: dark)").matches
                ? "dark"
                : "light");
    });

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === "dark" ? "light" : "dark");
    };

    return (
    <>
            {/* Put your existing website content here */}

            <button className="theme-toggle" onClick={toggleTheme}>
                {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>

            {/* Rest of your website */}

        <div className="app-shell">

            {/* Navigation Bar */}
            <Navbar />

            <main>

                {/* Hero Section */}
                <HeroSection />

                {/* About Section */}
                <section className="section about-section" id="about">

                    <div className="projects-header">
                        <h2>About Me</h2>
                        <p>
                            I am a passionate developer who enjoys creating
                            dynamic web applications. Hello-Hello! I am Nz,
                            a third-year Information Technology student who
                            loves to learn, explore, and create. I am always
                            looking for new challenges and opportunities to
                            grow as a developer.
                        </p>
                    </div>

                    <div className="about-grid">

                        <div className="about-card">
                            <p>
                                As a beginner, I am constantly learning and
                                improving my skills in web development. I enjoy
                                working on projects that allow me to apply my
                                knowledge and learn new technologies. These
                                experiences boost my confidence and help me
                                become a better developer.
                            </p>

                            <p>
                                I am also an active student leader who values
                                teamwork, responsibility, and personal growth.
                                I believe collaboration and communication are
                                important in every project, and I strive to
                                create a positive environment for my team.
                            </p>
                        </div>

                        <div className="about-card">

                            <div className="about-details">
                                <strong>Studying</strong>
                                <span>BS Information Technology</span>
                            </div>

                            <div className="about-details">
                                <strong>School</strong>
                                <span>Visayas State University - Isabel Campus</span>
                            </div>

                            <div className="about-details">
                                <strong>Hobbies</strong>
                                <span>Editing, writing, and exploring new places</span>
                            </div>

                        </div>
                    </div>
                </section>

                {/* Skills Section */}
                <section className="section skills-section" id="skills">

                    <div className="section-header">
                        <p className="eyebrow">MY SKILLS</p>
                        <h2>Skills</h2>
                        <p>What I use and practice every day</p>
                    </div>
                    
                    <div className="card-grid">
                        <InfoCard
                            title="Basic Coding"
                            text="HTML, CSS"
                            image={`${import.meta.env.BASE_URL}coding.png`}
                            details="I have basic knowledge of HTML and CSS. I use HTML to create the structure of a webpage and CSS to add colors, styles, and layouts."
                        />

                        <InfoCard
                            title="Web Design"
                            text="Layout and visual design"
                            image={`${import.meta.env.BASE_URL}design.png`}
                            details="I can create simple website designs by arranging images, text, colors, and other elements. I enjoy making websites clean and easy to use."
                        />

                        <InfoCard
                            title="Leadership"
                            text="Teamwork and responsibility"
                            image={`${import.meta.env.BASE_URL}leadership.png`}
                            details="I can work with other people, share ideas, communicate, and take responsibility when completing group tasks."
                        />

                        <InfoCard
                            title="Time Management"
                            text="Balancing school, work, and personal life"
                            image={`${import.meta.env.BASE_URL}time.png`}
                            details="I manage my time by organizing my tasks, setting priorities, and completing important activities on schedule."
                        />
                    </div>
                </section>

                {/* Projects Section */}
                <section className="section projects-section" id="projects">

                    <div className="project-header">
                        <h2>Class Projects</h2>
                        <p>
                            A collection of my school projects that showcases
                            my skills, creativity, dedication to learning,
                            and problem-solving abilities.
                        </p>
                    </div>

                    <div className="project-grid">

                        {/* Project 1 */}
                        <div className="project-card">

                            <div className="project-image">
                                <img
                                    src={`${import.meta.env.BASE_URL}tricore.png`}
                                    alt="TriCore Bookify Project"
                                />
                                <div className="image-overlay">
                                    <span>View Project</span>
                                </div>
                            </div>

                            <div className="project-content">
                                <div className="project-tech">Java + MySQL</div>
                                <h3>TriCore Bookify</h3>
                                <p>
                                    A room booking management system built with
                                    Java GUI and MySQL. Users can reserve rooms,
                                    while administrators manage bookings.
                                </p>
                            </div>

                        </div>

                        {/* Project 2 */}
                        <div className="project-card">

                            <div className="project-image">
                                <img
                                    src={`${import.meta.env.BASE_URL}website.png`}
                                    alt="Personal Portfolio Website"
                                />
                                <div className="image-overlay">
                                    <span>View Project</span>
                                </div>
                            </div>

                            <div className="project-content">
                                <div className="project-tech">React + CSS</div>
                                <h3>Personal Portfolio Website</h3>
                                <p>
                                    A responsive portfolio website built with
                                    React and CSS. It showcases my projects,
                                    skills, and contact information.
                                </p>
                            </div>

                        </div>

                        {/* Project 3 */}
                        <div className="project-card">

                            <div className="project-image">
                                <img
                                    src={`${import.meta.env.BASE_URL}management.png`}
                                    alt="Student Information Management System"
                                />
                                <div className="image-overlay">
                                    <span>View Project</span>
                                </div>
                            </div>

                            <div className="project-content">
                                <div className="project-tech">Database + MySQL</div>
                                <h3>Student Information Management System</h3>
                                <p>
                                    A database-driven application for managing
                                    student records, including personal information,
                                    academic performance, and attendance.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <section className="section contact-section" id="contact">

                    <div className="contact-header">
                        <h2>Contact</h2>
                        <p>
                            If you have any questions or would like to work
                            with me, please feel free to reach out. I am
                            always open to new opportunities and
                            collaborations. Let's connect and create
                            something amazing together!
                        </p>
                    </div>

                    <div className="contact-grid">

                        <div className="contact-card">
                            <span>Email</span>
                            <p>niezelle.loreto@gmail.com</p>
                        </div>

                        <div className="contact-card">
                            <span>Facebook</span>
                            <p>
                                facebook.com/niezelle.loreto
                            </p>
                        </div>

                        <div className="contact-card">
                            <span>Phone</span>
                            <p>+63 000 123 4567</p>
                        </div>

                        <div className="contact-card">
                            <span>Location</span>
                            <p>Isabel, Leyte, Philippines</p>
                        </div>

                    </div>
                </section>

            </main>

            {/* Footer */}
            <Footer />

        </div>
    </>
    );
}

export default App;