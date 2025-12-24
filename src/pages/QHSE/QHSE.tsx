import { Link } from 'react-router-dom'
import { Hero } from '../../components'
import './QHSE.css'

const heroImage = 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=1920&q=80'

const certifications = [
    { title: 'ISO 9001:2015', description: 'Quality Management' },
    { title: 'ISO 14001:2015', description: 'Environmental Management' },
    { title: 'ISO 45001:2018', description: 'Occupational Health & Safety' },
]

export default function QHSE() {
    return (
        <main className="qhse-page">
            <Hero
                title="QHSE Excellence: The Foundation of Everything We Do"
                subtitle="In high-consequence environments, there's no room for compromise. Our Quality, Health, Safety, and Environmental management systems protect people, assets, and the environment."
                backgroundImage={heroImage}
                size="medium"
            />

            {/* Philosophy */}
            <section className="section">
                <div className="container">
                    <div className="section__header">
                        <h2 className="section__title">Safety Isn't a Priority—It's a Prerequisite</h2>
                    </div>
                    <div className="qhse-intro">
                        <p className="body-large">
                            Priorities change. Deadlines shift. But our commitment to QHSE never wavers. Every operation is planned, executed, and reviewed through the lens of protecting our people, our clients' assets, and the environment. This non-negotiable stance has earned us the trust of the industry's most demanding operators.
                        </p>
                    </div>
                </div>
            </section>

            {/* Key Areas */}
            <section className="section section--alt">
                <div className="container">
                    <div className="qhse-grid">
                        <div className="qhse-card">
                            <h3 className="qhse-card__title">Quality Management</h3>
                            <p className="qhse-card__description">
                                Systematic quality control processes ensure consistent service delivery across all operations. From equipment maintenance to operational procedures, we maintain rigorous standards that meet or exceed industry benchmarks.
                            </p>
                        </div>
                        <div className="qhse-card">
                            <h3 className="qhse-card__title">Health & Safety</h3>
                            <p className="qhse-card__description">
                                Every person returns home safely, every day. This simple goal drives comprehensive safety management systems, extensive training programs, and a culture where safety leadership is everyone's responsibility.
                            </p>
                        </div>
                        <div className="qhse-card">
                            <h3 className="qhse-card__title">Environmental Stewardship</h3>
                            <p className="qhse-card__description">
                                Operating responsibly means minimizing environmental impact through proactive management, efficient resource use, and continuous improvement of our environmental performance.
                            </p>
                        </div>
                        <div className="qhse-card">
                            <h3 className="qhse-card__title">Security Management</h3>
                            <p className="qhse-card__description">
                                Asset security, information protection, and personnel safety require comprehensive security protocols aligned with industry best practices and client requirements.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Certifications */}
            <section className="section">
                <div className="container">
                    <div className="section__header">
                        <h2 className="section__title">Recognized Standards. Verified Performance.</h2>
                    </div>
                    <div className="certs-grid">
                        {certifications.map((cert, index) => (
                            <div key={index} className="cert-card">
                                <h4 className="cert-card__title">{cert.title}</h4>
                                <p className="cert-card__description">{cert.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Emergency Response */}
            <section className="section section--dark">
                <div className="container">
                    <div className="emergency-section">
                        <div className="emergency-section__content">
                            <h2 className="emergency-section__title">Prepared for Every Scenario</h2>
                            <p className="emergency-section__text">
                                From well control situations to medical emergencies, our 24/7 response capabilities and trained personnel ensure rapid, effective action when seconds count.
                            </p>
                            <div className="emergency-section__contact">
                                <span className="emergency-section__label">Emergency Contact</span>
                                <a href="tel:+234XXXXXXXXXX" className="emergency-section__phone">+234 XXX XXX XXXX</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section">
                <div className="container">
                    <div className="qhse-cta">
                        <h2 className="qhse-cta__title">QHSE Questions? We're Happy to Discuss Our Approach</h2>
                        <p className="qhse-cta__text">
                            We understand that QHSE performance is a critical factor in vendor selection. Our team is available to walk through our management systems and share performance data.
                        </p>
                        <div className="qhse-cta__buttons">
                            <Link to="/contact" className="btn btn--primary">Request QHSE Documentation</Link>
                            <Link to="/contact" className="btn btn--secondary">Schedule QHSE Discussion</Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}
