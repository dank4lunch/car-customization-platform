import React, { useState } from 'react'
import './Designers.css'

function Designers() {
  const [selectedSpecialty, setSelectedSpecialty] = useState('all')

  const designers = [
    {
      id: 1,
      name: "Nomsa Mbeki",
      specialty: "Traditional Beadwork",
      location: "KwaZulu-Natal",
      experience: "25+ years",
      image: "https://images.unsplash.com/photo-1494790108755-2616c768e3ab?w=400&h=400&fit=crop&crop=face",
      bio: "Nomsa learned the ancient art of Zulu beadwork from her grandmother. She specializes in traditional patterns that tell stories of love, friendship, and cultural identity.",
      signature: "Intricate geometric patterns using authentic Zulu color codes",
      products: ["Beaded necklaces", "Traditional bracelets", "Cultural earrings"],
      awards: ["SA Craft Council Excellence Award 2023", "Heritage Preservation Recognition 2022"]
    },
    {
      id: 2,
      name: "Thabo Sithole",
      specialty: "Wood Carving",
      location: "Eswatini",
      experience: "18 years",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      bio: "Master woodcarver specializing in sustainable Jacaranda wood jewelry. Thabo's workshop employs 12 local artisans, preserving traditional carving techniques.",
      signature: "Smooth-finish wood pieces with natural grain highlighting",
      products: ["Wood bracelets", "Carved pendants", "Wooden rings"],
      awards: ["Sustainable Craft Award 2023", "Community Impact Recognition 2021"]
    },
    {
      id: 3,
      name: "Amara Okafor",
      specialty: "Metal & Stone Fusion",
      location: "Cape Town",
      experience: "15 years",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      bio: "Contemporary metalsmith combining traditional African techniques with modern design. Known for incorporating local semi-precious stones into striking pieces.",
      signature: "Bold geometric forms with contrasting textures",
      products: ["Statement rings", "Metal cuffs", "Stone pendants"],
      awards: ["Design Innovation Award 2024", "Young Artisan Excellence 2020"]
    },
    {
      id: 4,
      name: "Kofi Asante",
      specialty: "Wire Art",
      location: "Johannesburg",
      experience: "12 years",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      bio: "Self-taught wire artist who transforms recycled materials into stunning jewelry. His work represents the ingenuity and resourcefulness of African creativity.",
      signature: "Intricate wire weaving with African-inspired motifs",
      products: ["Wire sculptures", "Delicate earrings", "Artistic brooches"],
      awards: ["Upcycling Excellence Award 2023", "Community Choice Award 2022"]
    },
    {
      id: 5,
      name: "Fatima Al-Rashid",
      specialty: "Textile Jewelry",
      location: "Durban",
      experience: "20 years",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face",
      bio: "Innovative textile artist creating jewelry from traditional African fabrics. Her work bridges fashion and cultural heritage with wearable art pieces.",
      signature: "Fabric manipulation techniques with bold patterns",
      products: ["Fabric necklaces", "Textile bracelets", "Cultural accessories"],
      awards: ["Textile Innovation Prize 2024", "Cultural Heritage Award 2021"]
    },
    {
      id: 6,
      name: "Mandla Dlamini",
      specialty: "Bone Carving",
      location: "Limpopo",
      experience: "30+ years",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
      bio: "Master bone carver working exclusively with ethically sourced materials. His ancestral techniques create pieces that connect wearers to African spirituality.",
      signature: "Ancient symbols and spiritual motifs in bone",
      products: ["Carved pendants", "Spiritual amulets", "Ceremonial pieces"],
      awards: ["Master Craftsman Recognition 2023", "Spiritual Arts Award 2019"]
    },
    {
      id: 7,
      name: "Zara Okonkwo",
      specialty: "Glass Beads",
      location: "Free State",
      experience: "14 years",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face",
      bio: "Contemporary glass artist creating unique beads using traditional flame-working techniques. Her vibrant colors capture the essence of African sunsets.",
      signature: "Hand-blown glass beads with swirling color patterns",
      products: ["Glass bead necklaces", "Colorful bracelets", "Art jewelry"],
      awards: ["Glass Arts Excellence 2024", "Color Innovation Prize 2022"]
    },
    {
      id: 8,
      name: "Ibrahim Kone",
      specialty: "Leather Craft",
      location: "Western Cape",
      experience: "22 years",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face",
      bio: "Traditional leather craftsman specializing in jewelry and accessories. Uses vegetable-tanned hides and traditional dying techniques passed down through generations.",
      signature: "Hand-tooled leather with natural dyes",
      products: ["Leather bracelets", "Tooled pendants", "Cultural accessories"],
      awards: ["Traditional Craft Mastery 2023", "Eco-Friendly Design 2021"]
    }
  ]

  const specialties = [
    { value: 'all', label: 'All Specialties' },
    { value: 'Traditional Beadwork', label: 'Traditional Beadwork' },
    { value: 'Wood Carving', label: 'Wood Carving' },
    { value: 'Metal & Stone Fusion', label: 'Metal & Stone Fusion' },
    { value: 'Wire Art', label: 'Wire Art' },
    { value: 'Textile Jewelry', label: 'Textile Jewelry' },
    { value: 'Bone Carving', label: 'Bone Carving' },
    { value: 'Glass Beads', label: 'Glass Beads' },
    { value: 'Leather Craft', label: 'Leather Craft' }
  ]

  const filteredDesigners = selectedSpecialty === 'all' 
    ? designers 
    : designers.filter(designer => designer.specialty === selectedSpecialty)

  return (
    <div className="designers">
      {/* Hero Section */}
      <section className="designers-hero">
        <div className="container">
          <h1>Meet Our Talented Designers</h1>
          <p>Over 30 master artisans preserving heritage while creating contemporary beauty</p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="designers-filter">
        <div className="container">
          <div className="filter-wrapper">
            <label htmlFor="specialty-filter">Filter by Specialty:</label>
            <select 
              id="specialty-filter"
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="specialty-select"
            >
              {specialties.map(specialty => (
                <option key={specialty.value} value={specialty.value}>
                  {specialty.label}
                </option>
              ))}
            </select>
          </div>
          <p className="results-count">
            Showing {filteredDesigners.length} of {designers.length} designers
          </p>
        </div>
      </section>

      {/* Designers Grid */}
      <section className="designers-grid-section">
        <div className="container">
          <div className="designers-grid">
            {filteredDesigners.map(designer => (
              <div key={designer.id} className="designer-card">
                <div className="designer-image-wrapper">
                  <img src={designer.image} alt={designer.name} className="designer-image" />
                  <div className="designer-overlay">
                    <button className="btn btn-gold">View Portfolio</button>
                  </div>
                </div>
                
                <div className="designer-content">
                  <div className="designer-header">
                    <h2>{designer.name}</h2>
                    <div className="designer-meta">
                      <span className="specialty text-gold">{designer.specialty}</span>
                      <span className="location">{designer.location}</span>
                      <span className="experience">{designer.experience} experience</span>
                    </div>
                  </div>

                  <p className="designer-bio">{designer.bio}</p>

                  <div className="designer-signature">
                    <h4>Signature Style:</h4>
                    <p>{designer.signature}</p>
                  </div>

                  <div className="designer-products">
                    <h4>Specializes In:</h4>
                    <ul>
                      {designer.products.map((product, index) => (
                        <li key={index}>{product}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="designer-awards">
                    <h4>Awards & Recognition:</h4>
                    <ul>
                      {designer.awards.map((award, index) => (
                        <li key={index}>{award}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="designer-actions">
                    <button className="btn btn-primary">Shop {designer.name}'s Work</button>
                    <button className="btn btn-outline">Contact Designer</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Become a Designer CTA */}
      <section className="become-designer bg-cream">
        <div className="container">
          <div className="cta-content text-center">
            <h2>Are You an Artisan?</h2>
            <p>
              Join our community of talented designers and share your craft with the world. 
              We provide fair partnerships, marketing support, and access to global markets.
            </p>
            <div className="cta-buttons">
              <button className="btn btn-primary">Apply to Join</button>
              <button className="btn btn-outline">Learn More</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Designers
