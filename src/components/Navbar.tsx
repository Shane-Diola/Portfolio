
import { useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

const links = [
  { label: "Home", id: "home" },
  { label: "Profile", id: "profile" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Education", id: "education" },
  { label: "Resume", id: "resume" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      {/* BRAND / LOGO */}
      <a
        href="#home"
        className="navbar-brand"
        onClick={(e) => {
          e.preventDefault();
          navigate("home");
        }}
      >
        <img
          src={`${import.meta.env.BASE_URL}images/LOGO.png`}
          alt="Shane Diola Portfolio Logo"
          className="navbar-logo"
        />
      </a>

      {/* MOBILE MENU BUTTON */}
      <button
        type="button"
        className="mobile-menu-button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* NAVIGATION */}
      <nav
        className={`nav-links ${menuOpen ? "nav-open" : ""}`}
      >
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={(e) => {
              e.preventDefault();
              navigate(link.id);
            }}
          >
            {link.label}
          </a>
        ))}

        {/* CONTACT BUTTON */}
        <button
          type="button"
          className="nav-contact"
          onClick={() => navigate("contact")}
        >
          Email Me
          <ArrowUpRight size={16} />
        </button>
      </nav>
    </header>
  );
}
