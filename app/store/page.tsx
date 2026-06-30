export const metadata = {
  title: 'Store – Speezy OTB',
}

const products = [
  {
    id: 1,
    title: 'You Always Do This (Bonus Edition)',
    subtitle: 'Digital Album Download',
    description: 'The Bonus Edition includes exclusive tracks not found on any streaming platform. Download and own this album forever.',
    price: '$19.99',
    image: 'https://content.app-sources.com/s/734343533542840351/uploads/Images/YouAlwaysDoThisCover-4558168.jpg?format=webp',
    href: '/store/you-always-do-this-bonus-edition',
    external: false,
  },
  {
    id: 2,
    title: 'You Always Do This',
    subtitle: 'Digital Album Download',
    description: 'The original release. Raw, real, and rooted in resilience. Download and own this album forever.',
    price: '$19.99',
    image: 'https://content.app-sources.com/s/734343533542840351/uploads/Images/YouAlwaysDoThisCover-4558168.jpg?format=webp',
    href: 'https://shop.speezyotb.com/products/highs-lows-2015?variant=47071635013789',
    external: true,
  },
  {
    id: 3,
    title: 'Speezy OTB Merch',
    subtitle: 'Official Merchandise',
    description: 'Rep the brand. Shop official Speezy OTB merchandise including shirts, hoodies, and more.',
    price: 'From $25.00',
    image: 'https://content.app-sources.com/s/734343533542840351/uploads/Images/Screenshot_2025-11-30_100703-4527195.png?format=webp',
    href: 'https://shop.speezyotb.com/',
    external: true,
  },
]

export default function StorePage() {
  return (
    <div style={{ background: 'black', minHeight: '100vh' }}>
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <h1
          style={{
            fontFamily: "'Fjalla One', arial",
            fontSize: '64px',
            color: 'white',
            textAlign: 'center',
            marginBottom: '48px',
          }}
        >
          Digital Store
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex flex-col"
              style={{
                background: 'rgba(20,20,20,1)',
                borderRadius: '10px',
                overflow: 'hidden',
                border: '1px solid rgba(129,6,2,0.3)',
              }}
            >
              <img
                src={product.image}
                alt={product.title}
                style={{
                  width: '100%',
                  aspectRatio: '1',
                  objectFit: 'cover',
                  boxShadow: '0px 0px 30px -1px rgba(0,0,0,1)',
                }}
              />
              <div className="flex flex-col flex-1 p-6">
                <h2
                  style={{
                    fontFamily: "'Fjalla One', arial",
                    fontSize: '28px',
                    color: 'rgba(128,143,180,1)',
                    marginBottom: '6px',
                  }}
                >
                  {product.title}
                </h2>
                <h3
                  style={{
                    fontFamily: "'Fjalla One', arial",
                    fontSize: '18px',
                    color: 'rgba(129,6,2,1)',
                    marginBottom: '12px',
                  }}
                >
                  {product.subtitle}
                </h3>
                <p
                  style={{
                    fontFamily: "'Open Sans', arial",
                    fontSize: '16px',
                    color: 'rgba(128,143,180,1)',
                    marginBottom: '16px',
                    flex: 1,
                  }}
                >
                  {product.description}
                </p>
                <p
                  style={{
                    fontFamily: "'Open Sans', arial",
                    fontSize: '22px',
                    fontWeight: 'bold',
                    color: 'rgba(129,6,2,1)',
                    marginBottom: '20px',
                  }}
                >
                  {product.price}
                </p>
                <a
                  href={product.href}
                  target={product.external ? '_blank' : undefined}
                  rel={product.external ? 'noopener noreferrer' : undefined}
                  style={{
                    background: 'rgba(129,6,2,1)',
                    color: 'white',
                    border: '2px solid white',
                    borderRadius: '10px',
                    padding: '15px 30px',
                    fontFamily: "'Open Sans', arial",
                    fontSize: '14px',
                    textDecoration: 'none',
                    display: 'inline-block',
                    textAlign: 'center',
                  }}
                >
                  Order Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
