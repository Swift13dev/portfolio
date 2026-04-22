import {
  aboutParagraphs,
  extras,
  personalDetails,
  profile,
  researchInterests,
  skills,
} from "../data/profile";

function HomePage() {
  return (
    <div className="page page--home">
      <section className="hero-card">
        <div className="hero-card__content">
          <p className="section-label">Home</p>
          <h3>
            Building thoughtful AI systems with strong academic grounding and
            real-world intent.
          </h3>
          <p>
            {profile.university} student, {profile.cgpa}, focused on intelligent
            products that make advanced technology more useful, accessible, and
            practical.
          </p>
        </div>
        <div className="hero-card__image">
          <img
            src={`${import.meta.env.BASE_URL}haritha-photo.jpg`}
            alt="Haritha Neela portrait"
          />
        </div>
      </section>

      <section className="content-section" id="about">
        <p className="section-label">About Me</p>
        {aboutParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      <section className="content-section" id="research">
        <p className="section-label">Research Interests</p>
        <div className="interest-grid">
          {researchInterests.map((item) => (
            <article className="interest-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section" id="details">
        <p className="section-label">Personal Details</p>
        <div className="details-grid">
          {personalDetails.map((detail) => (
            <div className="detail-card" key={detail.label}>
              <span>{detail.label}</span>
              <strong>{detail.value}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="content-section" id="skills">
        <p className="section-label">Skills</p>
        <div className="skill-list">
          {skills.map((skill) => (
            <span className="skill-chip" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="content-section" id="highlights">
        <p className="section-label">Highlights</p>
        <div className="timeline-card">
          <h3>Academic Edge</h3>
          <p>{profile.scholarship}</p>
        </div>
        <div className="extra-grid">
          {extras.map((item) => (
            <article className="extra-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
