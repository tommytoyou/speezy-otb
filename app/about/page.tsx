export const metadata = {
  title: 'About – Speezy OTB',
}

export default function AboutPage() {
  const ctaStyle: React.CSSProperties = {
    background: 'rgba(129,6,2,1)',
    color: 'white',
    border: '2px solid white',
    borderRadius: '10px',
    padding: '15px 30px',
    fontFamily: "'Open Sans', arial",
    fontSize: '14px',
    textDecoration: 'none',
    display: 'inline-block',
    marginTop: '16px',
  }

  return (
    <div style={{ background: 'black', minHeight: '100vh' }}>
      {/* Hero banner */}
      <section
        className="flex flex-col items-center justify-center py-24 px-6"
        style={{
          backgroundImage:
            "url('https://content.app-sources.com/s/734343533542840351/uploads/Images/Spotify_Header-4527197.png?format=webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div
          className="flex flex-col items-center"
          style={{ background: 'rgba(0,0,0,0.75)', padding: '40px', borderRadius: '8px', maxWidth: '700px', width: '100%' }}
        >
          <h1
            style={{
              fontFamily: "'Fjalla One', arial",
              fontSize: '72px',
              color: 'white',
              textAlign: 'center',
              marginBottom: '24px',
            }}
          >
            SPEEZY OTB
          </h1>
          <p
            style={{
              fontFamily: "'Open Sans', arial",
              fontSize: '18px',
              color: 'rgba(128,143,180,1)',
              textAlign: 'center',
              marginBottom: '16px',
            }}
          >
            Speezy On The Beat, stylized as OTB, is an artist, producer, and entrepreneur out of Lawrence, Kansas.
          </p>
          <p
            style={{
              fontFamily: "'Open Sans', arial",
              fontSize: '18px',
              color: 'rgba(128,143,180,1)',
              textAlign: 'center',
              marginBottom: '16px',
            }}
          >
            In 2015, a self-inflicted gunshot took his eyesight but not his vision. Since then, Speezy built his name from the ground up, turning trauma into testimony through music, business, and community.
          </p>
          <p
            style={{
              fontFamily: "'Open Sans', arial",
              fontSize: '18px',
              color: 'rgba(128,143,180,1)',
              textAlign: 'center',
              marginBottom: '16px',
            }}
          >
            His music speaks to resilience, authenticity, and the journey of turning pain into purpose. From producing beats in the dark to headlining shows, Speezy continues to prove that vision goes far beyond sight.
          </p>
          <p
            style={{
              fontFamily: "'Open Sans', arial",
              fontSize: '18px',
              color: 'rgba(128,143,180,1)',
              textAlign: 'center',
              marginBottom: '16px',
            }}
          >
            As the founder of International Playing Field LLC, Speezy also invests in community, entrepreneurship, and the next generation of creatives.
          </p>
        </div>
      </section>

      {/* Social links */}
      <section className="flex flex-col items-center py-16 px-6" style={{ background: 'black' }}>
        <h2
          style={{
            fontFamily: "'Fjalla One', arial",
            fontSize: '42px',
            color: 'white',
            textAlign: 'center',
            marginBottom: '32px',
          }}
        >
          Connect With Speezy
        </h2>
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="https://instagram.com/speezyonthebeat"
            target="_blank"
            rel="noopener noreferrer"
            style={ctaStyle}
          >
            Instagram
          </a>
          <a
            href="https://x.com/speezyonthebeat"
            target="_blank"
            rel="noopener noreferrer"
            style={ctaStyle}
          >
            Twitter / X
          </a>
          <a
            href="https://www.youtube.com/channel/UCM3rjLWi-NjezNkEKb5RkWQ"
            target="_blank"
            rel="noopener noreferrer"
            style={ctaStyle}
          >
            YouTube
          </a>
          <a
            href="https://www.facebook.com/SpeezyOnTheBeat/"
            target="_blank"
            rel="noopener noreferrer"
            style={ctaStyle}
          >
            Facebook
          </a>
          <a
            href="https://stream.speezyotb.com/baddie"
            target="_blank"
            rel="noopener noreferrer"
            style={ctaStyle}
          >
            STREAM &quot;BADDIE&quot;
          </a>
        </div>
      </section>
    </div>
  )
}
