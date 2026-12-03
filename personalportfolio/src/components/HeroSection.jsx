function HeroSection() {
    return (
        <section className="hero" id="home">
            <div className="hero-content">
                <h1>
                    Niezelle
                    <span>A. Loreto</span>
                </h1>

                <div className="hero-tags">
                    <span>Student</span>
                    <span>Leader</span>
                    <span>Designer</span>
                    <span>Explorer</span>
                </div>

                <p>
                    I strive to learn, serve, and inspire, believing that
                    true growth begins beyond the comfort zone. Through
                    continuous learning, leadership, and perseverance, I aim
                    to make a positive impact wherever I go.
                </p>

                <div className="hero-buttons">
                    <a href="#projects" className="primary-btn">
                        See my projects
                    </a>

                    <a href="#contact" className="secondary-btn">
                        Let's connect
                    </a>
                </div>
            </div>

            <div className="hero-image">
                <img
                    src={`${import.meta.env.BASE_URL}profile.png`}
                    alt="Niezelle A. Loreto"
                />
            </div>
        </section>
    );
}

export default HeroSection;