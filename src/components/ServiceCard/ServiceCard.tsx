import { Link } from 'react-router-dom'
import './ServiceCard.css'

interface ServiceCardProps {
    title: string
    description: string
    image: string
    link: string
}

export default function ServiceCard({ title, description, image, link }: ServiceCardProps) {
    return (
        <article className="service-card">
            <div className="service-card__image-wrapper">
                <img src={image} alt={title} className="service-card__image" />
            </div>
            <div className="service-card__content">
                <h3 className="service-card__title">{title}</h3>
                <p className="service-card__description">{description}</p>
                <Link to={link} className="service-card__link">
                    Explore Service
                </Link>
            </div>
        </article>
    )
}
