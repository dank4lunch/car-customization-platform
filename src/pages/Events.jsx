import React, { useState } from 'react'
import './Events.css'

function Events() {
  const [filter, setFilter] = useState('all')

  const events = [
    {
      id: 1,
      title: "African Heritage Jewelry Exhibition",
      type: "exhibition",
      date: "2024-09-15",
      endDate: "2024-09-30",
      time: "10:00 AM - 6:00 PM",
      location: "Franschhoek Flagship Store",
      address: "48 Huguenot Street, Franschhoek",
      image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600&h=400&fit=crop",
      description: "A celebration of traditional African jewelry-making techniques showcasing pieces from our master artisans. Experience live demonstrations and meet the creators behind these stunning works.",
      highlights: [
        "Live jewelry-making demonstrations",
        "Meet 8 featured artisans",
        "Traditional craft workshops",
        "Cultural storytelling sessions"
      ],
      price: "Free admission",
      rsvp: true
    },
    {
      id: 2,
      title: "Parkhurst Monthly Market",
      type: "market",
      date: "2024-09-07",
      time: "9:00 AM - 3:00 PM",
      location: "Parkhurst Primary School",
      address: "4th Avenue, Parkhurst, Johannesburg",
      image: "https://images.unsplash.com/photo-1586996292898-71f4036c4e07?w=600&h=400&fit=crop",
      description: "Join us at the vibrant Parkhurst market for a curated selection of handcrafted jewelry. Perfect for discovering unique pieces in a relaxed, community atmosphere.",
      highlights: [
        "Curated designer selection",
        "Special market pricing",
        "Meet local artisans",
        "Family-friendly environment"
      ],
      price: "Free entry",
      rsvp: false,
      recurring: "First Saturday monthly"
    },
    {
      id: 3,
      title: "Beadwork Workshop with Nomsa Mbeki",
      type: "workshop",
      date: "2024-09-20",
      time: "2:00 PM - 5:00 PM",
      location: "Melville Creative Hub",
      address: "12a 7th Street, Melville, Johannesburg",
      image: "https://images.unsplash.com/photo-1596078091409-0f4d8c2c3dab?w=600&h=400&fit=crop",
      description: "Learn traditional Zulu beadwork techniques from master artisan Nomsa Mbeki. Create your own piece while learning about the cultural significance of colors and patterns.",
      highlights: [
        "Hands-on beadwork instruction",
        "Cultural heritage education",
        "Take home your creation",
        "Light refreshments included"
      ],
      price: "R350 per person",
      rsvp: true,
      capacity: "Limited to 12 participants"
    },
    {
      id: 4,
      title: "V&A Waterfront Pop-up",
      type: "popup",
      date: "2024-10-01",
      endDate: "2024-10-07",
      time: "10:00 AM - 7:00 PM",
      location: "V&A Waterfront",
      address: "V&A Waterfront, Cape Town",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
      description: "Experience ZA Etc at the iconic V&A Waterfront during Cape Town's spring festival week. Featuring exclusive pieces and limited-edition collaborations.",
      highlights: [
        "Exclusive V&A collection",
        "Designer meet-and-greets",
        "Limited edition pieces",
        "Festival special pricing"
      ],
      price: "Free browsing",
      rsvp: false
    },
    {
      id: 5,
      title: "Wood Carving Masterclass",
      type: "workshop",
      date: "2024-10-12",
      time: "9:00 AM - 4:00 PM",
      location: "Thabo's Workshop, Eswatini",
      address: "Arranged transport from Johannesburg",
      image: "https://images.unsplash.com/photo-1616401264232-e600ba842ae8?w=600&h=400&fit=crop",
      description: "A full-day immersive experience with master woodcarver Thabo Sithole. Learn sustainable carving techniques and create your own Jacaranda wood jewelry piece.",
      highlights: [
        "Full workshop experience",
        "Transport from Johannesburg",
        "Traditional lunch included",
        "Certificate of completion"
      ],
      price: "R1,200 per person",
      rsvp: true,
      capacity: "Limited to 8 participants"
    },
    {
      id: 6,
      title: "Holiday Jewelry Fair",
      type: "fair",
      date: "2024-12-10",
      endDate: "2024-12-23",
      time: "9:00 AM - 8:00 PM",
      location: "Both Store Locations",
      address: "Franschhoek & Melville",
      image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=600&h=400&fit=crop",
      description: "Our annual holiday celebration featuring special collections, gift sets, and exclusive pieces perfect for the festive season. Extended hours and special promotions.",
      highlights: [
        "Holiday gift collections",
        "Extended store hours",
        "Gift wrapping services",
        "Special holiday pricing"
      ],
      price: "Free entry",
      rsvp: false
    }
  ]

  const eventTypes = [
    { value: 'all', label: 'All Events' },
    { value: 'exhibition', label: 'Exhibitions' },
    { value: 'workshop', label: 'Workshops' },
    { value: 'market', label: 'Markets' },
    { value: 'popup', label: 'Pop-ups' },
    { value: 'fair', label: 'Fairs' }
  ]

  const filteredEvents = filter === 'all' 
    ? events 
    : events.filter(event => event.type === filter)

  const formatDate = (dateString, endDate = null) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' }
    const date = new Date(dateString)
    if (endDate) {
      const end = new Date(endDate)
      return `${date.toLocaleDateString('en-US', options)} - ${end.toLocaleDateString('en-US', options)}`
    }
    return date.toLocaleDateString('en-US', options)
  }

  const getEventTypeStyle = (type) => {
    const styles = {
      exhibition: 'event-type-exhibition',
      workshop: 'event-type-workshop',
      market: 'event-type-market',
      popup: 'event-type-popup',
      fair: 'event-type-fair'
    }
    return styles[type] || 'event-type-default'
  }

  return (
    <div className="events">
      {/* Hero Section */}
      <section className="events-hero">
        <div className="container">
          <h1>Events & Workshops</h1>
          <p>Join us for exhibitions, workshops, markets, and cultural celebrations</p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="events-filter">
        <div className="container">
          <div className="filter-wrapper">
            <label htmlFor="event-filter">Filter by Type:</label>
            <select 
              id="event-filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="event-filter-select"
            >
              {eventTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
          <p className="results-count">
            Showing {filteredEvents.length} upcoming events
          </p>
        </div>
      </section>

      {/* Events Grid */}
      <section className="events-grid-section">
        <div className="container">
          <div className="events-grid">
            {filteredEvents.map(event => (
              <div key={event.id} className="event-card">
                <div className="event-image">
                  <img src={event.image} alt={event.title} />
                  <div className={`event-type-badge ${getEventTypeStyle(event.type)}`}>
                    {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                  </div>
                </div>
                
                <div className="event-content">
                  <h3>{event.title}</h3>
                  
                  <div className="event-meta">
                    <div className="event-date">
                      📅 {formatDate(event.date, event.endDate)}
                    </div>
                    <div className="event-time">
                      🕒 {event.time}
                    </div>
                    <div className="event-location">
                      📍 {event.location}
                    </div>
                    {event.recurring && (
                      <div className="event-recurring">
                        🔄 {event.recurring}
                      </div>
                    )}
                  </div>

                  <p className="event-description">{event.description}</p>

                  <div className="event-highlights">
                    <h4>Event Highlights:</h4>
                    <ul>
                      {event.highlights.map((highlight, index) => (
                        <li key={index}>{highlight}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="event-details">
                    <div className="event-price">
                      <strong>Price:</strong> {event.price}
                    </div>
                    {event.capacity && (
                      <div className="event-capacity">
                        <strong>Capacity:</strong> {event.capacity}
                      </div>
                    )}
                  </div>

                  <div className="event-actions">
                    {event.rsvp ? (
                      <button className="btn btn-primary">RSVP Required</button>
                    ) : (
                      <button className="btn btn-outline">Drop In Welcome</button>
                    )}
                    <button className="btn btn-gold">Get Directions</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="events-newsletter bg-cream">
        <div className="container">
          <div className="newsletter-content text-center">
            <h2>Never Miss an Event</h2>
            <p>
              Subscribe to our newsletter to get early notifications about workshops, 
              exhibitions, and special pop-up events.
            </p>
            <form className="newsletter-form">
              <input type="email" placeholder="Enter your email address" />
              <button type="submit" className="btn btn-primary">Subscribe</button>
            </form>
          </div>
        </div>
      </section>

      {/* Custom Events */}
      <section className="custom-events bg-brown">
        <div className="container">
          <div className="custom-content text-center">
            <h2>Private Events & Group Workshops</h2>
            <p>
              Interested in hosting a private jewelry workshop, cultural education session, 
              or exclusive shopping experience for your group?
            </p>
            <div className="custom-features">
              <div className="custom-feature">
                <h4>Corporate Events</h4>
                <p>Team building workshops and cultural appreciation sessions</p>
              </div>
              <div className="custom-feature">
                <h4>Birthday Parties</h4>
                <p>Jewelry-making parties for children and adults</p>
              </div>
              <div className="custom-feature">
                <h4>Educational Groups</h4>
                <p>School visits and cultural education programs</p>
              </div>
            </div>
            <button className="btn btn-gold">Contact Us for Custom Events</button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Events
