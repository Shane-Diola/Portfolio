
import Navbar from "./components/Navbar";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  Mail,
  Code2,
  Database,
  ChartNoAxesCombined,
  GraduationCap,
  ExternalLink,
  FileText,
  Award,
  Brain,
  Heart,
} from "lucide-react";

const BASE_URL = import.meta.env.BASE_URL;

const specialties = [
  {
    icon: Code2,
    title: "Programming",
    description:
      "Developing websites and applications using different programming languages and technologies.",
    skills: [
      "React",
      "TypeScript",
      "JavaScript",
      "Kotlin",
      "Python",
      "HTML",
      "CSS",
      "XML",
      "Flask",
    ],
  },
  {
    icon: Database,
    title: "Database Management",
    description:
      "Working with databases to store, organize, retrieve, and manage information.",
    skills: [
      "SQL",
      "PostgreSQL",
      "Firebase",
      "Cloud Firestore",
      "Supabase",
      "SQLAlchemy",
    ],
  },
  {
    icon: ChartNoAxesCombined,
    title: "Tools & Technologies",
    description:
      "Using development tools and platforms to build, test, and deploy software projects.",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Android Studio",
      "TensorFlow Lite",
      "Vercel",
      "Render",
      "Neon",
    ],
  },
];

const aboutCards = [
  {
    icon: Code2,
    title: "Technical Experience",
    description:
      "Building web and mobile applications, working with databases, and exploring software development.",
  },
  {
    icon: Brain,
    title: "Personal Strengths",
    description:
      "Problem-solving, creativity, adaptability, teamwork, leadership, and willingness to learn.",
  },
  {
    icon: Heart,
    title: "Personal Interests",
    description:
      "Digital illustration, playing e-games, craft making, and exploring new technologies.",
  },
];

const affiliations = [
  {
    role: "Former Esports Committee Head",
    year: "Academic Year 2025–2026",
  },
  {
    role: "Esports Committee Member",
    year: "Academic Year 2026–2027",
  },
  {
    role: "Social Media Committee Member",
    year: "Academic Year 2024–2025",
  },
  {
    role: "Sports Committee Member",
    year: "Academic Year 2023–2024",
  },
];

const projects = [
  {
    name: "PlanMate",
    category: "Web Development",
    description:
      "A personal planner application designed to organize tasks, events, routines, goals, and daily activities.",
    technologies: [
      "React",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Supabase",
      "Git",
      "GitHub",
      "Vercel",
    ],
    image: `${BASE_URL}images/planmate.png`,
    link: "https://github.com/Shane-Diola/PlanMate",
  },
  {
    name: "MaizeNex",
    category: "Mobile Application",
    description:
      "An Android application for identifying maize nutrient deficiencies using machine learning.",
    technologies: [
      "Kotlin",
      "XML",
      "Firebase",
      "Cloud Firestore",
      "Firebase Storage",
      "TensorFlow Lite",
      "Android Studio",
    ],
    image: `${BASE_URL}images/maizenex.png`,
    link: "https://maizenex.vercel.app/?fbclid=IwY2xjawWfV_tleHRuA2FlbQIxMQBwZG9mBXNydGMGYXBwX2lkDDM1MDY4NTUzMTcyOAABH1e0yjnfbXdKzBT85_tS-hYSYLm_lJKShZw3Ti-ZzmpNigxsY1HL2GRnbFX3_aem_0vkeFUlI_Cu5DI_CevVdWw",
  },
  {
    name: "JOD Builders",
    category: "Web Development",
    description:
      "A construction company website featuring project information and an administrative portal.",
    technologies: [
      "Python",
      "Flask",
      "HTML",
      "CSS",
      "JavaScript",
      "SQL",
      "SQLAlchemy",
      "Neon PostgreSQL",
      "Supabase Storage",
      "Git",
      "GitHub",
      "Render",
    ],
    image: `${BASE_URL}images/jod-builders.png`,
    link: "https://github.com/Shane-Diola/JOD-Builders",
  },
  {
    name: "AirPods Product Page",
    category: "Activity 4 · Product Web Design",
    description:
      "A product webpage for AirPods, highlighting its sleek design, features, and specifications through a responsive layout and modern UI design.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: `${BASE_URL}images/Airpods.png`,
    link: "https://shane-diola.github.io/product/",
  },
  {
    name: "Discover Canada",
    category: "Activity 5 · Country Webpage",
    description:
      "A webpage about Canada's culture, landmarks, and natural beauty, featuring responsive layouts and engaging visuals.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: `${BASE_URL}images/Canada.png`,
    link: "https://shane-diola.github.io/country/",
  },
  {
    name: "Travel Gallery",
    category: "Activity 6 · Photo Gallery",
    description:
      "A gallery showcasing twelve places I have visited through images and a responsive design.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: `${BASE_URL}images/Gallery.png`,
    link: "https://shane-diola.github.io/gallery/",
  },
  {
    name: "Dragon Ball Character Gallery",
    category: "Activity 7 · API Integration",
    description:
      "A dynamic webpage featuring Dragon Ball characters, images, and character details in a user-friendly gallery.",
    technologies: ["HTML", "CSS", "JavaScript", "REST API"],
    image: `${BASE_URL}images/DB.png`,
    link: "https://shane-diola.github.io/dbapi/",
  },
];

function SectionHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <span className="section-label">{label}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        {/* HOME */}
        <section id="home" className="hero">
          <div className="hero-overlay" />

          <div className="hero-inner">
            <div className="hero-content">
              <span className="hero-eyebrow">
                <span className="status-dot" />
                OPEN FOR OJT OPPORTUNITIES
              </span>

              <p className="hero-intro">Hello, I'm</p>

              <h1>Shane Bobadilla Diola</h1>

              <h2>Information Technology Student</h2>

              <p className="hero-description">
                An aspiring IT professional passionate about
                Data Analytics, Mobile and Web Development,
                and Database Management. I am eager to apply
                my knowledge, gain practical experience,
                and contribute to real-world projects.
              </p>

              <div className="hero-buttons">
                <a href="#projects" className="button-primary">
                  View My Projects <ArrowRight size={17} />
                </a>

                <a href="#contact" className="button-outline">
                  <Mail size={16} /> Contact Me
                </a>
              </div>

              <div className="hero-school">
                <GraduationCap size={19} />
                <span>
                  Polytechnic University of the Philippines
                  <br />
                  Sto. Tomas Campus | BSIT
                </span>
              </div>
            </div>

            <div className="hero-photo">
              <img
                src={`${BASE_URL}images/profile.webp`}
                alt="Shane Bobadilla Diola"
                className="profile-photo"
              />
            </div>
          </div>
        </section>

        {/* PROFILE */}
        <section id="profile" className="section profile-section">
          <div className="profile-content">
            <SectionHeading
              label="GET TO KNOW ME"
              title="About Me"
              description="My background, technical experience, and interests."
            />

            <p className="body-text about-description">
              I am a fourth-year Bachelor of Science in Information
              Technology student at the Polytechnic University of the
              Philippines – Sto. Tomas Campus, passionate about exploring
              how technology can create meaningful and practical solutions.
              Throughout my academic journey, I have developed an interest
              in building digital applications, understanding data, and
              exploring different areas of information technology. I
              believe that continuous learning and hands-on experience are
              essential to personal and professional growth. As I prepare
              for my On-the-Job Training, I look forward to applying my
              academic knowledge in a professional environment, gaining
              industry experience, and learning from opportunities that
              will help me grow as a future IT professional.
            </p>

            {/* ABOUT ME CARDS */}
            <div className="about-cards">
              {aboutCards.map((item) => {
                const Icon = item.icon;

                return (
                  <article className="about-card" key={item.title}>
                    <div className="about-card-icon">
                      <Icon size={24} />
                    </div>

                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                );
              })}
            </div>

            {/* AFFILIATIONS */}
            <div className="affiliations">
              <div className="affiliations-heading">
                <div className="affiliations-icon">
                  <Award size={21} />
                </div>

                <div>
                  <h3>Affiliations & Leadership</h3>
                  <p>
                    My university organizational roles and committee
                    involvement.
                  </p>
                </div>
              </div>

              <div className="affiliations-list">
                {affiliations.map((item) => (
                  <div className="affiliation-item" key={item.role}>
                    <div className="affiliation-marker" />

                    <div className="affiliation-info">
                      <strong>{item.role}</strong>
                      <span>{item.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section skills-section">
          <SectionHeading
            label="MY EXPERTISE"
            title="Technical Skills & Interests"
            description="The areas of technology I have explored and continue to develop."
          />

          <div className="specialty-grid">
            {specialties.map((item) => {
              const Icon = item.icon;

              return (
                <article className="skill-card" key={item.title}>
                  <div className="skill-icon">
                    <Icon size={25} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <div className="skill-tags">
                    {item.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section projects-section">
          <SectionHeading
            label="MY WORK"
            title="Featured Projects"
            description="A selection of academic and personal projects that demonstrate my experience and technical interests."
          />

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.name}>
                <div className="project-image">
                  <img
                    src={project.image}
                    alt={project.name}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                  <div className="project-image-placeholder">
                    <Code2 size={35} />
                    <span>{project.name}</span>
                  </div>
                </div>

                <div className="project-details">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.name}</h3>

                  <p>{project.description}</p>

                  <div className="skill-tags">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      View Project <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="section education-section">
          <SectionHeading
            label="ACADEMIC BACKGROUND"
            title="Education & Certificates"
            description="My academic journey and professional development."
          />

          {/* CURRENT EDUCATION CARD */}
          <div className="education-card">
            <div className="education-icon">
              <GraduationCap size={27} />
            </div>

            <div className="education-content">
              <span className="education-date">CURRENT EDUCATION</span>

              <h3>Polytechnic University of the Philippines</h3>

              <p>Sto. Tomas Campus</p>

              <strong>
                Bachelor of Science in Information Technology
              </strong>

              <p>BSIT Student</p>
            </div>
          </div>

          {/* CERTIFICATE CARD */}
          <div className="education-card certificate-card">
            <div className="education-icon certificate-icon">
              <Award size={27} />
            </div>

            <div className="education-content">
              <span className="education-date">
                CERTIFICATE & TRAINING
              </span>

              <h3>Seminar on AI and ML</h3>

              <a
                href={`${BASE_URL}images/Certificate%20for%20Seminar%20on%20AI%20and%20ML.pdf`}
                target="_blank"
                rel="noreferrer"
                className="certificate-link"
              >
                View Certificate <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </section>

        {/* RESUME */}
        <section id="resume" className="section resume-section">
          <div className="resume-card">
            <div className="resume-content">
              <span className="section-label">MY PROFESSIONAL PROFILE</span>
              <h2>My Resume</h2>
              <p>
                Learn more about my educational background,
                technical skills, projects, and qualifications
                through my résumé.
              </p>

              <a
                href={`${BASE_URL}resume.pdf`}
                download="Shane_Diola_Resume.pdf"
                className="resume-download-btn"
              >
                <Download size={18} />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="resume-icon">
              <FileText size={85} />
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact-section">
          <span className="section-label">GET IN TOUCH</span>
          <h2>Let's Connect!</h2>

          <p>
            I would love to hear about OJT opportunities,
            internships, and ways I can contribute to your team.
          </p>

          <a
            href="mailto:shanebobadilladiola@gmail.com"
            className="button-primary"
          >
            <Mail size={17} /> Email Me
          </a>

          <div className="social-links">
            <a
              href="https://github.com/Shane-Diola"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github />
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div>
          <strong>Shane Diola</strong>
          <span>Information Technology Student</span>
        </div>

        <p>
          © {new Date().getFullYear()} All rights reserved.
        </p>

        <a href="#home">
          Back to top <ArrowUpRight size={15} />
        </a>
      </footer>
    </>
  );
}
