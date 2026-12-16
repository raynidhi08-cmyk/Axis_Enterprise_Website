import { useState } from 'react'
import './App.css'

type Product = {
  name: string
  description: string
  detail: string
  kind: 'brush' | 'roller' | 'refill'
  variant?: 'premium' | 'black-line' | 'yellow-line'
  sizes?: string[]
  photo?: string
  secondaryPhoto?: {
    src: string
    caption: string
  }
}

const brushProducts: Product[] = [
  {
    name: 'Axis SRT Mix White Bristle Paint Brush',
    description:
      'An everyday brush made with white SRT mix bristles. Choose a narrower size for edges and trim, or a wider brush for larger sections.',
    detail: 'White SRT mix bristles',
    kind: 'brush',
    photo: '/products/05_srt-mix-white-bristle-brush.jpg',
    sizes: ['1″', '1.5″', '2″', '2.5″', '3″', '4″'],
  },
  {
    name: 'Axis TrueCare Premium Brush',
    description:
      'A premium paint brush made with black-and-white SRT mix bristles for smooth, even application.',
    detail: 'Black-and-white SRT mix bristles',
    kind: 'brush',
    variant: 'premium',
    photo: '/products/03_premium-black-white-bristle-truecare.jpg',
    sizes: ['1″', '1.5″', '2″', '2.5″', '3″', '4″'],
  },
]

const rollerProducts: Product[] = [
  {
    name: 'Axis 9″ Paint Roller | Black Line',
    description: 'A wide paint roller for covering large wall areas with fewer passes.',
    detail: 'Black Line',
    kind: 'roller',
    variant: 'black-line',
    photo: '/products/08_axis-9-inch-paint-roller-black-line.png',
    sizes: ['9″'],
  },
  {
    name: 'Axis 9″ Exterior Paint Roller',
    description: 'A wide roller for applying exterior paint over larger wall areas.',
    detail: 'For exterior painting',
    kind: 'roller',
    sizes: ['9″'],
  },
  {
    name: 'Axis 7″ Paint Roller | Yellow Line',
    description: 'A mid-width roller for walls and areas where a narrower roller is easier to handle.',
    detail: 'Yellow Line',
    kind: 'roller',
    variant: 'yellow-line',
    photo: '/products/09_axis-7-inch-paint-roller-yellow-line.png',
    sizes: ['7″'],
  },
  {
    name: 'Axis 7″ Exterior Paint Roller',
    description: 'A mid-width exterior roller for smaller wall sections and tighter spaces.',
    detail: 'For exterior painting',
    kind: 'roller',
    sizes: ['7″'],
  },
  {
    name: 'Axis 6″ Paint Roller | Yellow Line',
    description: 'A compact wall roller for smaller painting areas.',
    detail: 'Yellow Line',
    kind: 'roller',
    variant: 'yellow-line',
    sizes: ['6″'],
  },
  {
    name: 'Axis 4″ Mini Paint Roller',
    description: 'A compact roller for small panels, narrow wall sections and touch-ups.',
    detail: 'Mini roller',
    kind: 'roller',
    photo: '/products/11_axis-4-inch-mini-paint-roller.png',
    sizes: ['4″'],
  },
  {
    name: 'Axis 2″ Mini Paint Roller',
    description: 'A mini roller for tight spaces, narrow areas and small touch-ups.',
    detail: 'Mini roller',
    kind: 'roller',
    photo: '/products/10_axis-2-inch-mini-paint-roller.png',
    sizes: ['2″'],
  },
]

const refillProducts: Product[] = [
  {
    name: 'Axis Paint Roller Refill',
    description:
      'A replacement roller sleeve recommended for emulsion, wall paint and other water-based paints.',
    detail: 'Ask us about widths and compatible frames',
    kind: 'refill',
    photo: '/products/01_refill-packaging-front-back.jpg',
    secondaryPhoto: {
      src: '/products/02_9-inch-wrapped-roller-on-frame.jpg',
      caption: 'Wrapped refill shown on a frame. Confirm which items are included in each refill pack when enquiring.',
    },
  },
]

function enquiryLink(subject: string) {
  const message = `Hello Axis Enterprise, I would like to enquire about ${subject}.`
  return `https://wa.me/917601816063?text=${encodeURIComponent(message)}`
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  )
}

type ServiceName = 'contract' | 'private-label' | 'export' | 'formulation' | 'branding'

const services: { name: string; icon: ServiceName }[] = [
  { name: 'Contract manufacturing', icon: 'contract' },
  { name: 'Private labelling manufacturing', icon: 'private-label' },
  { name: 'Export', icon: 'export' },
  { name: 'Formulation', icon: 'formulation' },
  { name: 'Branding', icon: 'branding' },
]

function ServiceIcon({ name }: { name: ServiceName }) {
  const sharedProps = {
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    strokeWidth: 1.8,
  }

  if (name === 'contract') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" {...sharedProps}>
        <path d="m7 20 8-8 8 2 4-2 14 8-6 7-7-4-5 5a4 4 0 0 1-6-1l-2 2a4 4 0 0 1-6-1l-2-2-4-4 4-4Z" />
        <path d="m17 18 7 5m-10 2 5 5m7-9 5-5m-9 8 4 4a3 3 0 0 0 5-2l2 1a3 3 0 0 0 5-2" />
      </svg>
    )
  }

  if (name === 'private-label') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" {...sharedProps}>
        <path d="M8 11h18l15 15-15 15L8 23V11Z" />
        <circle cx="17" cy="20" r="2.5" />
        <path d="M23 18v12m5-12v12m-5-6h5" />
      </svg>
    )
  }

  if (name === 'export') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" {...sharedProps}>
        <path d="M7 31h34l-5 9H14l-7-9Z" />
        <path d="M13 21h7v10h-7zm9-5h7v15h-7zm9 9h6v6h-6zM5 43c3-2 5-2 8 0 3-2 5-2 8 0 3-2 5-2 8 0 3-2 5-2 8 0 2-1 4-1 6 0" />
      </svg>
    )
  }

  if (name === 'formulation') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" {...sharedProps}>
        <path d="m14 8 8 5v9l-8 5-8-5v-9l8-5Zm20 13 8 5v9l-8 5-8-5v-9l8-5Z" />
        <path d="m22 18 7 4m-15 5v8m17-14 3-6m-8 14-7 4" />
        <circle cx="14" cy="39" r="2" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...sharedProps}>
      <path d="M10 8h28v32H10z" />
      <path d="M16 16h16m-16 7h16m-16 7h9" />
      <path d="m28 34 8-8 4 4-8 8-5 1 1-5Z" />
    </svg>
  )
}

function ProductArtwork({ kind }: { kind: Product['kind'] }) {
  if (kind === 'brush') {
    return (
      <svg className="tool-art brush-art" viewBox="0 0 240 180" role="img" aria-label="Paint brush illustration">
        <path className="brush-bristles" d="M85 22h70l-7 65H92z" />
        <path className="brush-ferrule" d="M91 83h58v23H91z" />
        <path className="brush-handle" d="M96 105h48l-8 59h-32z" />
        <path className="brush-hang" d="M112 149h16" />
      </svg>
    )
  }

  if (kind === 'refill') {
    return (
      <svg className="tool-art refill-art" viewBox="0 0 240 180" role="img" aria-label="Roller refill illustration">
        <path className="roller-sleeve refill-sleeve" d="M56 59h128v62H56z" />
        <path className="roller-texture" d="M69 68h102M69 80h102M69 92h102M69 104h102M69 116h102" />
      </svg>
    )
  }

  return (
    <svg className="tool-art roller-art" viewBox="0 0 240 180" role="img" aria-label="Paint roller illustration">
      <path className="roller-frame" d="M81 91h68v16h-51v20h-13v-32h-4V65h13v13h76v26h-13V91z" />
      <path className="roller-sleeve" d="M72 55h111v36H72z" />
      <path className="roller-texture" d="M84 62h87M84 70h87M84 78h87M84 86h87" />
    </svg>
  )
}

function ProductCard({ product }: { product: Product }) {
  return (
    <article className={`product-card product-card-${product.kind}${product.variant ? ` product-card-${product.variant}` : ''}`}>
      <div className={`product-artwork product-artwork-${product.kind}${product.photo ? ' has-photo' : ''}`}>
        {product.photo ? (
          <img className="product-photo" src={product.photo} alt={product.name} loading="lazy" />
        ) : (
          <>
            <span className="artwork-label">AXIS ENTERPRISE</span>
            <ProductArtwork kind={product.kind} />
            <span className="artwork-caption">Product illustration</span>
          </>
        )}
      </div>
      {product.secondaryPhoto && (
        <figure className="secondary-product-photo">
          <img src={product.secondaryPhoto.src} alt="Wrapped roller refill shown mounted on a frame" loading="lazy" />
          <figcaption>{product.secondaryPhoto.caption}</figcaption>
        </figure>
      )}
      <div className="product-info">
        <div className="product-copy">
          <h3>{product.name}</h3>
          <p>{product.description}</p>
        </div>
        <p className="product-detail">{product.detail}</p>
        {product.sizes && (
          <div className="size-list" aria-label={`Size options: ${product.sizes.join(', ')}`}>
            {product.sizes.map((size) => <span key={size}>{size}</span>)}
          </div>
        )}
        <a className="product-enquiry" href={enquiryLink(product.name)} target="_blank" rel="noreferrer">
          Enquire about this product <ArrowIcon />
        </a>
      </div>
    </article>
  )
}

function ProductSection({
  id,
  title,
  intro,
  products,
  categoryPhotos,
}: {
  id: string
  title: string
  intro: string
  products: Product[]
  categoryPhotos?: { src: string; alt: string; caption: string }[]
}) {
  return (
    <section className="catalog-section section-wrap" id={id}>
      <div className="catalog-heading">
        <p className="eyebrow"><span /> Axis product catalogue</p>
        <h2>{title}</h2>
        <p className="catalog-intro">{intro}</p>
      </div>
      {categoryPhotos && (
        <div className="category-photo-grid">
          {categoryPhotos.map((photo) => (
            <figure className="category-photo" key={photo.src}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
      <div className="product-grid">
        {products.map((product) => <ProductCard key={product.name} product={product} />)}
      </div>
    </section>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Axis Enterprise home" onClick={closeMenu}>
          <img className="brand-logo" src="/axis-enterprise-logo.jpeg" alt="Axis Enterprise" />
        </a>

        <button
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>

        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#what-we-do" onClick={closeMenu}>What we do</a>
          <a href="#paint-brushes" onClick={closeMenu}>Brushes</a>
          <a href="#paint-rollers" onClick={closeMenu}>Rollers</a>
          <a href="#roller-refills" onClick={closeMenu}>Refills</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Enquire <ArrowIcon /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow"><span /> Axis Enterprise product catalogue</p>
            <h1>The right tools<br />for <em>every fresh coat.</em></h1>
            <p className="hero-copy">
              Browse Axis paint brushes, paint rollers and roller refills. We welcome wholesale
              enquiries across India and export enquiries from Dubai (UAE), Thailand, Sri Lanka
              and Australia.
            </p>
            <div className="hero-actions">
              <a className="button button-coral" href={enquiryLink('wholesale pricing')} target="_blank" rel="noreferrer">
                Request Wholesale Pricing <ArrowIcon />
              </a>
              <a className="text-link" href={enquiryLink('export enquiries')} target="_blank" rel="noreferrer">
                Export Enquiry <ArrowIcon />
              </a>
            </div>
          </div>
          <div className="hero-caption">
            <a href="#paint-brushes">Paint brushes</a>
            <span>•</span>
            <a href="#paint-rollers">Paint rollers</a>
            <span>•</span>
            <a href="#roller-refills">Roller refills</a>
          </div>
        </section>

        <section className="trust-strip" aria-label="Axis product categories">
          <p>Paint brushes</p>
          <span className="trust-divider" />
          <p>Paint rollers</p>
          <span className="trust-divider" />
          <p>Roller refills</p>
          <span className="trust-divider" />
          <p>Wholesale & export enquiries</p>
        </section>

        <section className="about-section" id="about">
          <div className="about-copy">
            <p className="eyebrow"><span /> About Axis Brushes</p>
            <h2>Painting tools,<br /><em>made with purpose.</em></h2>
            <p>
              Axis Brushes is a manufacturer of painting tools. Our paint brushes are made in
              Siliguri, India, and our range includes paint brushes, rollers and roller refills
              for homes, dealers and wholesale customers.
            </p>
            <span className="origin-note">Made in Siliguri, India</span>
          </div>
          <div className="about-photo">
            <img
              src="/products/05_srt-mix-white-bristle-brush.jpg"
              alt="Axis white SRT mix bristle paint brush"
              loading="lazy"
            />
            <span>Axis Brushes · Siliguri, India</span>
          </div>
        </section>

        <section className="what-we-do" id="what-we-do">
          <div className="what-we-do-heading">
            <p className="eyebrow">Our Services</p>
            <h2>What we do</h2>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <a className="service-tile" href="#contact" key={service.name}>
                <ServiceIcon name={service.icon} />
                <strong>{service.name}</strong>
              </a>
            ))}
          </div>
        </section>

        <div className="catalogue">
          <ProductSection
            id="paint-brushes"
            title="Paint Brushes"
            intro="Made in Siliguri. Choose white SRT Mix for everyday painting or the Axis TrueCare Premium Brush with black-and-white SRT mix bristles."
            products={brushProducts}
          />
          <ProductSection
            id="paint-rollers"
            title="Paint Rollers"
            intro="Explore Axis rollers in a range of widths for larger walls, exterior painting and smaller touch-ups."
            products={rollerProducts}
            categoryPhotos={[
              {
                src: '/products/06_9-inch-and-7-inch-roller-comparison.png',
                alt: 'Two Axis paint rollers shown side by side as a range reference',
                caption: 'Roller range reference image',
              },
              {
                src: '/products/07_2-inch-and-4-inch-mini-rollers.png',
                alt: 'Axis 2-inch and 4-inch mini rollers shown together',
                caption: 'Mini roller size reference',
              },
            ]}
          />
          <ProductSection
            id="roller-refills"
            title="Roller Refills"
            intro="Find a replacement sleeve for your next painting project. Contact us to enquire about sizes and compatible frames."
            products={refillProducts}
          />
        </div>

        <section className="contact-banner" id="contact">
          <div className="contact-intro">
            <p className="eyebrow"><span /> Wholesale & Dealer Enquiries</p>
            <h2>Stock Axis Brushes and Rollers</h2>
            <p className="contact-description">
              Looking to add Axis to your store or distribution range? Tell us your business name,
              town and the products you’re interested in. Contact us for the catalogue, wholesale
              pricing and bulk orders.
            </p>
            <p className="contact-markets">
              Wholesale enquiries across India. Export enquiries from Dubai (UAE), Thailand,
              Sri Lanka and Australia.
            </p>
            <div className="contact-actions">
              <a className="button button-coral" href={enquiryLink('wholesale pricing')} target="_blank" rel="noreferrer">
                Request Wholesale Pricing <ArrowIcon />
              </a>
              <a className="button button-outline" href={enquiryLink('export enquiries')} target="_blank" rel="noreferrer">
                Export Enquiry <ArrowIcon />
              </a>
            </div>
          </div>
          <address className="contact-methods" aria-label="Contact Axis Enterprise">
            <a href="tel:+917601816063">
              <span>01 · Phone</span>
              <strong>+91 76018 16063</strong>
            </a>
            <a href="mailto:axisenterprisebrushes@gmail.com">
              <span>02 · Gmail</span>
              <strong>axisenterprisebrushes@gmail.com</strong>
            </a>
            <a href="https://www.instagram.com/axisenterprisebrushes?jplx=MWdwdzZxcXZjMjk0bA==" target="_blank" rel="noreferrer">
              <span>03 · Instagram</span>
              <strong>@axisenterprisebrushes</strong>
            </a>
            <a href="https://www.facebook.com/share/1MUjEejQL4/" target="_blank" rel="noreferrer">
              <span>04 · Facebook</span>
              <strong>Axis Brushes on Facebook</strong>
            </a>
            <a href="https://www.linkedin.com/in/sunita-biswas-8a7090190" target="_blank" rel="noreferrer">
              <span>05 · LinkedIn</span>
              <strong>Connect on LinkedIn</strong>
            </a>
          </address>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home">
          <img className="brand-logo" src="/axis-enterprise-logo.jpeg" alt="Axis Enterprise" />
        </a>
        <p>Wholesale across India • Export enquiries welcome</p>
        <a className="copyright" href="tel:+917601816063">+91 76018 16063</a>
      </footer>
    </div>
  )
}

export default App
