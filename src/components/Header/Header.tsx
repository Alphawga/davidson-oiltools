import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import './Header.css'

const services = [
    {
        category: 'Well Intervention',
        items: [
            { name: 'Hydraulic Workover', path: '/services/hydraulic-workover' },
            { name: 'Downhole Tools & Fishing', path: '/services/downhole-tools' },
            { name: 'Tubular Running', path: '/services/tubular-running' },
        ]
    },
    {
        category: 'Completion',
        items: [
            { name: 'Slickline & Upper Completion', path: '/services/slickline' },
            { name: 'Coiled Tubing & Nitrogen', path: '/services/coiled-tubing' },
        ]
    },
    {
        category: 'Support Services',
        items: [
            { name: 'Integrated Mudlogging', path: '/services/mudlogging' },
            { name: 'Filtration & Wellbore Cleanup', path: '/services/filtration' },
            { name: 'Engineering & Projects', path: '/services/engineering' },
        ]
    }
]

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [servicesOpen, setServicesOpen] = useState(false)

    return (
        <header className="header">
            <div className="header__container container">
                {/* Logo */}
                <Link to="/" className="header__logo">
                    <span className="header__logo-text">Davidson</span>
                    <span className="header__logo-accent">Oiltools</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="header__nav">
                    {/* Services with Dropdown */}
                    <div
                        className="nav-item nav-item--has-dropdown"
                        onMouseEnter={() => setServicesOpen(true)}
                        onMouseLeave={() => setServicesOpen(false)}
                    >
                        <NavLink to="/services" className="nav-item__link">
                            Services
                            <svg className="nav-item__arrow" width="10" height="6" viewBox="0 0 10 6" fill="none">
                                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                            </svg>
                        </NavLink>

                        {/* Mega Menu Dropdown */}
                        <div className={`nav-dropdown ${servicesOpen ? 'is-open' : ''}`}>
                            <div className="nav-dropdown__inner container">
                                {services.map((group) => (
                                    <div key={group.category} className="nav-dropdown__column">
                                        <h4 className="nav-dropdown__title">{group.category}</h4>
                                        <ul className="nav-dropdown__links">
                                            {group.items.map((item) => (
                                                <li key={item.path}>
                                                    <Link to={item.path} className="nav-dropdown__link">
                                                        {item.name}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}

                                {/* Featured Panel */}
                                <div className="nav-dropdown__featured">
                                    <div className="nav-dropdown__featured-content">
                                        <h4 className="nav-dropdown__featured-title">Need Multiple Services?</h4>
                                        <p className="nav-dropdown__featured-text">
                                            Let us design an integrated solution for your project.
                                        </p>
                                        <Link to="/contact" className="btn-link">
                                            Get Consultation
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <NavLink to="/about" className="nav-item__link">About</NavLink>
                    <NavLink to="/qhse" className="nav-item__link">QHSE</NavLink>
                    <NavLink to="/sustainability" className="nav-item__link">Sustainability</NavLink>
                    <NavLink to="/careers" className="nav-item__link">Careers</NavLink>

                    <Link to="/contact" className="btn btn--primary header__cta">
                        Contact Us
                    </Link>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className={`nav-toggle ${mobileMenuOpen ? 'is-open' : ''}`}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle navigation menu"
                >
                    <span className="nav-toggle__bar"></span>
                    <span className="nav-toggle__bar"></span>
                    <span className="nav-toggle__bar"></span>
                </button>
            </div>

            {/* Mobile Navigation */}
            <div className={`mobile-nav ${mobileMenuOpen ? 'is-open' : ''}`}>
                <nav className="mobile-nav__inner">
                    <NavLink to="/services" className="mobile-nav__link" onClick={() => setMobileMenuOpen(false)}>Services</NavLink>
                    <NavLink to="/about" className="mobile-nav__link" onClick={() => setMobileMenuOpen(false)}>About</NavLink>
                    <NavLink to="/qhse" className="mobile-nav__link" onClick={() => setMobileMenuOpen(false)}>QHSE</NavLink>
                    <NavLink to="/sustainability" className="mobile-nav__link" onClick={() => setMobileMenuOpen(false)}>Sustainability</NavLink>
                    <NavLink to="/careers" className="mobile-nav__link" onClick={() => setMobileMenuOpen(false)}>Careers</NavLink>
                    <Link to="/contact" className="btn btn--primary" onClick={() => setMobileMenuOpen(false)}>Contact Us</Link>
                </nav>
            </div>
        </header>
    )
}
