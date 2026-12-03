import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Package } from 'lucide-react'

export interface CatalogueProduct {
  id: number
  name: string
  category: string
  categoryLabel: string
  subtitle: string
  price: string
  tag: string
  image: string
}

interface CatalogueCardProps {
  product: CatalogueProduct
  index: number
}

/** Displays a catalogue product card with studio imagery, aligned footer CTA, and smooth hover/entrance animations. */
export default function CatalogueCard({ product, index }: CatalogueCardProps) {
  const [imageError, setImageError] = useState(false)

  return (
    <article
      className="catalogue-card"
      style={{ animationDelay: `${Math.min(index, 7) * 55}ms` }}
    >
      <div className="catalogue-card__media">
        <span className="catalogue-card__badge" title={product.categoryLabel}>
          {product.categoryLabel}
        </span>

        {!imageError ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="catalogue-card__image"
            onError={() => setImageError(true)}
          />
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Package size={48} style={{ color: 'var(--color-text-muted)' }} />
          </div>
        )}
      </div>

      <div className="catalogue-card__body">
        <h4 className="catalogue-card__title">{product.name}</h4>
        <p className="catalogue-card__subtitle">{product.subtitle}</p>

        <div className="catalogue-card__footer">
          <div className="catalogue-card__pricing">
            <span style={{ display: 'inline-flex', alignItems: 'center' }}>
              <span className="catalogue-card__pricing-dot" aria-hidden="true" />
              {product.price}
            </span>
            <span
              style={{
                fontSize: '0.6875rem',
                fontWeight: 600,
                color: 'var(--color-secondary-dark)',
                backgroundColor: 'rgba(15, 157, 145, 0.1)',
                padding: '0.15rem 0.5rem',
                borderRadius: '9999px',
                whiteSpace: 'nowrap'
              }}
            >
              {product.tag}
            </span>
          </div>

          <Link to="/get-a-quote" className="catalogue-card__cta">
            Enquire
            <ArrowRight size={15} className="catalogue-card__cta-icon" />
          </Link>
        </div>
      </div>
    </article>
  )
}
