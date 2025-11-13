function Home() {
  const handleShare = () => {
    const portfolioLink = "https://rahulsimhachalam4360-maker.github.io/rahul-portfolio/";

    if (navigator.share) {
      navigator.share({
        title: "Rahul Simhachalam Portfolio",
        text: "Check out my developer portfolio 🚀",
        url: portfolioLink,
      });
    } else {
      navigator.clipboard.writeText(portfolioLink);
      alert("✅ Portfolio link copied to clipboard!");
    }
  };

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

        {/* 👇 New Share Button */}
        <button onClick={handleShare} className="btn btn-success">
          🔗 Share Portfolio
        </button>
      </div>
    </section>
  );
}

export default Home;
