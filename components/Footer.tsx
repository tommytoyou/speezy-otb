export default function Footer() {
  return (
    <footer style={{ background: 'rgba(255,255,255,1)', color: 'rgb(36,36,36)' }}>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row justify-center">
          {/* Center column */}
          <div className="flex flex-col items-center" style={{ width: '100%', maxWidth: '40%', margin: '0 auto' }}>
            {/* Separator */}
            <div className="w-full mb-6" style={{ borderTop: '1px solid #3e3e3e' }} />

            {/* Social icons */}
            <div className="flex gap-4 mb-5">
              <a
                href="https://instagram.com/speezyonthebeat"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex items-center justify-center w-9 h-9 rounded-full"
                style={{ background: 'rgba(129,6,2,1)', color: 'white', textDecoration: 'none' }}
              >
                <i className="fa-brands fa-instagram" style={{ fontSize: '10px' }} />
              </a>
              <a
                href="https://x.com/speezyonthebeat"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter / X"
                className="flex items-center justify-center w-9 h-9 rounded-full"
                style={{ background: 'rgba(129,6,2,1)', color: 'white', textDecoration: 'none' }}
              >
                <i className="fa-brands fa-x-twitter" style={{ fontSize: '10px' }} />
              </a>
              <a
                href="https://www.youtube.com/channel/UCM3rjLWi-NjezNkEKb5RkWQ"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex items-center justify-center w-9 h-9 rounded-full"
                style={{ background: 'rgba(129,6,2,1)', color: 'white', textDecoration: 'none' }}
              >
                <i className="fa-brands fa-youtube" style={{ fontSize: '10px' }} />
              </a>
              <a
                href="https://www.facebook.com/SpeezyOnTheBeat/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex items-center justify-center w-9 h-9 rounded-full"
                style={{ background: 'rgba(129,6,2,1)', color: 'white', textDecoration: 'none' }}
              >
                <i className="fa-brands fa-facebook-f" style={{ fontSize: '10px' }} />
              </a>
            </div>

            {/* Email */}
            <p
              className="mb-2 text-center"
              style={{
                fontFamily: "'Fjalla One', arial",
                fontSize: '18px',
                color: 'rgb(36,36,36)',
              }}
            >
              business@internationalplayingfield.com
            </p>

            {/* Copyright */}
            <p
              className="text-center"
              style={{
                fontFamily: "'Fjalla One', arial",
                fontSize: '14px',
                color: 'rgb(137,137,137)',
              }}
            >
              International Playing Field LLC - All Rights Reserved 2025
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
