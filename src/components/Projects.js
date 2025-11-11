function Projects() {
  return (
    <section className="projects">
      <h2>My Projects</h2>

      <div className="project-card">
        <h3>🛒 Mini E-Commerce App</h3>
        <p>
          A full-stack e-commerce app built with Spring Boot (Backend),
          React (Frontend), and PostgreSQL (Database). Includes product listing,
          CRUD operations, and REST API integration.
        </p>
        <a
          href="https://github.com/rahulsimhachalam4360-maker/MiniEcommerceProject/tree/main"
          target="_blank"
          rel="noreferrer"
          className="btn"
        >
          View Code on GitHub
        </a>
      </div>
    </section>
  );
}

export default Projects;
