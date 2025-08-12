import React from 'react'
import './Stores.css'

function Stores() {
  const stores = [
    {
      id: 1,
      name: "Franschhoek Flagship Store",
      address: "Shop 1, Centre du Village, 48 Huguenot Street",
      city: "Franschhoek, Western Cape",
      phone: "+27 21 876 5432",
      whatsapp: "+27 72 123 4567",
      email: "franschhoek@zaetc.co.za",
      hours: {
        "Monday - Sunday": "10:00 AM - 5:00 PM"
      },
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3311.123456789!2d19.123456!3d-33.123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sFranschhoek!5e0!3m2!1sen!2sza!4v1234567890",
      features: [
        "Behind French Connection restaurant",
        "Curated selection from all 30+ designers",
        "Personal styling consultations",
        "Gift wrapping services",
        "Cultural heritage displays"
      ],
      description: "Our flagship store in the heart of the Winelands showcases the full breadth of our artisan collection. Located in the historic Centre du Village, this space celebrates South African creativity in a setting that honors our cultural heritage."
    },
    {
      id: 2,
      name: "Melville Creative Hub",
      address: "12a 7th Street",
      city: "Melville, Johannesburg",
      phone: "+27 11 482 9876",
      whatsapp: "+27 83 987 6543",
      email: "melville@zaetc.co.za",
      hours: {
        "Tuesday - Saturday": "10:00 AM - 5:00 PM",
        "Sunday": "10:00 AM - 4:00 PM",
        "Monday": "Closed"
      },
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3311.987654321!2d28.123456!3d-26.123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sMelville!5e0!3m2!1sen!2sza!4v1234567890",
      features: [
        "Trendy Melville arts district location",
        "Featured designer rotations monthly",
        "Jewelry making workshops",
        "Coffee bar inside store",
        "Local artist collaborations"
      ],
      description: "Our Johannesburg location pulses with the creative energy of Melville's vibrant arts scene. This contemporary space regularly features rotating exhibitions and offers customers the chance to meet artisans through our monthly showcase events."
    }
  ]

  const popupLocations = [
    {
      name: "Parkhurst Pop-up",
      location: "Various locations in Parkhurst",
      schedule: "First Saturday of each month",
      type: "Monthly Market"
    },
    {
      name: "Bryanston Shopping Centre",
      location: "Bryanston Shopping Centre, Main Walkway",
      schedule: "Holiday seasons",
      type: "Seasonal Pop-up"
    },
    {
      name: "Rosebank Art & Craft Market",
      location: "Rosebank Mall Rooftop",
      schedule: "Sundays (weather permitting)",
      type: "Weekly Market"
    },
    {
      name: "V&A Waterfront",
      location: "V&A Waterfront, Cape Town",
      schedule: "Festival periods",
      type: "Special Events"
    }
  ]

  return (
    <div className="stores">
      {/* Hero Section */}
      <section className="stores-hero">
        <div className="container">
          <h1>Visit Our Stores</h1>
          <p>Experience our collections in person and meet the artisans behind the pieces</p>
        </div>
      </section>

      {/* Main Stores */}
      <section className="main-stores">
        <div className="container">
          <h2 className="section-title text-center">Our Permanent Locations</h2>
          <div className="stores-grid">
            {stores.map(store => (
              <div key={store.id} className="store-card">
                <div className="store-image">
                  <img src={store.image} alt={store.name} />
                </div>
                
                <div className="store-content">
                  <h3>{store.name}</h3>
                  <p className="store-description">{store.description}</p>
                  
                  <div className="store-details">
                    <div className="detail-section">
                      <h4>📍 Address</h4>
                      <p>{store.address}</p>
                      <p>{store.city}</p>
                    </div>

                    <div className="detail-section">
                      <h4>🕒 Opening Hours</h4>
                      {Object.entries(store.hours).map(([days, hours], index) => (
                        <p key={index}><strong>{days}:</strong> {hours}</p>
                      ))}
                    </div>

                    <div className="detail-section">
                      <h4>📞 Contact</h4>
                      <p><strong>Phone:</strong> <a href={`tel:${store.phone}`}>{store.phone}</a></p>
                      <p><strong>Email:</strong> <a href={`mailto:${store.email}`}>{store.email}</a></p>
                    </div>

                    <div className="detail-section">
                      <h4>✨ Store Features</h4>
                      <ul>
                        {store.features.map((feature, index) => (
                          <li key={index}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="store-actions">
                    <a 
                      href={`https://wa.me/${store.whatsapp.replace(/[^0-9]/g, '')}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      💬 WhatsApp Us
                    </a>
                    <a 
                      href={`https://maps.google.com/?q=${encodeURIComponent(store.address + ', ' + store.city)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-gold"
                    >
                      🗺️ Get Directions
                    </a>
                  </div>
                </div>

                <div className="store-map">
                  <iframe
                    src={store.mapEmbed}
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`${store.name} location`}
                  ></iframe>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pop-up Locations */}
      <section className="popup-locations bg-cream">
        <div className="container">
          <h2 className="section-title text-center">Pop-up Locations & Events</h2>
          <p className="section-subtitle text-center">
            Find us at these exciting temporary locations throughout the year
          </p>
          
          <div className="popup-grid">
            {popupLocations.map((popup, index) => (
              <div key={index} className="popup-card">
                <div className="popup-type">{popup.type}</div>
                <h3>{popup.name}</h3>
                <p className="popup-location">📍 {popup.location}</p>
                <p className="popup-schedule">📅 {popup.schedule}</p>
                <button className="btn btn-outline">Get Updates</button>
              </div>
            ))}
          </div>

          <div className="popup-info">
            <div className="info-card">
              <h3>Stay Updated on Pop-ups</h3>
              <p>
                Follow us on social media or join our newsletter to get the latest 
                information about pop-up locations, special events, and temporary showcases.
              </p>
              <div className="popup-actions">
                <a href="https://instagram.com/zaetcjewellery" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Follow on Instagram
                </a>
                <button className="btn btn-outline">Join Newsletter</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Store Services */}
      <section className="store-services">
        <div className="container">
          <h2 className="section-title text-center">In-Store Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">👥</div>
              <h3>Personal Styling</h3>
              <p>Book a one-on-one consultation with our styling experts to find pieces that perfectly match your style and story.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🎨</div>
              <h3>Custom Commissions</h3>
              <p>Work directly with our artisans to create bespoke pieces tailored to your specifications and cultural preferences.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🎁</div>
              <h3>Gift Services</h3>
              <p>Beautiful gift wrapping, personal notes, and curated gift sets perfect for celebrating special occasions.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🛠️</div>
              <h3>Jewelry Care</h3>
              <p>Professional cleaning, minor repairs, and guidance on caring for your handcrafted pieces to ensure they last generations.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">📚</div>
              <h3>Cultural Stories</h3>
              <p>Learn about the cultural significance and traditional techniques behind each piece from our knowledgeable staff.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🎪</div>
              <h3>Private Events</h3>
              <p>Host private shopping experiences, jewelry parties, and cultural education sessions for groups and special occasions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="store-contact bg-brown">
        <div className="container">
          <div className="contact-content text-center">
            <h2>Plan Your Visit</h2>
            <p>
              Ready to experience our collections in person? Contact us to schedule your visit, 
              book a personal styling session, or learn about upcoming events.
            </p>
            <div className="contact-buttons">
              <a href="/contact" className="btn btn-gold">Contact Us</a>
              <a href="tel:+27218765432" className="btn btn-outline">Call Franschhoek</a>
              <a href="tel:+27114829876" className="btn btn-outline">Call Melville</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Stores
