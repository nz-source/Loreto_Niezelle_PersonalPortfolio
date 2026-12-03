function Navbar({ theme, toggleTheme }) {
    return (
        <header className="navbar">
            <a href="#home" className="brand">
                Niezelle Loreto
            </a>

            <nav aria-label="Main navigation">
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#skills">Skills</a>
                <a href="#projects">Projects</a>
                <a href="#contact">Contact</a>

                <button
                    className="theme-toggle"
                    type="button"
                    onClick={toggleTheme}
                    aria-label="Toggle color theme"
                    title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                >
                    {theme === "dark" ? "☀️" : "🌙"}
                </button>
            </nav>
        </header>
    );
}

export default Navbar;