import { Link } from 'react-router-dom'
import { Hero } from '../../components'
import './Sustainability.css'

const heroImage = 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1920&q=80'

const pillars = [
    {
        title: 'Environmental',
        icon: '🌍',
        items: [
            'Emissions reduction and fleet optimization',
            'Waste minimization and recycling programs',
            'Water stewardship and conservation',
            'Biodiversity protection in operational areas',
        ],
    },
    {
        title: 'Social',
        icon: '👥',
        items: [
            'Local hiring and skills development',
            'Equal opportunity employment',
            'Community engagement and investment',
            'Health, safety, and wellbeing programs',
        ],
    },
    {
        title: 'Governance',
        icon: '⚖️',
        items: [
            'Zero tolerance for bribery and corruption',
            'Transparent contracting and procurement',
            'Comprehensive compliance programs',
            'Ethical supply chain management',
        ],
    },
]

export default function Sustainability() {
    return (
        <main className="sustainability-page">
            <Hero
                title="Building a Sustainable Future for Energy"
                subtitle="The energy industry is evolving, and so are we. Our ESG commitments align operational excellence with environmental responsibility, social accountability, and ethical governance."
                backgroundImage={heroImage}
                size="medium"
            />

            {/* Intro */}
            <section className="section">
                <div className="container">
                    <div className="sustainability-intro">
                        <p className="body-large">
                            Sustainability isn't just about environmental protection—it's about creating lasting value for all stakeholders. Our Environmental, Social, and Governance (ESG) framework guides decision-making across our business, from equipment investments to community engagement, ensuring we operate as responsible stewards of the resources entrusted to us.
                        </p>
                    </div>
                </div>
            </section>

            {/* ESG Pillars */}
            <section className="section section--alt">
                <div className="container">
                    <div className="pillars-grid">
                        {pillars.map((pillar, index) => (
                            <div key={index} className="pillar-card">
                                <span className="pillar-card__icon">{pillar.icon}</span>
                                <h3 className="pillar-card__title">{pillar.title}</h3>
                                <ul className="pillar-card__list">
                                    {pillar.items.map((item, idx) => (
                                        <li key={idx}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Energy Transition */}
            <section className="section">
                <div className="container">
                    <div className="section__header">
                        <h2 className="section__title">Adapting for Tomorrow's Energy Landscape</h2>
                    </div>
                    <div className="transition-content">
                        <p className="body-large">
                            The global energy transition presents both challenges and opportunities. While oil and gas remain essential to global energy security, we're positioning our business to support the evolving industry through investment in cleaner operational technologies, skills development for emerging energy services, and innovation in efficiency and emissions reduction.
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section section--dark">
                <div className="container">
                    <div className="sustainability-cta">
                        <h2 className="sustainability-cta__title">ESG Questions or Partnership Opportunities?</h2>
                        <p className="sustainability-cta__text">
                            Whether you're evaluating vendors based on ESG criteria or interested in collaborative sustainability initiatives, we're ready to discuss how we can work together responsibly.
                        </p>
                        <div className="sustainability-cta__buttons">
                            <Link to="/contact" className="btn btn--primary">Request ESG Information</Link>
                            <Link to="/contact" className="btn btn--outline-white">Discuss Sustainability Partnership</Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}
