import { useState } from 'react'
import { Hero } from '../../components'
import './Contact.css'

const heroImage = 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80'

const inquiryTypes = [
    'Service Quote Request',
    'Technical Consultation',
    'Partnership Inquiry',
    'Career Inquiry',
    'General Inquiry',
]

export default function Contact() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        company: '',
        email: '',
        phone: '',
        inquiryType: '',
        message: '',
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        // Handle form submission
        console.log('Form submitted:', formData)
        alert('Thank you for your inquiry. Our team will respond within 24 hours.')
    }

    return (
        <main className="contact-page">
            <Hero
                title="Get In Touch"
                subtitle="Whether you need emergency services, project consultation, or want to explore partnership opportunities, our team is ready to help."
                backgroundImage={heroImage}
                size="small"
            />

            <section className="section">
                <div className="container">
                    <div className="contact-grid">
                        {/* Contact Form */}
                        <div className="contact-form-wrapper">
                            <h2 className="contact-form__title">Send Us a Message</h2>
                            <p className="contact-form__subtitle">
                                Complete the form below and a member of our team will respond within 24 hours.
                            </p>
                            <form className="contact-form" onSubmit={handleSubmit}>
                                <div className="contact-form__row">
                                    <div className="contact-form__field">
                                        <label htmlFor="firstName">First Name *</label>
                                        <input
                                            type="text"
                                            id="firstName"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="contact-form__field">
                                        <label htmlFor="lastName">Last Name *</label>
                                        <input
                                            type="text"
                                            id="lastName"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="contact-form__field">
                                    <label htmlFor="company">Company / Organization *</label>
                                    <input
                                        type="text"
                                        id="company"
                                        name="company"
                                        value={formData.company}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="contact-form__row">
                                    <div className="contact-form__field">
                                        <label htmlFor="email">Email Address *</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="contact-form__field">
                                        <label htmlFor="phone">Phone Number *</label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="contact-form__field">
                                    <label htmlFor="inquiryType">Inquiry Type *</label>
                                    <select
                                        id="inquiryType"
                                        name="inquiryType"
                                        value={formData.inquiryType}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select an option</option>
                                        {inquiryTypes.map((type) => (
                                            <option key={type} value={type}>{type}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="contact-form__field">
                                    <label htmlFor="message">Message *</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={5}
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <button type="submit" className="btn btn--primary">
                                    Submit Inquiry
                                </button>
                            </form>
                        </div>

                        {/* Contact Info Sidebar */}
                        <div className="contact-info">
                            <div className="contact-info__card contact-info__card--emergency">
                                <h3 className="contact-info__title">Emergency Services</h3>
                                <p className="contact-info__label">24/7 Hotline</p>
                                <a href="tel:+234XXXXXXXXXX" className="contact-info__value contact-info__value--large">
                                    +234 XXX XXX XXXX
                                </a>
                            </div>

                            <div className="contact-info__card">
                                <h3 className="contact-info__title">General Inquiries</h3>
                                <p className="contact-info__label">Email</p>
                                <a href="mailto:info@davidsonoiltools.com" className="contact-info__value">
                                    info@davidsonoiltools.com
                                </a>
                                <p className="contact-info__label">Office Hours</p>
                                <span className="contact-info__value">Monday - Friday, 8:00 AM - 5:00 PM</span>
                            </div>

                            <div className="contact-info__card">
                                <h3 className="contact-info__title">Headquarters</h3>
                                <address className="contact-info__address">
                                    Lagos, Nigeria<br />
                                    (Full address to be provided)
                                </address>
                            </div>

                            <div className="contact-info__card">
                                <h3 className="contact-info__title">Department Contacts</h3>
                                <div className="contact-info__dept">
                                    <span className="contact-info__label">QHSE</span>
                                    <a href="mailto:qhse@davidsonoiltools.com" className="contact-info__value">qhse@davidsonoiltools.com</a>
                                </div>
                                <div className="contact-info__dept">
                                    <span className="contact-info__label">Careers</span>
                                    <a href="mailto:careers@davidsonoiltools.com" className="contact-info__value">careers@davidsonoiltools.com</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}
