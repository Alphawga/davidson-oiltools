import { Link } from 'react-router-dom'
import { Hero } from '../../components'
import './About.css'

const values = [
    { title: 'Safety First', description: 'Every decision prioritizes the wellbeing of our people and protection of the environment' },
    { title: 'Operational Excellence', description: 'We execute with precision, discipline, and attention to detail' },
    { title: 'Integrity', description: 'Transparent communication and ethical conduct in every interaction' },
    { title: 'Collaboration', description: 'We succeed by working seamlessly with our clients and within our teams' },
    { title: 'Accountability', description: 'We own our commitments and deliver on our promises' },
    { title: 'Innovation', description: 'Continuous improvement drives our technical and operational advancement' },
]

const capabilities = [
    { value: '150+', label: 'Certified Technicians', description: 'Specialized training programs ensure our teams handle the most challenging scenarios' },
    { value: '$50M+', label: 'Equipment Fleet', description: 'Modern, well-maintained equipment delivers reliability when you need it most' },
    { value: 'Multiple', label: 'Operational Bases', description: 'Strategic positioning enables rapid response and local expertise' },
    { value: 'Full ISO', label: 'Certification Suite', description: 'Industry-recognized management systems govern every aspect of our operations' },
]

const heroImage = 'https://images.unsplash.com/photo-1581093458791-9af9f2fe7bff?w=1920&q=80'

export default function About() {
    return (
        <main className="about">
            <Hero
                title="Engineering Excellence in Well Intervention"
                subtitle="Davidson Oiltools combines technical expertise, operational discipline, and QHSE leadership to deliver integrated solutions that keep oil and gas operations running safely and efficiently."
                backgroundImage={heroImage}
                size="medium"
            />

            {/* Intro Section */}
            <section className="section">
                <div className="container">
                    <div className="about__intro">
                        <p className="about__intro-text body-large">
                            Founded to address the industry's need for reliable, comprehensive well intervention services, Davidson Oiltools has grown into a trusted partner for operators and contractors across the region. Our success stems from a simple principle: deliver what we promise, every time, without compromising safety or quality.
                        </p>
                        <p className="about__intro-text body-large">
                            Today, we operate eight specialized service lines with the equipment, personnel, and systems to handle projects ranging from routine completions to complex emergency interventions. Our integrated approach eliminates the coordination challenges that plague multi-vendor operations while maintaining the specialized expertise each service demands.
                        </p>
                        <p className="about__intro-text body-large">
                            What sets us apart isn't just our technical capabilities—it's our unwavering commitment to QHSE excellence, transparent communication, and long-term partnerships built on performance and trust.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission, Vision, Values */}
            <section className="section section--alt">
                <div className="container">
                    <div className="mvv-grid">
                        <div className="mvv-card">
                            <h3 className="mvv-card__title">Our Mission</h3>
                            <p className="mvv-card__text">
                                To provide safe, efficient, and environmentally responsible well intervention solutions that maximize asset value for our clients while fostering a culture of excellence and continuous improvement.
                            </p>
                        </div>
                        <div className="mvv-card">
                            <h3 className="mvv-card__title">Our Vision</h3>
                            <p className="mvv-card__text">
                                To be the preferred integrated oilfield services partner in our operational regions, recognized for technical innovation, QHSE leadership, and unwavering reliability.
                            </p>
                        </div>
                    </div>

                    <div className="values-section">
                        <h3 className="values-section__title">Our Core Values</h3>
                        <div className="values-grid">
                            {values.map((value, index) => (
                                <div key={index} className="value-card">
                                    <h4 className="value-card__title">{value.title}</h4>
                                    <p className="value-card__description">{value.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Capabilities */}
            <section className="section">
                <div className="container">
                    <div className="section__header">
                        <h2 className="section__title">Built for Complex Operations</h2>
                    </div>
                    <div className="capabilities-grid">
                        {capabilities.map((cap, index) => (
                            <div key={index} className="capability-card">
                                <span className="capability-card__value">{cap.value}</span>
                                <h4 className="capability-card__label">{cap.label}</h4>
                                <p className="capability-card__description">{cap.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section section--dark">
                <div className="container">
                    <div className="about-cta">
                        <h2 className="about-cta__title">Partner With a Team That Understands Your Challenges</h2>
                        <div className="about-cta__buttons">
                            <Link to="/services" className="btn btn--primary">View Our Services</Link>
                            <Link to="/contact" className="btn btn--outline-white">Contact Our Team</Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}
