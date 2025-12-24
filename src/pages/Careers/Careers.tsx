import { Link } from 'react-router-dom'
import { Hero } from '../../components'
import './Careers.css'

const heroImage = 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&q=80'

const benefits = [
    'Competitive base salary with performance bonuses',
    'Comprehensive medical, dental, and vision insurance',
    'Generous paid time off and rotation schedules',
    'Paid certifications and professional development',
    'Education support and tuition assistance',
    'Family benefits and support programs',
]

const whyDavidson = [
    { title: 'Technical Excellence', description: 'Work with industry-leading equipment and experienced professionals.' },
    { title: 'Safety-First Culture', description: 'Your wellbeing is non-negotiable. Our track record proves our commitment.' },
    { title: 'Career Development', description: 'Clear advancement pathways and comprehensive training programs.' },
    { title: 'Competitive Compensation', description: 'Industry-competitive salaries and recognition programs.' },
]

export default function Careers() {
    return (
        <main className="careers-page">
            <Hero
                title="Build Your Career in Energy with Davidson Oiltools"
                subtitle="Join a team where technical excellence meets safety leadership, career growth is supported, and your work directly contributes to powering the world's energy needs."
                backgroundImage={heroImage}
                size="medium"
                primaryCta={{ text: 'View Open Positions', to: '#positions' }}
            />

            {/* Why Davidson */}
            <section className="section">
                <div className="container">
                    <div className="section__header">
                        <h2 className="section__title">Why Top Talent Chooses Davidson Oiltools</h2>
                    </div>
                    <div className="careers-why-grid">
                        {whyDavidson.map((item, index) => (
                            <div key={index} className="careers-why-card">
                                <h3 className="careers-why-card__title">{item.title}</h3>
                                <p className="careers-why-card__description">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="section section--alt">
                <div className="container">
                    <div className="section__header">
                        <h2 className="section__title">Comprehensive Benefits Package</h2>
                    </div>
                    <div className="benefits-grid">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="benefit-item">
                                <span className="benefit-item__icon">✓</span>
                                <span className="benefit-item__text">{benefit}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Open Positions */}
            <section className="section" id="positions">
                <div className="container">
                    <div className="section__header">
                        <h2 className="section__title">Current Opportunities</h2>
                    </div>
                    <div className="positions-placeholder">
                        <p className="positions-placeholder__text">
                            No current openings match your skills? We're always interested in connecting with talented professionals.
                        </p>
                        <Link to="/contact" className="btn btn--primary">Submit General Application</Link>
                    </div>
                </div>
            </section>

            {/* Equal Opportunity */}
            <section className="section section--dark">
                <div className="container">
                    <div className="eeo-section">
                        <h2 className="eeo-section__title">Equal Opportunity Employer</h2>
                        <p className="eeo-section__text">
                            Davidson Oiltools is committed to creating a diverse and inclusive workplace where all qualified applicants receive consideration regardless of race, color, religion, gender, gender identity or expression, sexual orientation, national origin, genetics, disability, age, or veteran status.
                        </p>
                        <div className="eeo-section__contact">
                            <span>📧 careers@davidsonoiltools.com</span>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}
