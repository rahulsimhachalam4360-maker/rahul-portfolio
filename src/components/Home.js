function Home() {
  return (
    <section className="home">
      <h1>Hi, I'm Rahul Simhachalam 👋</h1>
      <h3>FULL STACK DEVELOPER</h3>

      <p>
        I’m a passionate Full Stack Developer skilled in Java, Spring Boot,
        React, and PostgreSQL. I enjoy designing scalable backends and modern
        UIs that solve real-world problems.
      </p>

      <div className="resume-buttons">
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
        >
          📄 View Word Resume
        </a>

        <a href="/resume.docx" download className="btn btn-secondary">
          🧾 Download Word
        </a>
      </div>
    </section>
  );
}

export default Home;
