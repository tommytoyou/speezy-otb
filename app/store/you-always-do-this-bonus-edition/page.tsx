export const metadata = {
  title: 'You Always Do This (Bonus Edition) – Speezy OTB',
}

export default function BonusEditionPage() {
  return (
    <div style={{ background: 'black', minHeight: '100vh' }}>
      <section
        className="py-16 px-6 max-w-5xl mx-auto flex flex-col md:flex-row gap-12 items-center"
      >
        {/* Left */}
        <div className="flex-1">
          <h1
            style={{
              fontFamily: "'Fjalla One', arial",
              fontSize: '48px',
              color: 'rgba(128,143,180,1)',
              marginBottom: '12px',
            }}
          >
            You Always Do This (Bonus Edition)
          </h1>
          <h2
            style={{
              fontFamily: "'Fjalla One', arial",
              fontSize: '24px',
              color: 'rgba(129,6,2,1)',
              marginBottom: '20px',
            }}
          >
            Digital Album Download
          </h2>
          <p
            style={{
              fontFamily: "'Open Sans', arial",
              fontSize: '18px',
              color: 'rgba(128,143,180,1)',
              marginBottom: '12px',
            }}
          >
            The latest project from Speezy OTB — raw, real, and rooted in resilience.
          </p>
          <p
            style={{
              fontFamily: "'Open Sans', arial",
              fontSize: '18px',
              color: 'rgba(128,143,180,1)',
              marginBottom: '12px',
            }}
          >
            This Bonus Edition includes exclusive tracks not found on any streaming platform.
          </p>
          <p
            style={{
              fontFamily: "'Open Sans', arial",
              fontSize: '18px',
              color: 'rgba(128,143,180,1)',
              marginBottom: '24px',
            }}
          >
            Download and own this album forever.
          </p>
          <p
            style={{
              fontFamily: "'Open Sans', arial",
              fontSize: '24px',
              fontWeight: 'bold',
              color: 'rgba(129,6,2,1)',
              marginBottom: '28px',
            }}
          >
            $19.99
          </p>
          <a
            href="https://f0p1nv-xk.myshopify.com"
            target="_blank"
            rel="noopener noreferrer"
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
            }}
          >
            Order Now
          </a>
        </div>

        {/* Right */}
        <div className="flex-shrink-0 flex justify-center">
          <img
            src="https://content.app-sources.com/s/734343533542840351/uploads/Images/YouAlwaysDoThisCover-4558168.jpg?format=webp"
            alt="You Always Do This – Album Cover"
            style={{
              maxWidth: '400px',
              width: '100%',
              boxShadow: '0px 0px 50px -1px rgba(0,0,0,1)',
            }}
          />
        </div>
      </section>
    </div>
  )
}
