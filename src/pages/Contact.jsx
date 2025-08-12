import React, { useState } from 'react'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    inquiryType: 'general'
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  const contactMethods = [
    {
      icon: '📧',
      title: 'Email Us',
      description: 'Get in touch via email',
      details: 'hello@zaetc.co.za',
      action: 'mailto:hello@zaetc.co.za'
    },
    {
      icon: '💬',
      title: 'WhatsApp',
      description: 'Quick messaging support',
      details: '+27 72 123 4567',
      action: 'https://wa.me/27721234567'
    },
    {
      icon: '📱',
      title: 'Call Us',
      description: 'Speak to our team',
      details: '+27 21 876 5432',
      action: 'tel:+27218765432'
    },
    {
      icon: '📍',
      title: 'Visit Stores',
      description: 'See us in person',
      details: 'Franschhoek & Melville',
      action: '/stores'
    }
  ]

  const storeContacts = [
    {
      name: 'Franschhoek Flagship',
      address: 'Shop 1, Centre du Village\n48 Huguenot Street\nFranschhoek, Western Cape',
      phone: '+27 21 876 5432',
      whatsapp: '+27 72 123 4567',
      email: 'franschhoek@zaetc.co.za',
      hours: 'Daily: 10:00 AM - 5:00 PM',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop'
    },
    {
      name: 'Melville Creative Hub',
      address: '12a 7th Street\nMelville\nJohannesburg, Gauteng',
      phone: '+27 11 482 9876',
      whatsapp: '+27 83 987 6543',
      email: 'melville@zaetc.co.za',
      hours: 'Tue-Sat: 10:00 AM - 5:00 PM\nSun: 10:00 AM - 4:00 PM\nMon: Closed',
      image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop'
    }
  ]

  const inquiryTypes = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'custom', label: 'Custom Jewelry Commission' },
    { value: 'wholesale', label: 'Wholesale Opportunities' },
    { value: 'designer', label: 'Designer Partnership' },
    { value: 'events', label: 'Private Events & Workshops' },
    { value: 'press', label: 'Press & Media' },
    { value: 'support', label: 'Customer Support' }
  ]

  const faqs = [
    {
      question: 'How can I commission a custom piece?',
      answer: 'Contact us through our custom jewelry inquiry form or visit one of our stores. We\'ll connect you with the right artisan for your vision and provide a detailed quote and timeline.'
    },
    {
      question: 'Do you offer international shipping?',
      answer: 'Currently, we ship within South Africa and select African countries. International shipping to other continents is available for special orders. Contact us for specific shipping rates and timelines.'
    },
    {
      question: 'Can I visit the artisan workshops?',
      answer: 'Yes! We organize regular workshop visits and masterclasses. Check our Events page for scheduled visits, or contact us to arrange a private group tour.'
    },
    {
      question: 'What is your return policy?',
      answer: 'We offer a 30-day return policy for unworn items in original condition. Custom pieces and workshop creations are not eligible for return unless there are quality issues.'
    },
    {
      question: 'How do I care for my handcrafted jewelry?',
      answer: 'Each piece comes with specific care instructions. Generally, avoid water and chemicals, store properly, and bring pieces to our stores for professional cleaning and maintenance.'
    }
  ]

  return (
    <div className="contact">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <h1>Get In Touch</h1>
          <p>We're here to help with any questions about our artisans, collections, or services</p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="contact-methods">
        <div className="container">
          <h2 className="section-title text-center">How to Reach Us</h2>
          <div className="methods-grid">
            {contactMethods.map((method, index) => (
              <a 
                key={index} 
                href={method.action}
                className="method-card"
                target={method.action.startsWith('http') ? '_blank' : '_self'}
                rel={method.action.startsWith('http') ? 'noopener noreferrer' : ''}
              >
                <div className="method-icon">{method.icon}</div>
                <h3>{method.title}</h3>
                <p className="method-description">{method.description}</p>
                <p className="method-details">{method.details}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="contact-form-section bg-cream">
        <div className="container">
          <div className="form-wrapper">
            <div className="form-content">
              <h2>Send Us a Message</h2>
              <p>Fill out the form below and we'll get back to you within 24 hours</p>
              
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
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
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="inquiryType">Inquiry Type</label>
                    <select
                      id="inquiryType"
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleChange}
                    >
                      {inquiryTypes.map(type => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="subject">Subject *</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary">Send Message</button>
              </form>
            </div>
            
            <div className="form-image">
              <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&h=600&fit=crop" alt="Contact us" />
            </div>
          </div>
        </div>
      </section>

      {/* Store Contacts */}
      <section className="store-contacts">
        <div className="container">
          <h2 className="section-title text-center">Store Locations</h2>
          <div className="stores-contact-grid">
            {storeContacts.map((store, index) => (
              <div key={index} className="store-contact-card">
                <img src={store.image} alt={store.name} className="store-contact-image" />
                <div className="store-contact-content">
                  <h3>{store.name}</h3>
                  <div className="store-contact-details">
                    <div className="contact-detail">
                      <strong>📍 Address:</strong>
                      <p>{store.address.split('\n').map((line, i) => (
                        <span key={i}>{line}<br /></span>
                      ))}</p>
                    </div>
                    <div className="contact-detail">
                      <strong>🕒 Hours:</strong>
                      <p>{store.hours.split('\n').map((line, i) => (
                        <span key={i}>{line}<br /></span>
                      ))}</p>
                    </div>
                    <div className="contact-detail">
                      <strong>📞 Contact:</strong>
                      <p>
                        Phone: <a href={`tel:${store.phone}`}>{store.phone}</a><br />
                        Email: <a href={`mailto:${store.email}`}>{store.email}</a>
                      </p>
                    </div>
                  </div>
                  <div className="store-contact-actions">
                    <a 
                      href={`https://wa.me/${store.whatsapp.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      💬 WhatsApp
                    </a>
                    <a href={`tel:${store.phone}`} className="btn btn-outline">
                      📞 Call
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="contact-faq bg-cream">
        <div className="container">
          <h2 className="section-title text-center">Frequently Asked Questions</h2>
          <div className="faq-grid">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section className="contact-social bg-brown">
        <div className="container">
          <div className="social-content text-center">
            <h2>Follow Our Journey</h2>
            <p>Stay connected with us on social media for daily inspiration, behind-the-scenes content, and updates</p>
            <div className="social-links">
              <a href="https://instagram.com/zaetcjewellery" target="_blank" rel="noopener noreferrer" className="social-link">
                <div className="social-icon">📸</div>
                <div>
                  <h4>Instagram</h4>
                  <p>@zaetcjewellery</p>
                </div>
              </a>
              <a href="https://facebook.com/zaetcjewellery" target="_blank" rel="noopener noreferrer" className="social-link">
                <div className="social-icon">📘</div>
                <div>
                  <h4>Facebook</h4>
                  <p>ZA Etc Jewelry</p>
                </div>
              </a>
              <a href="mailto:hello@zaetc.co.za" className="social-link">
                <div className="social-icon">💌</div>
                <div>
                  <h4>Newsletter</h4>
                  <p>Subscribe for updates</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
