export default function HomePage() {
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
  }

  return (
    <>
      {/* ── Section 1: Mobile Hero ── */}
      <section
        className="md:hidden flex flex-col items-center justify-center"
        style={{
          minHeight: '100vh',
          backgroundImage:
            "url('https://content.app-sources.com/s/734343533542840351/uploads/Images/Screenshot_2025-11-30_100733-4527195.png?format=webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <h2
          style={{
            fontFamily: "'Fjalla One', arial",
            fontSize: '90px',
            color: 'white',
            textAlign: 'center',
            lineHeight: 1,
            marginBottom: '32px',
          }}
        >
          SPEEZY OTB
        </h2>
        <a
          href="https://stream.speezyotb.com/baddie"
          target="_blank"
          rel="noopener noreferrer"
          style={ctaStyle}
        >
          STREAM &quot;BADDIE&quot;
        </a>
      </section>

      {/* ── Section 2: Desktop Hero ── */}
      <section className="hidden md:flex" style={{ minHeight: '100vh' }}>
        {/* Left column: background image */}
        <div
          className="w-1/2"
          style={{
            backgroundImage:
              "url('https://content.app-sources.com/s/734343533542840351/uploads/Images/Spotify_Header-4527197.png?format=webp')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        {/* Right column */}
        <div
          className="w-1/2 flex flex-col items-center justify-center px-12 py-16"
          style={{ background: 'rgba(0,0,0,0.814)' }}
        >
          <h2
            style={{
              fontFamily: "'Fjalla One', arial",
              fontSize: '90px',
              color: 'white',
              textAlign: 'center',
              lineHeight: 1,
              marginBottom: '24px',
            }}
          >
            SPEEZY OTB
          </h2>
          <p
            style={{
              fontFamily: "'Open Sans', arial",
              fontSize: '16px',
              color: 'white',
              textAlign: 'center',
              marginBottom: '16px',
              maxWidth: '520px',
            }}
          >
            Speezy On The Beat, stylized as OTB, is an artist, producer, and entrepreneur out of Lawrence, Kansas.
          </p>
          <p
            style={{
              fontFamily: "'Open Sans', arial",
              fontSize: '16px',
              color: 'white',
              textAlign: 'center',
              marginBottom: '32px',
              maxWidth: '520px',
            }}
          >
            In 2015, a self-inflicted gunshot took his eyesight but not his vision. Since then, Speezy built his name from the ground up, turning trauma into testimony through music, business, and community.
          </p>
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

      {/* ── Section 3: Mobile Product ── */}
      <section
        className="md:hidden"
        style={{
          backgroundImage:
            "url('https://content.app-sources.com/s/734343533542840351/uploads/Images/Screenshot_2025-11-30_100703-4527195.png?format=webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div
          className="flex flex-col items-center py-16 px-6"
          style={{ background: 'rgba(255,255,255,0.886)' }}
        >
          <h2
            style={{
              fontFamily: "'Fjalla One', arial",
              fontSize: '42px',
              fontWeight: 'bold',
              color: 'rgba(128,143,180,1)',
              textAlign: 'center',
              marginBottom: '8px',
            }}
          >
            You Always Do This
          </h2>
          <h2
            style={{
              fontFamily: "'Fjalla One', arial",
              fontSize: '24px',
              fontWeight: 'bold',
              color: 'rgba(129,6,2,1)',
              textAlign: 'center',
              marginBottom: '24px',
            }}
          >
            Digital Album Download
          </h2>
          <img
            src="https://content.app-sources.com/s/734343533542840351/uploads/Images/YouAlwaysDoThisCover-4558168.jpg?format=webp"
            alt="You Always Do This – Album Cover"
            style={{
              maxWidth: '328px',
              width: '100%',
              marginBottom: '24px',
              boxShadow: '0px 0px 50px -1px rgba(0,0,0,1)',
            }}
          />
          <p
            style={{
              fontFamily: "'Open Sans', arial",
              fontSize: '20px',
              fontWeight: 'bold',
              color: 'rgba(128,143,180,1)',
              textAlign: 'center',
              marginBottom: '8px',
              maxWidth: '480px',
            }}
          >
            The latest project from Speezy OTB — raw, real, and rooted in resilience.
          </p>
          <p
            style={{
              fontFamily: "'Open Sans', arial",
              fontSize: '20px',
              fontWeight: 'bold',
              color: 'rgba(128,143,180,1)',
              textAlign: 'center',
              marginBottom: '16px',
              maxWidth: '480px',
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
              textAlign: 'center',
              marginBottom: '24px',
            }}
          >
            $19.99
          </p>
          <a
            href="https://shop.speezyotb.com/products/highs-lows-2015?variant=47071635013789"
            target="_blank"
            rel="noopener noreferrer"
            style={{ ...ctaStyle, border: '2px solid rgba(129,6,2,1)' }}
          >
            Order Now
          </a>
        </div>
      </section>

      {/* ── Section 4: Desktop Product ── */}
      <section
        className="hidden md:block"
        style={{
          backgroundImage:
            "url('https://content.app-sources.com/s/734343533542840351/uploads/Images/Screenshot_2025-11-30_100703-4527195.png?format=webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div style={{ background: 'rgba(255,255,255,0.886)' }}>
          <div className="flex items-center max-w-7xl mx-auto px-8 py-16 gap-8">
            {/* Left 51% */}
            <div style={{ flex: '0 0 51%' }}>
              <h2
                style={{
                  fontFamily: "'Fjalla One', arial",
                  fontSize: '48px',
                  fontWeight: 'bold',
                  color: 'rgba(128,143,180,1)',
                  marginBottom: '12px',
                }}
              >
                You Always Do This (Bonus Edition)
              </h2>
              <h2
                style={{
                  fontFamily: "'Fjalla One', arial",
                  fontSize: '24px',
                  fontWeight: 'bold',
                  color: 'rgba(129,6,2,1)',
                  marginBottom: '20px',
                }}
              >
                Digital Album Download
              </h2>
              <p
                style={{
                  fontFamily: "'Open Sans', arial",
                  fontSize: '20px',
                  fontWeight: 'bold',
                  color: 'rgba(128,143,180,1)',
                  marginBottom: '12px',
                }}
              >
                The latest project from Speezy OTB — raw, real, and rooted in resilience.
              </p>
              <p
                style={{
                  fontFamily: "'Open Sans', arial",
                  fontSize: '20px',
                  fontWeight: 'bold',
                  color: 'rgba(128,143,180,1)',
                  marginBottom: '12px',
                }}
              >
                This Bonus Edition includes exclusive tracks not found on any streaming platform.
              </p>
              <p
                style={{
                  fontFamily: "'Open Sans', arial",
                  fontSize: '20px',
                  fontWeight: 'bold',
                  color: 'rgba(128,143,180,1)',
                  marginBottom: '12px',
                }}
              >
                Speezy OTB explores themes of love and toxicity on his 2025 album, You Always Do This. The biggest difference between this album and past releases is the level of detail Speezy brought forth. Incorporating multiple co-producers, Live guitar, and vocalists. Pushing for a dark cinematic edge, You Always Do This is a must-have for hardcore music fans.
              </p>
              <p
                style={{
                  fontFamily: "'Open Sans', arial",
                  fontSize: '20px',
                  fontWeight: 'bold',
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
                  marginBottom: '24px',
                }}
              >
                $19.99
              </p>
              <a
                href="/store/you-always-do-this-bonus-edition"
                style={{ ...ctaStyle, border: '2px solid rgba(129,6,2,1)' }}
              >
                Order Now
              </a>
            </div>

            {/* Right 49% */}
            <div style={{ flex: '0 0 49%', display: 'flex', justifyContent: 'center' }}>
              <img
                src="https://content.app-sources.com/s/734343533542840351/uploads/Images/YouAlwaysDoThisCover-4558168.jpg?format=webp"
                alt="You Always Do This – Album Cover"
                style={{
                  maxWidth: '495px',
                  width: '100%',
                  boxShadow: '0px 0px 50px -1px rgba(0,0,0,1)',
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 5: Video Heading ── */}
      <section
        className="flex items-center justify-center py-12"
        style={{ background: 'black' }}
      >
        <h3
          style={{
            fontFamily: "'Fjalla One', arial",
            fontSize: '42px',
            fontWeight: 'bold',
            color: 'white',
            textAlign: 'center',
          }}
        >
          Baddie - Music Video
        </h3>
      </section>

      {/* ── Section 6: Video + Image ── */}
      <section
        className="flex flex-col md:flex-row"
        style={{
          backgroundImage:
            "url('https://content.app-sources.com/s/734343533542840351/uploads/Images/Screenshot_2025-11-30_100757-4527195.png?format=webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div
          className="flex flex-col md:flex-row w-full"
          style={{ background: 'rgba(129,6,2,0.69)' }}
        >
          {/* Left: YouTube embed */}
          <div className="w-full md:w-1/2">
            <div style={{ position: 'relative', paddingBottom: '151.8%', height: 0 }}>
              <iframe
                src="https://www.youtube.com/embed/RohMuLadyu0"
                title="Baddie – Music Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  border: 0,
                }}
              />
            </div>
          </div>

          {/* Right: still image */}
          <div className="w-full md:w-1/2 flex items-center justify-center p-4">
            <img
              src="https://content.app-sources.com/s/734343533542840351/uploads/Images/Screenshot_2025-11-30_101154-4527196.png?format=webp"
              alt="Baddie music video still"
              style={{ maxWidth: '506px', width: '100%' }}
            />
          </div>
        </div>
      </section>

      {/* ── Section 7: Quote ── */}
      <section
        className="flex items-center justify-center py-14 px-6"
        style={{ background: 'black' }}
      >
        <h2
          style={{
            fontFamily: "'Open Sans', arial",
            fontSize: '28px',
            fontStyle: 'italic',
            color: 'white',
            textAlign: 'center',
            maxWidth: '800px',
          }}
        >
          &ldquo;I try to see the good in you, but you&apos;re a baddie...&rdquo;
        </h2>
      </section>

      {/* ── Section 8: Spotify ── */}
      <section
        style={{
          background: 'rgba(62,62,62,1)',
          backgroundImage:
            "url('https://content.app-sources.com/s/734343533542840351/uploads/Images/Screenshot_2025-11-30_100827-4527195.png?format=webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div
          className="px-6 py-12"
          style={{ background: 'rgba(0,0,0,0.814)' }}
        >
          <iframe
            src="https://open.spotify.com/embed/playlist/34BFFYT0GVzIvAtWU10pyo?utm_source=generator"
            width="100%"
            height="500"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            style={{ borderRadius: '12px', border: 0 }}
            title="Speezy OTB Spotify Playlist"
          />
        </div>
      </section>
    </>
  )
}
