import React, { useState } from 'react'
import './Shop.css'

function Shop() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedPriceRange, setSelectedPriceRange] = useState('all')
  const [selectedDesigner, setSelectedDesigner] = useState('all')

  const products = [
    {
      id: 1,
      name: "Jacaranda Wood Bracelet",
      price: 450,
      category: "bracelets",
      designer: "Eswatini Artisans",
      material: "Wood",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop&crop=center",
      description: "Handcrafted from sustainable Jacaranda wood"
    },
    {
      id: 2,
      name: "Beaded Statement Necklace",
      price: 680,
      category: "necklaces",
      designer: "Ubuntu Crafts",
      material: "Beads",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop&crop=center",
      description: "Traditional Zulu beadwork in contemporary design"
    },
    {
      id: 3,
      name: "African Gold Earrings",
      price: 320,
      category: "earrings",
      designer: "Kalahari Gold",
      material: "Gold",
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop&crop=center",
      description: "Elegant gold earrings inspired by desert landscapes"
    },
    {
      id: 4,
      name: "Traditional Brass Ring",
      price: 280,
      category: "rings",
      designer: "Amara Designs",
      material: "Brass",
      image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400&h=400&fit=crop&crop=center",
      description: "Handforged brass ring with geometric patterns"
    },
    {
      id: 5,
      name: "Coral Stone Bracelet",
      price: 520,
      category: "bracelets",
      designer: "Ocean Treasures",
      material: "Stone",
      image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=400&h=400&fit=crop&crop=center",
      description: "Natural coral stones from the South African coast"
    },
    {
      id: 6,
      name: "Copper Wire Necklace",
      price: 390,
      category: "necklaces",
      designer: "Wire Artists Co",
      material: "Copper",
      image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=400&fit=crop&crop=center",
      description: "Intricate copper wire work with African motifs"
    },
    {
      id: 7,
      name: "Silver Hoop Earrings",
      price: 450,
      category: "earrings",
      designer: "Modern African",
      material: "Silver",
      image: "https://images.unsplash.com/photo-1506762171823-8f9c4fb4ca32?w=400&h=400&fit=crop&crop=center",
      description: "Contemporary silver hoops with traditional engravings"
    },
    {
      id: 8,
      name: "Bone Carved Ring",
      price: 180,
      category: "rings",
      designer: "Heritage Crafts",
      material: "Bone",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop&crop=center",
      description: "Ethically sourced bone with ancestral carvings"
    }
  ]

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'necklaces', label: 'Necklaces' },
    { value: 'bracelets', label: 'Bracelets' },
    { value: 'earrings', label: 'Earrings' },
    { value: 'rings', label: 'Rings' }
  ]

  const priceRanges = [
    { value: 'all', label: 'All Prices' },
    { value: '0-300', label: 'Under R300' },
    { value: '300-500', label: 'R300 - R500' },
    { value: '500-800', label: 'R500 - R800' },
    { value: '800+', label: 'Over R800' }
  ]

  const designers = [
    { value: 'all', label: 'All Designers' },
    { value: 'Eswatini Artisans', label: 'Eswatini Artisans' },
    { value: 'Ubuntu Crafts', label: 'Ubuntu Crafts' },
    { value: 'Kalahari Gold', label: 'Kalahari Gold' },
    { value: 'Amara Designs', label: 'Amara Designs' },
    { value: 'Ocean Treasures', label: 'Ocean Treasures' },
    { value: 'Wire Artists Co', label: 'Wire Artists Co' },
    { value: 'Modern African', label: 'Modern African' },
    { value: 'Heritage Crafts', label: 'Heritage Crafts' }
  ]

  const filteredProducts = products.filter(product => {
    const categoryMatch = selectedCategory === 'all' || product.category === selectedCategory
    
    let priceMatch = true
    if (selectedPriceRange !== 'all') {
      const [min, max] = selectedPriceRange.split('-').map(p => p === '+' ? Infinity : parseInt(p))
      priceMatch = product.price >= min && (max ? product.price <= max : true)
    }
    
    const designerMatch = selectedDesigner === 'all' || product.designer === selectedDesigner
    
    return categoryMatch && priceMatch && designerMatch
  })

  return (
    <div className="shop">
      <div className="shop-hero">
        <div className="container">
          <h1>Shop Our Collection</h1>
          <p>Discover unique, handcrafted pieces from over 30 South African and African designers</p>
        </div>
      </div>

      <div className="container">
        <div className="shop-content">
          <aside className="shop-filters">
            <h3>Filter Products</h3>
            
            <div className="filter-group">
              <label>Category</label>
              <select 
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="filter-select"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Price Range</label>
              <select 
                value={selectedPriceRange} 
                onChange={(e) => setSelectedPriceRange(e.target.value)}
                className="filter-select"
              >
                {priceRanges.map(range => (
                  <option key={range.value} value={range.value}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Designer</label>
              <select 
                value={selectedDesigner} 
                onChange={(e) => setSelectedDesigner(e.target.value)}
                className="filter-select"
              >
                {designers.map(designer => (
                  <option key={designer.value} value={designer.value}>
                    {designer.label}
                  </option>
                ))}
              </select>
            </div>

            <button 
              className="clear-filters btn btn-outline"
              onClick={() => {
                setSelectedCategory('all')
                setSelectedPriceRange('all')
                setSelectedDesigner('all')
              }}
            >
              Clear Filters
            </button>
          </aside>

          <main className="shop-products">
            <div className="products-header">
              <p className="results-count">
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>

            <div className="products-grid">
              {filteredProducts.map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-image-wrapper">
                    <img src={product.image} alt={product.name} className="product-image" />
                    <div className="product-overlay">
                      <button className="btn btn-gold">Quick View</button>
                      <button className="btn btn-primary">Add to Cart</button>
                    </div>
                  </div>
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p className="product-designer">{product.designer}</p>
                    <p className="product-material">{product.material}</p>
                    <p className="product-description">{product.description}</p>
                    <p className="product-price text-gold">R{product.price}</p>
                  </div>
                </div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="no-products">
                <h3>No products found</h3>
                <p>Try adjusting your filters to see more products.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

export default Shop
