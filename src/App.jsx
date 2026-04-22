import { NavLink, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";
import { profile } from "./data/profile";

function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar__content">
          <p className="sidebar__eyebrow">AI x Real-World Utility</p>
          <h1>{profile.name}</h1>
          <h2>{profile.title}</h2>
          <p className="sidebar__summary">{profile.shortSummary}</p>

          <nav className="sidebar__nav" aria-label="Primary navigation">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "nav-link nav-link--active" : "nav-link"
              }
              end
            >
              <span className="nav-link__line" />
              <span className="nav-link__label">Home</span>
            </NavLink>
            <NavLink
              to="/projects"
              className={({ isActive }) =>
                isActive ? "nav-link nav-link--active" : "nav-link"
              }
            >
              <span className="nav-link__line" />
              <span className="nav-link__label">Projects</span>
            </NavLink>
          </nav>

          <div className="sidebar__contacts">
            <a href={`mailto:${profile.personalEmail}`}>{profile.personalEmail}</a>
            <a href={`mailto:${profile.collegeEmail}`}>{profile.collegeEmail}</a>
            <a href={`tel:${profile.phoneHref}`}>{profile.phone}</a>
          </div>

          <div className="sidebar__socials">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="Open GitHub profile"
              className="social-icon-link"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="social-icon"
              >
                <path
                  d="M12 2C6.477 2 2 6.596 2 12.267c0 4.537 2.865 8.387 6.839 9.746.5.095.682-.221.682-.493 0-.244-.009-.89-.014-1.747-2.782.617-3.37-1.37-3.37-1.37-.455-1.187-1.11-1.503-1.11-1.503-.908-.636.069-.624.069-.624 1.004.072 1.532 1.058 1.532 1.058.892 1.568 2.341 1.115 2.91.853.091-.664.349-1.116.635-1.373-2.221-.259-4.556-1.14-4.556-5.072 0-1.12.39-2.035 1.03-2.753-.103-.26-.447-1.304.098-2.718 0 0 .84-.276 2.75 1.052A9.293 9.293 0 0 1 12 6.844c.85.004 1.706.117 2.505.344 1.909-1.328 2.748-1.052 2.748-1.052.546 1.414.202 2.458.1 2.718.64.718 1.028 1.633 1.028 2.753 0 3.941-2.339 4.81-4.566 5.064.359.319.679.949.679 1.913 0 1.381-.012 2.496-.012 2.834 0 .274.18.593.688.492C19.138 20.65 22 16.802 22 12.267 22 6.596 17.523 2 12 2Z"
                  fill="currentColor"
                />
              </svg>
            </a>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
