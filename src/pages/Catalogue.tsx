import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Package, Filter, ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import CatalogueCard, { type CatalogueProduct } from '../components/CatalogueCard'
import { services } from '../data/services'

const CATALOGUE_PRODUCTS: Array<Omit<CatalogueProduct, 'categoryLabel'>> = [
  {
    id: 1,
    name: 'Premium Writing Set',
    category: 'office-essentials',
    subtitle: 'Executive pen trio in a presentation tray with a stitched hardcover notebook.',
    price: 'Contact for pricing',
    tag: 'Bulk Ready',
    image: '/images/catalogue/premium-writing-set.jpg'
  },
  {
    id: 2,
    name: 'Business Card Pack',
    category: 'print-solutions',
    subtitle: 'Thick textured cotton cards with custom corporate branding and matte box.',
    price: 'Contact for pricing',
    tag: 'Custom Print',
    image: '/images/catalogue/business-card-pack.jpg'
  },
  {
    id: 3,
    name: 'USB Hub & Accessories',
    category: 'it-supplies',
    subtitle: 'Aluminum multi-port USB-C hub, braided cables, portable SSD & travel pouch.',
    price: 'Contact for pricing',
    tag: 'IT Standard',
    image: '/images/catalogue/usb-hub-accessories.jpg'
  },
  {
    id: 4,
    name: 'Cleaning Kit Bundle',
    category: 'housekeeping-hygiene',
    subtitle: 'Commercial spray bottles, microfiber cloths, wipes dispenser & scrub brush.',
    price: 'Contact for pricing',
    tag: 'Facility Pack',
    image: '/images/catalogue/cleaning-kit-bundle.jpg'
  },
  {
    id: 5,
    name: 'First Aid Kit',
    category: 'healthcare-hygiene',
    subtitle: 'Hard-shell workplace medical kit stocked with bandages, gauze & antiseptics.',
    price: 'Contact for pricing',
    tag: 'Compliance',
    image: '/images/catalogue/first-aid-kit.jpg'
  },
  {
    id: 6,
    name: 'Pantry Supplies Pack',
    category: 'pantry-hospitality',
    subtitle: 'Ceramic mugs, stainless thermal carafe, eco cups, stirrers & beverage canisters.',
    price: 'Contact for pricing',
    tag: 'Office Pantry',
    image: '/images/catalogue/pantry-supplies-pack.jpg'
  },
  {
    id: 7,
    name: 'Packaging Box Set',
    category: 'packaging-materials',
    subtitle: 'Multi-size corrugated cartons, bubble wrap, padded mailers & tape dispenser.',
    price: 'Contact for pricing',
    tag: 'Dispatch Ready',
    image: '/images/catalogue/packaging-box-set.jpg'
  },
  {
    id: 8,
    name: 'Safety Equipment Kit',
    category: 'maintenance-safety',
    subtitle: 'Industrial hard hat, protective goggles, high-grip gloves & acoustic earmuffs.',
    price: 'Contact for pricing',
    tag: 'PPE Certified',
    image: '/images/catalogue/safety-equipment-kit.jpg'
  }
]

export default function Catalogue() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const products: CatalogueProduct[] = CATALOGUE_PRODUCTS.map((item) => {
    const service = services.find((s) => s.slug === item.category)
    return {
      ...item,
      categoryLabel: service?.title ?? item.category
    }
  })

  const filteredProducts = products.filter((product) => {
    const q = searchTerm.trim().toLowerCase()
    const matchesSearch =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.subtitle.toLowerCase().includes(q) ||
      product.categoryLabel.toLowerCase().includes(q)
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const activeCategoryCount = products.reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1
    return acc
  }, {})

  const availableCategories = services.filter((s) => activeCategoryCount[s.slug])

  return (
    <>
      <PageHeader
        title="Product Catalogue"
        subtitle="Browse Products"
        description="Explore our range of business supplies and products. Contact us for detailed pricing and availability."
      />

      <section className="section">
        <div className="container">
          {/* Search and Filter */}
          <div className="card" style={{ marginBottom: '2rem', padding: '1.5rem' }}>
            <div className="grid grid-2" style={{ alignItems: 'end' }}>
              <div>
                <label htmlFor="catalogue-search">Search Products</label>
                <div style={{ position: 'relative' }}>
                  <Search
                    size={20}
                    style={{
                      position: 'absolute',
                      left: '1rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--color-text-muted)'
                    }}
                  />
                  <input
                    id="catalogue-search"
                    type="text"
                    placeholder="Search products, categories, or supplies..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ paddingLeft: '3rem' }}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="catalogue-category">Category</label>
                <div style={{ position: 'relative' }}>
                  <Filter
                    size={20}
                    style={{
                      position: 'absolute',
                      left: '1rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--color-text-muted)'
                    }}
                  />
                  <select
                    id="catalogue-category"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    style={{ paddingLeft: '3rem' }}
                  >
                    <option value="all">All Categories</option>
                    {services.map((service) => (
                      <option key={service.id} value={service.slug}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Quick Category Pills */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '0.5rem',
                marginTop: '1.25rem',
                paddingTop: '1.25rem',
                borderTop: '1px solid var(--color-border-light)'
              }}
            >
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`catalogue-filter-pill ${selectedCategory === 'all' ? 'is-active' : ''}`}
              >
                All ({products.length})
              </button>
              {availableCategories.map((service) => (
                <button
                  type="button"
                  key={service.id}
                  onClick={() => setSelectedCategory(service.slug)}
                  className={`catalogue-filter-pill ${selectedCategory === service.slug ? 'is-active' : ''}`}
                >
                  {service.title}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-4">
              {filteredProducts.map((product, index) => (
                <CatalogueCard
                  key={`${selectedCategory}-${product.id}`}
                  product={product}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="card animate-fade-in" style={{ textAlign: 'center', padding: '3rem' }}>
              <Package size={64} style={{ color: 'var(--color-text-muted)', margin: '0 auto 1rem' }} />
              <h3 style={{ marginBottom: '0.5rem' }}>No Products Found</h3>
              <p style={{ marginBottom: '1.5rem' }}>Try adjusting your search or filter criteria.</p>
              <button
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('all')
                }}
                className="btn btn-secondary"
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* Request Catalogue */}
          <div style={{ marginTop: '3rem' }}>
            <div className="card" style={{ backgroundColor: 'var(--color-bg-main)', border: 'none' }}>
              <div className="grid grid-2" style={{ alignItems: 'center' }}>
                <div>
                  <h3 style={{ marginBottom: '0.75rem' }}>Request Full Catalogue</h3>
                  <p style={{ fontSize: '0.875rem', marginBottom: '1rem' }}>
                    Get access to our complete product catalogue with detailed specifications and pricing information.
                  </p>
                  <Link to="/get-a-quote" className="btn btn-primary">
                    Request Catalogue <ArrowRight size={16} />
                  </Link>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '2rem'
                  }}
                >
                  <Package size={80} style={{ color: 'var(--color-secondary)' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: 'var(--color-bg-main)' }}>
        <div className="container">
          <div className="container-narrow" style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
              Note: This is a demonstration catalogue with sample products. For detailed product information, availability, and pricing, please contact us directly or submit a quotation request.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
