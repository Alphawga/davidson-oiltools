import { Link } from 'react-router-dom'
import { Hero, ServiceCard } from '../../components'
import './Home.css'

// Temporary placeholder image URLs - will be replaced with actual images
const heroImage = 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=1920&q=80'

const services = [
    {
        title: 'Hydraulic Workover Services',
        description: 'Efficient well intervention without rig mobilization. Maximize uptime with our modern HWO units and experienced crews.',
        image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&q=80',
        link: '/services/hydraulic-workover',
    },
    {
        title: 'Downhole Tools & Fishing',
        description: 'Extensive tool inventory for complex downhole operations. Rapid deployment. Expert fishing services when you need recovery solutions.',
        image: 'https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=800&q=80',
        link: '/services/downhole-tools',
    },
    {
        title: 'Tubular Running & Handling',
        description: 'Precision tubular running services with advanced torque and drift management. Reduce NPT with proven procedures.',
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
        link: '/services/tubular-running',
    },
    {
        title: 'Coiled Tubing & Nitrogen',
        description: 'Top-of-the-range equipment and experienced personnel for wellbore cleanout, stimulation, and nitrogen pumping operations.',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
        link: '/services/coiled-tubing',
    },
    {
        title: 'Slickline & Upper Completion',
        description: 'Reliable slickline operations for plug setting, gauge runs, and completion activities. Field-proven equipment and operators.',
        image: 'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=800&q=80',
        link: '/services/slickline',
    },
    {
        title: 'Integrated Mudlogging',
        description: 'Real-time formation evaluation and wellsite monitoring. Advanced sensors and experienced geologists for informed drilling decisions.',
        image: 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=800&q=80',
        link: '/services/mudlogging',
    },
    {
        title: 'Filtration & Wellbore Clean-up',
        description: 'Comprehensive solids control and filtration systems. Protect your reservoir and maximize production with proper wellbore conditioning.',
        image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80',
        link: '/services/filtration',
    },
    {
        title: 'Engineering & Projects (EPC)',
        description: 'Full-cycle project management from concept to commissioning. Engineering design, procurement, and construction expertise.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
        link: '/services/engineering',
    },
]

const stats = [
    { value: '99.8%', label: 'Safety Compliance Rate' },
    { value: 'ISO', label: '9001, 14001, 45001 Certified' },
    { value: '24/7', label: 'HSE Monitoring' },
    { value: 'Zero', label: 'Compromise ESG Commitment' },
]

const challenges = [
    {
        title: 'Operational Downtime',
        description: 'Equipment failures and delays cost thousands per hour. You need reliable intervention services that respond fast and execute flawlessly.',
    },
    {
        title: 'Vendor Fragmentation',
        description: 'Coordinating multiple service providers creates communication gaps, scheduling conflicts, and increased HSE risks across your operations.',
    },
    {
        title: 'Compliance Pressure',
        description: 'Stringent QHSE requirements demand partners with proven safety records and environmental responsibility—not just technical capability.',
    },
]

const whyDavidson = [
    {
        title: 'Integrated Operations',
        description: 'Eliminate coordination headaches with single-source accountability. Our service lines work together seamlessly, reducing interface risks.',
    },
    {
        title: 'Proven Reliability',
        description: 'Field-tested equipment, certified technicians, and rigorous maintenance programs ensure operations run without unexpected failures.',
    },
    {
        title: 'Rapid Response',
        description: 'Emergency situations demand immediate action. Our 24/7 dispatch and strategically positioned equipment minimize downtime costs.',
    },
]

export default function Home() {
    return (
        <main className="home">
            {/* Hero Section */}
            <Hero
                title="Integrated Well Services and Engineering Solutions"
                subtitle="From hydraulic workover services to facility upgrade projects, Davidson Oiltools delivers superior services with industry-leading QHSE standards which has led to patronage and loyalty from our clients."
                primaryCta={{ text: 'Request Technical Consultation', to: '/contact' }}
                secondaryCta={{ text: 'Explore Our Services', to: '/services' }}
                backgroundImage={heroImage}
            />

            {/* Trust Bar */}
            <section className="trust-bar">
                <div className="container">
                    <div className="trust-bar__items">
                        <span className="trust-bar__item">8 Specialized Service Lines</span>
                        <span className="trust-bar__divider">|</span>
                        <span className="trust-bar__item">24/7 Emergency Response</span>
                        <span className="trust-bar__divider">|</span>
                        <span className="trust-bar__item">ISO-Certified Operations</span>
                        <span className="trust-bar__divider">|</span>
                        <span className="trust-bar__item">Qualified Expert Professionals</span>
                    </div>
                </div>
            </section>

            {/* Problem Statement Section */}
            <section className="section">
                <div className="container">
                    <div className="section__header">
                        <h2 className="section__title">Well Intervention Challenges That Impact Your Bottom Line</h2>
                    </div>
                    <div className="challenges-grid">
                        {challenges.map((challenge, index) => (
                            <div key={index} className="challenge-card">
                                <span className="challenge-card__number">0{index + 1}</span>
                                <h3 className="challenge-card__title">{challenge.title}</h3>
                                <p className="challenge-card__description">{challenge.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="section section--alt">
                <div className="container">
                    <div className="section__header">
                        <h2 className="section__title">Complete Well Intervention and Engineering Capabilities Under One Roof</h2>
                        <p className="section__subtitle">
                            Davidson Oiltools eliminates vendor complexity with integrated services spanning every phase of well intervention. Our comprehensive approach reduces coordination risks, accelerates project timelines, and ensures consistent QHSE standards.
                        </p>
                    </div>
                    <div className="services-grid">
                        {services.map((service) => (
                            <ServiceCard key={service.link} {...service} />
                        ))}
                    </div>
                    <div className="section__cta">
                        <p className="section__cta-text">Need Multiple Services? Let's Design Your Integrated Solution</p>
                        <Link to="/contact" className="btn btn--primary">Schedule Consultation</Link>
                    </div>
                </div>
            </section>

            {/* QHSE Stats Section */}
            <section className="section section--dark">
                <div className="container">
                    <div className="section__header">
                        <h2 className="section__title">Operations Built on QHSE Excellence</h2>
                        <p className="section__subtitle">
                            In high-risk environments, safety isn't negotiable. Our QHSE-first approach protects your people, assets, and reputation while delivering operational excellence.
                        </p>
                    </div>
                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <div key={index} className="stat-card">
                                <span className="stat-card__value">{stat.value}</span>
                                <span className="stat-card__label">{stat.label}</span>
                            </div>
                        ))}
                    </div>
                    <div className="section__cta">
                        <Link to="/qhse" className="btn-link btn-link--white">
                            View Our QHSE Certifications
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why Davidson Section */}
            <section className="section">
                <div className="container">
                    <div className="section__header">
                        <h2 className="section__title">Why Operators Choose Davidson Oiltools</h2>
                    </div>
                    <div className="why-grid">
                        {whyDavidson.map((item, index) => (
                            <div key={index} className="why-card">
                                <h3 className="why-card__title">{item.title}</h3>
                                <p className="why-card__description">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ESG Strip */}
            <section className="esg-strip">
                <div className="container">
                    <div className="esg-strip__content">
                        <h2 className="esg-strip__title">Responsible Operations for Sustainable Energy</h2>
                        <p className="esg-strip__text">
                            Our commitment to environmental stewardship and ethical business practices aligns with the evolving expectations of the energy industry.
                        </p>
                        <Link to="/sustainability" className="btn btn--secondary">
                            Learn About Our Sustainability Initiatives
                        </Link>
                    </div>
                </div>
            </section>

            {/* Final CTA Section */}
            <section className="section cta-section">
                <div className="container">
                    <div className="cta-section__content">
                        <h2 className="cta-section__title">Ready to Optimize Your Well Intervention Strategy?</h2>
                        <p className="cta-section__text">
                            Whether you need emergency fishing services, planned workover operations, or a complete EPC solution, our technical team is ready to discuss your specific requirements.
                        </p>
                        <div className="cta-section__buttons">
                            <Link to="/contact" className="btn btn--primary">Request Service Quote</Link>
                            <Link to="/contact" className="btn btn--secondary">Schedule Technical Discussion</Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}
