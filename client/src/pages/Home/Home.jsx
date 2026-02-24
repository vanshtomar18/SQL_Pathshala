import { Link } from 'react-router-dom';
import './Home.scss';

function Home() {
    return (
        <div className="home">
            <section className="home__hero">
                <div className="home__hero-bg">
                    <div className="home__hero-grid"></div>
                    <div className="home__hero-glow home__hero-glow--1"></div>
                    <div className="home__hero-glow home__hero-glow--2"></div>
                </div>

                <div className="home__hero-content container">
                    <div className="home__badge">
                        <span className="home__badge-dot"></span>
                        Interactive SQL Learning
                    </div>

                    <h1 className="home__title">
                        Master SQL with
                        <span className="home__title-accent"> Real Practice</span>
                    </h1>

                    <p className="home__subtitle">
                        Write, execute, and learn SQL queries against real databases.
                        Get intelligent hints when you're stuck — never the full answer.
                    </p>

                    <div className="home__actions">
                        <Link to="/assignments" className="home__btn home__btn--primary">
                            Start Practicing
                            <span className="home__btn-arrow">→</span>
                        </Link>
                    </div>

                    <div className="home__stats">
                        <div className="home__stat">
                            <span className="home__stat-value">10+</span>
                            <span className="home__stat-label">Assignments</span>
                        </div>
                        <div className="home__stat">
                            <span className="home__stat-value">6</span>
                            <span className="home__stat-label">Tables</span>
                        </div>
                        <div className="home__stat">
                            <span className="home__stat-value">3</span>
                            <span className="home__stat-label">Difficulty Levels</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="home__features container">
                <h2 className="home__features-title">How It Works</h2>
                <div className="home__features-grid">
                    <div className="home__feature">
                        <div className="home__feature-icon">📋</div>
                        <h3 className="home__feature-title">Pick an Assignment</h3>
                        <p className="home__feature-desc">
                            Browse through curated SQL challenges from Easy to Hard difficulty.
                        </p>
                    </div>
                    <div className="home__feature">
                        <div className="home__feature-icon">✍️</div>
                        <h3 className="home__feature-title">Write Your Query</h3>
                        <p className="home__feature-desc">
                            Use the integrated Monaco code editor with SQL syntax highlighting.
                        </p>
                    </div>
                    <div className="home__feature">
                        <div className="home__feature-icon">⚡</div>
                        <h3 className="home__feature-title">Execute & Learn</h3>
                        <p className="home__feature-desc">
                            Run queries in real-time against a live PostgreSQL database.
                        </p>
                    </div>
                    <div className="home__feature">
                        <div className="home__feature-icon">💡</div>
                        <h3 className="home__feature-title">Get Smart Hints</h3>
                        <p className="home__feature-desc">
                            Stuck? Get AI-powered hints that guide without giving the answer.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;
