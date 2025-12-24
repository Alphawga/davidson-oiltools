import { Hero, ServiceCard } from '../../components'
import './Services.css'

const heroImage = 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=1920&q=80'

const services = [
    {
        title: 'Hydraulic Workover Services',
        description: 'Hydraulic workover units provide a cost-effective alternative to traditional rig-based interventions, enabling well maintenance, recompletions, and remedial work without the mobilization costs and footprint of drilling rigs.',
        image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&q=80',
        link: '/services/hydraulic-workover',
    },
    {
        title: 'Downhole Tools & Fishing',
        description: 'Our comprehensive downhole tools inventory and specialized fishing expertise solve the complex challenges operators face during drilling, completion, and intervention operations.',
        image: 'https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=800&q=80',
        link: '/services/downhole-tools',
    },
    {
        title: 'Tubular Running & Handling',
        description: 'Precision tubular running operations require experienced crews, proper equipment, and rigorous procedures to ensure wellbore integrity and minimize non-productive time.',
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
        link: '/services/tubular-running',
    },
    {
        title: 'Coiled Tubing & Nitrogen',
        description: 'Coiled tubing operations provide continuous circulation and intervention capabilities for wellbore cleanout, matrix stimulation, and specialized downhole work.',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
        link: '/services/coiled-tubing',
    },
    {
        title: 'Slickline & Upper Completion',
        description: 'Slickline operations provide cost-effective solutions for routine well maintenance, completion activities, and production optimization with reliable equipment.',
        image: 'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=800&q=80',
        link: '/services/slickline',
    },
    {
        title: 'Integrated Mudlogging',
        description: 'Real-time formation evaluation and wellsite monitoring provide critical data for safe, efficient drilling operations with advanced sensor technology.',
        image: 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=800&q=80',
        link: '/services/mudlogging',
    },
    {
        title: 'Filtration & Wellbore Clean-up',
        description: 'Effective solids control and wellbore conditioning protect reservoir quality and maximize production potential through comprehensive filtration systems.',
        image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80',
        link: '/services/filtration',
    },
    {
        title: 'Engineering & Projects (EPC)',
        description: 'Complex oilfield projects require comprehensive engineering, efficient procurement, and skilled construction management from concept to commissioning.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
        link: '/services/engineering',
    },
]

export default function Services() {
    return (
        <main className="services-page">
            <Hero
                title="Comprehensive Well Intervention Services"
                subtitle="Eight specialized service lines. One integrated approach. Complete solutions for every phase of your well lifecycle—from drilling and completion to production optimization and abandonment."
                backgroundImage={heroImage}
                size="medium"
            />

            <section className="section">
                <div className="container">
                    <div className="services-page__grid">
                        {services.map((service) => (
                            <ServiceCard key={service.link} {...service} />
                        ))}
                    </div>
                </div>
            </section>
        </main>
    )
}
