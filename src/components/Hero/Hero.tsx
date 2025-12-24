import { Link } from 'react-router-dom'
import './Hero.css'

interface HeroProps {
    title: string
    subtitle?: string
    primaryCta?: {
        text: string
        to: string
    }
    secondaryCta?: {
        text: string
        to: string
    }
    backgroundImage?: string
    size?: 'full' | 'medium' | 'small'
    overlay?: boolean
}

export default function Hero({
    title,
    subtitle,
    primaryCta,
    secondaryCta,
    backgroundImage,
    size = 'full',
    overlay = true,
}: HeroProps) {
    return (
        <section className={`hero hero--${size}`}>
            {backgroundImage && (
                <div className="hero__background">
                    <img src={backgroundImage} alt="" />
                    {overlay && <div className="hero__overlay" />}
                </div>
            )}

            <div className="hero__container container">
                <div className="hero__content">
                    <h1 className="hero__title">{title}</h1>
                    {subtitle && <p className="hero__subtitle">{subtitle}</p>}

                    {(primaryCta || secondaryCta) && (
                        <div className="hero__cta">
                            {primaryCta && (
                                <Link to={primaryCta.to} className="btn btn--primary">
                                    {primaryCta.text}
                                </Link>
                            )}
                            {secondaryCta && (
                                <Link to={secondaryCta.to} className="btn btn--outline-white">
                                    {secondaryCta.text}
                                </Link>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}
