import { NavLink } from 'react-router-dom';
import './Header.scss';

function Header() {
    return (
        <header className="header">
            <div className="header__inner container">
                <NavLink to="/" className="header__logo">
                    <span className="header__logo-icon">⟨/⟩</span>
                    <span className="header__logo-text">
                        Cipher<span className="header__logo-accent">SQL</span>Studio
                    </span>
                </NavLink>

                <nav className="header__nav">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            `header__nav-link ${isActive ? 'header__nav-link--active' : ''}`
                        }
                        end
                    >
                        Home
                    </NavLink>
                    <NavLink
                        to="/assignments"
                        className={({ isActive }) =>
                            `header__nav-link ${isActive ? 'header__nav-link--active' : ''}`
                        }
                    >
                        Assignments
                    </NavLink>
                </nav>
            </div>
        </header>
    );
}

export default Header;
