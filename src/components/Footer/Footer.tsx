import { Link } from 'react-router-dom'
import './Footer.css'

const footerLinks = {
    services: [
        { name: 'Hydraulic Workover', path: '/services/hydraulic-workover' },
        { name: 'Downhole Tools & Fishing', path: '/services/downhole-tools' },
        { name: 'Tubular Running', path: '/services/tubular-running' },
        { name: 'Coiled Tubing & Nitrogen', path: '/services/coiled-tubing' },
        { name: 'Slickline & Completion', path: '/services/slickline' },
        { name: 'Mudlogging', path: '/services/mudlogging' },
        { name: 'Filtration & Cleanup', path: '/services/filtration' },
        { name: 'Engineering & Projects', path: '/services/engineering' },
    ],
    company: [
        { name: 'About Us', path: '/about' },
        { name: 'QHSE', path: '/qhse' },
        { name: 'Sustainability', path: '/sustainability' },
        { name: 'Careers', path: '/careers' },
        { name: 'Contact', path: '/contact' },
    ],
    contact: {
        emergency: '+234 XXX XXX XXXX',
        email: 'info@davidsonoiltools.com',
        address: 'Lagos, Nigeria',
    }
}

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__grid">
                    {/* Company Info */}
                    <div className="footer__brand">
                        <Link to="/" className="footer__logo">
                            <span className="footer__logo-text">Davidson</span>
                            <span className="footer__logo-accent">Oiltools</span>
                        </Link>
                        <p className="footer__tagline">
                            Integrated Well Services and Engineering Solutions
                        </p>
                        <div className="footer__social">
                            <a href="#" className="footer__social-link" aria-label="LinkedIn">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                                </svg>
                            </a>
                            <a href="#" className="footer__social-link" aria-label="Twitter">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Services Links */}
                    <div className="footer__column">
                        <h4 className="footer__title">Services</h4>
                        <ul className="footer__links">
                            {footerLinks.services.map((link) => (
                                <li key={link.path}>
                                    <Link to={link.path} className="footer__link">{link.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div className="footer__column">
                        <h4 className="footer__title">Company</h4>
                        <ul className="footer__links">
                            {footerLinks.company.map((link) => (
                                <li key={link.path}>
                                    <Link to={link.path} className="footer__link">{link.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="footer__column">
                        <h4 className="footer__title">Contact</h4>
                        <div className="footer__contact">
                            <div className="footer__contact-item">
                                <span className="footer__contact-label">Emergency 24/7</span>
                                <a href={`tel:${footerLinks.contact.emergency}`} className="footer__contact-value">
                                    {footerLinks.contact.emergency}
                                </a>
                            </div>
                            <div className="footer__contact-item">
                                <span className="footer__contact-label">Email</span>
                                <a href={`mailto:${footerLinks.contact.email}`} className="footer__contact-value">
                                    {footerLinks.contact.email}
                                </a>
                            </div>
                            <div className="footer__contact-item">
                                <span className="footer__contact-label">Location</span>
                                <span className="footer__contact-value">{footerLinks.contact.address}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="footer__bottom">
                    <p className="footer__copyright">
                        © {new Date().getFullYear()} Davidson Oiltools. All rights reserved.
                    </p>
                    <div className="footer__legal">
                        <a href="#" className="footer__legal-link">Privacy Policy</a>
                        <a href="#" className="footer__legal-link">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
