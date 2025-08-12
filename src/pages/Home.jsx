import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  const featuredProducts = [
    {
      id: 1,
      name: "Jacaranda Wood Bracelet",
      price: "R450",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop&crop=center",
      designer: "From Eswatini Artisans"
    },
    {
      id: 2,
      name: "Beaded Statement Necklace",
      price: "R680",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop&crop=center",
      designer: "Cape Town Designer"
    },
    {
      id: 3,
      name: "African Gold Earrings",
      price: "R320",
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop&crop=center",
      designer: "Johannesburg Studio"
    },
    {
      id: 4,
      name: "Traditional Brass Ring",
      price: "R280",
      image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400&h=400&fit=crop&crop=center",
      designer: "Durban Craftsman"
    }
  ]

  const designerHighlights = [
    {
      name: "Amara Designs",
      specialty: "Wood & Metal Fusion",
      image: "https://images.unsplash.com/photo-1494790108755-2616c768e3ab?w=200&h=200&fit=crop&crop=face",
      bio: "Specializing in sustainable materials from the Eastern Cape"
    },
    {
      name: "Ubuntu Crafts",
      specialty: "Traditional Beadwork",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
      bio: "Preserving Zulu beading traditions in contemporary designs"
    },
    {
      name: "Kalahari Gold",
      specialty: "Semi-Precious Stones",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
      bio: "Mining heritage meets modern jewelry design"
    }
  ]

  const instagramPosts = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&h=300&fit=crop",
      caption: "New collection just arrived! ✨"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=300&h=300&fit=crop",
      caption: "Behind the scenes with our artisans"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=300&h=300&fit=crop",
      caption: "Handcrafted with love in SA 🇿🇦"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=300&h=300&fit=crop",
      caption: "Traditional meets contemporary"
    }
  ]

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Celebrating South African Diversity</h1>
            <h2>Through Contemporary Jewellery & Accessories</h2>
            <p>Discover unique, handcrafted pieces from over 30 local and African designers</p>
            <div className="hero-buttons">
              <Link to="/shop" className="btn btn-primary">Shop Now</Link>
              <Link to="/designers" className="btn btn-outline">Meet Our Designers</Link>
            </div>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=700&fit=crop&crop=center" alt="Beautiful South African jewelry" />
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <div className="container">
          <h2 className="section-title text-center">Featured Pieces</h2>
          <p className="section-subtitle text-center">Handpicked selections from our artisan collection</p>
          <div className="products-grid">
            {featuredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image-wrapper">
                  <img src={product.image} alt={product.name} className="product-image" />
                  <div className="product-overlay">
                    <button className="btn btn-gold">Quick View</button>
                  </div>
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="product-designer">{product.designer}</p>
                  <p className="product-price text-gold">{product.price}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/shop" className="btn btn-outline">View All Products</Link>
          </div>
        </div>
      </section>

      {/* About Brand Snapshot */}
      <section className="brand-story bg-cream">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>ZA Etc is more than just a jewelry store – we're a celebration of South African creativity and craftsmanship. Our mission is to showcase the incredible talent of over 30 local and African designers, each bringing their unique heritage and artistic vision to life.</p>
              <p>From the wood-carvers of Eswatini to the beadwork masters of KwaZulu-Natal, every piece tells a story of tradition, innovation, and the spirit of Ubuntu.</p>
              <Link to="/about" className="btn btn-primary">Read Our Full Story</Link>
            </div>
            <div className="story-image">
              <img src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=500&h=600&fit=crop&crop=center" alt="Artisan at work" />
            </div>
          </div>
        </div>
      </section>

      {/* Designer Highlights */}
      <section className="designer-highlights">
        <div className="container">
          <h2 className="section-title text-center">Meet Our Artisans</h2>
          <p className="section-subtitle text-center">Talented designers preserving heritage while creating contemporary beauty</p>
          <div className="designers-grid">
            {designerHighlights.map((designer, index) => (
              <div key={index} className="designer-card">
                <img src={designer.image} alt={designer.name} className="designer-image" />
                <div className="designer-info">
                  <h3>{designer.name}</h3>
                  <p className="designer-specialty text-gold">{designer.specialty}</p>
                  <p className="designer-bio">{designer.bio}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/designers" className="btn btn-outline">Meet All Designers</Link>
          </div>
        </div>
      </section>

      {/* Instagram Feed */}
      <section className="instagram-feed bg-cream">
        <div className="container">
          <h2 className="section-title text-center">Follow Our Journey</h2>
          <p className="section-subtitle text-center">@zaetcjewellery</p>
          <div className="instagram-grid">
            {instagramPosts.map(post => (
              <div key={post.id} className="instagram-post">
                <img src={post.image} alt="Instagram post" />
                <div className="post-overlay">
                  <p>{post.caption}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <a href="https://instagram.com/zaetcjewellery" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Follow Us on Instagram
            </a>
          </div>
        </div>
      </section>

      {/* Call to Visit Stores */}
      <section className="store-visit">
        <div className="container">
          <h2 className="section-title text-center">Visit Our Stores</h2>
          <p className="section-subtitle text-center">Experience our collections in person</p>
          <div className="stores-grid">
            <div className="store-card">
              <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop" alt="Franschhoek Store" />
              <div className="store-info">
                <h3>Franschhoek</h3>
                <p>Centre du Village, 48 Huguenot Street</p>
                <p className="store-hours">Daily: 10am - 5pm</p>
                <a href="https://wa.me/27123456789" className="btn btn-gold">Get Directions</a>
              </div>
            </div>
            <div className="store-card">
              <img src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop" alt="Melville Store" />
              <div className="store-info">
                <h3>Melville</h3>
                <p>12a 7th Street, Johannesburg</p>
                <p className="store-hours">Tue-Sat: 10am-5pm, Sun: 10am-4pm</p>
                <a href="https://wa.me/27123456789" className="btn btn-gold">Get Directions</a>
              </div>
            </div>
          </div>
          <div className="text-center">
            <Link to="/stores" className="btn btn-outline">All Store Information</Link>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="newsletter bg-brown">
        <div className="container">
          <div className="newsletter-content text-center">
            <h2>Stay Connected</h2>
            <p>Get early access to new designs, pop-up events, and exclusive artisan stories</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Enter your email address" />
              <button type="submit" className="btn btn-gold">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
