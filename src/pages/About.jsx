import React from 'react'
import './About.css'

function About() {
  const artisanStories = [
    {
      id: 1,
      name: "Nomsa Mbeki",
      craft: "Traditional Beadwork",
      location: "KwaZulu-Natal",
      image: "https://images.unsplash.com/photo-1494790108755-2616c768e3ab?w=300&h=300&fit=crop&crop=face",
      story: "Nomsa learned beadwork from her grandmother, carrying forward traditions that span generations. Each piece tells a story of Zulu heritage, with colors and patterns that hold deep cultural meaning."
    },
    {
      id: 2,
      name: "Thabo Sithole",
      craft: "Wood Carving",
      location: "Eswatini",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      story: "Working exclusively with sustainably sourced Jacaranda wood, Thabo creates pieces that connect wearers to the African landscape. His workshop employs 12 local artisans."
    },
    {
      id: 3,
      name: "Amara Okafor",
      craft: "Metal & Stone Fusion",
      location: "Cape Town",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
      story: "Amara combines traditional metalworking techniques with contemporary design. Her pieces feature semi-precious stones sourced from South African mines, creating jewelry that bridges ancient and modern."
    }
  ]

  const impactStats = [
    { number: "30+", label: "Local Designers Supported" },
    { number: "500+", label: "Artisans Employed" },
    { number: "15", label: "Communities Impacted" },
    { number: "1000+", label: "Unique Pieces Created" }
  ]

  return (
    <div className="about">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1>Our Story</h1>
          <p>Celebrating the rich tapestry of South African creativity, one handcrafted piece at a time</p>
        </div>
      </section>

      {/* Main Story */}
      <section className="brand-story">
        <div className="container">
          <div className="story-grid">
            <div className="story-text">
              <h2>More Than Just Jewelry</h2>
              <p>
                ZA Etc began with a simple belief: that every piece of jewelry should tell a story. 
                Founded in the heart of South Africa, we recognized the incredible wealth of talent 
                in our communities – artisans whose skills have been passed down through generations, 
                yet whose voices weren't being heard in the global marketplace.
              </p>
              <p>
                "ZA" represents our proud South African heritage, while "Etc" symbolizes the endless 
                possibilities and diverse expressions of our continent's creativity. We are not just 
                a store; we are a platform, a community, and a celebration of African artistry.
              </p>
              <p>
                Today, we work with over 30 designers across South Africa and neighboring countries, 
                providing them with fair trade partnerships, design support, and access to markets 
                they couldn't reach alone.
              </p>
            </div>
            <div className="story-image">
              <img src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600&h=700&fit=crop&crop=center" alt="Artisan crafting jewelry" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="mission-values bg-cream">
        <div className="container">
          <h2 className="section-title text-center">Our Mission & Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🌍</div>
              <h3>Cultural Preservation</h3>
              <p>We preserve and celebrate traditional African craftsmanship while encouraging contemporary innovation.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Fair Partnership</h3>
              <p>Our artisans receive fair compensation and ongoing support to grow their businesses and communities.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">♻️</div>
              <h3>Sustainability</h3>
              <p>We prioritize sustainable materials and ethical sourcing in all our partnerships and operations.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">✨</div>
              <h3>Authentic Quality</h3>
              <p>Every piece is handcrafted with love, ensuring uniqueness and the highest standards of quality.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Artisan Stories */}
      <section className="artisan-stories">
        <div className="container">
          <h2 className="section-title text-center">Meet Our Artisans</h2>
          <p className="section-subtitle text-center">
            Behind every piece is a master craftsperson with a unique story and heritage
          </p>
          <div className="artisans-grid">
            {artisanStories.map(artisan => (
              <div key={artisan.id} className="artisan-card">
                <img src={artisan.image} alt={artisan.name} className="artisan-image" />
                <div className="artisan-content">
                  <h3>{artisan.name}</h3>
                  <p className="artisan-craft text-gold">{artisan.craft}</p>
                  <p className="artisan-location">{artisan.location}</p>
                  <p className="artisan-story">{artisan.story}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Numbers */}
      <section className="impact-stats bg-brown">
        <div className="container">
          <h2 className="section-title text-center">Our Impact</h2>
          <p className="section-subtitle text-center">
            Together, we're building a sustainable future for African artisans
          </p>
          <div className="stats-grid">
            {impactStats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship Process */}
      <section className="craftsmanship-process">
        <div className="container">
          <h2 className="section-title text-center">The Art of Creation</h2>
          <p className="section-subtitle text-center">
            From concept to completion, witness the journey of handcrafted excellence
          </p>
          <div className="process-grid">
            <div className="process-step">
              <div className="step-number">01</div>
              <h3>Design & Inspiration</h3>
              <p>Artisans draw from cultural heritage, natural landscapes, and personal experiences to create unique designs.</p>
              <img src="https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop" alt="Design process" />
            </div>
            <div className="process-step">
              <div className="step-number">02</div>
              <h3>Material Selection</h3>
              <p>Careful sourcing of sustainable, high-quality materials including local stones, metals, and organic materials.</p>
              <img src="https://images.unsplash.com/photo-1566742403187-38ffd74e9b37?w=400&h=300&fit=crop" alt="Materials" />
            </div>
            <div className="process-step">
              <div className="step-number">03</div>
              <h3>Handcrafting</h3>
              <p>Master artisans use traditional techniques passed down through generations, ensuring each piece is truly unique.</p>
              <img src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop" alt="Handcrafting" />
            </div>
            <div className="process-step">
              <div className="step-number">04</div>
              <h3>Quality & Stories</h3>
              <p>Each finished piece is quality-checked and documented with its unique story and artisan signature.</p>
              <img src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=300&fit=crop" alt="Final quality check" />
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="about-cta bg-cream">
        <div className="container">
          <div className="cta-content text-center">
            <h2>Be Part of Our Story</h2>
            <p>
              When you choose ZA Etc, you're not just buying jewelry – you're supporting 
              communities, preserving traditions, and celebrating African creativity.
            </p>
            <div className="cta-buttons">
              <a href="/shop" className="btn btn-primary">Shop Our Collection</a>
              <a href="/designers" className="btn btn-outline">Meet Our Designers</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
