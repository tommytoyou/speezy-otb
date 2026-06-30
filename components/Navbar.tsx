'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const navLinks = [
  { label: 'Home', href: '/', external: false },
  { label: 'Shop Digital', href: 'https://f0p1nv-xk.myshopify.com', external: true },
  { label: 'Stream', href: 'https://stream.speezyotb.com/baddie', external: true },
  { label: 'About', href: '/about', external: false },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav
      className="sticky top-0 z-50 w-full"
      style={{ background: 'transparent' }}
    >
      {/* Desktop nav */}
      <div className="hidden md:flex items-center justify-between px-6 py-2" style={{ background: 'rgba(0,0,0,0.85)' }}>
        {/* Left: nav links */}
        <div className="flex items-center gap-1 flex-1">
          {navLinks.map((link) =>
            link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link uppercase px-4 py-4 text-base transition-colors duration-200"
                style={{
                  fontFamily: "'Fjalla One', arial",
                  color: 'rgba(215,215,215,1)',
                  fontSize: '16px',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = 'rgba(129,6,2,1)')
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = 'rgba(215,215,215,1)')
                }
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="nav-link uppercase px-4 py-4 text-base transition-colors duration-200"
                style={{
                  fontFamily: "'Fjalla One', arial",
                  color: 'rgba(215,215,215,1)',
                  fontSize: '16px',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = 'rgba(129,6,2,1)')
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = 'rgba(215,215,215,1)')
                }
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        {/* Center: logo */}
        <div className="flex justify-center flex-shrink-0">
          <Link href="/">
            <Image
              src="https://content.app-sources.com/s/734343533542840351/uploads/Images/Logo-4560326.png?format=webp"
              alt="Speezy OTB Logo"
              width={200}
              height={110}
              style={{ maxHeight: '110px', width: 'auto' }}
              priority
              unoptimized
            />
          </Link>
        </div>

        {/* Right: CTA button */}
        <div className="flex justify-end flex-1">
          <a
            href="https://stream.speezyotb.com/baddie"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn"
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
              transition: 'background 0.2s',
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.background = 'black')
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.background = 'rgba(129,6,2,1)')
            }
          >
            STREAM &quot;BADDIE&quot;
          </a>
        </div>
      </div>

      {/* Mobile nav */}
      <div
        className="flex md:hidden items-center justify-between px-4 py-3"
        style={{ background: 'rgba(0,0,0,0.9)' }}
      >
        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          className="flex flex-col gap-1.5"
        >
          <span className="block w-7 h-0.5 bg-white" />
          <span className="block w-7 h-0.5 bg-white" />
          <span className="block w-7 h-0.5 bg-white" />
        </button>

        {/* Center logo */}
        <Link href="/">
          <Image
            src="https://content.app-sources.com/s/734343533542840351/uploads/Images/Logo-4560326.png?format=webp"
            alt="Speezy OTB Logo"
            width={120}
            height={66}
            style={{ maxHeight: '66px', width: 'auto' }}
            priority
            unoptimized
          />
        </Link>

        <div className="w-8" />
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          className="md:hidden flex flex-col items-center py-4 gap-3"
          style={{ background: 'rgba(0,0,0,0.95)' }}
        >
          {navLinks.map((link) =>
            link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="uppercase"
                style={{
                  fontFamily: "'Fjalla One', arial",
                  color: 'rgba(215,215,215,1)',
                  fontSize: '16px',
                  textDecoration: 'none',
                }}
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="uppercase"
                style={{
                  fontFamily: "'Fjalla One', arial",
                  color: 'rgba(215,215,215,1)',
                  fontSize: '16px',
                  textDecoration: 'none',
                }}
              >
                {link.label}
              </Link>
            )
          )}
          <a
            href="https://stream.speezyotb.com/baddie"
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
              marginTop: '8px',
            }}
          >
            STREAM &quot;BADDIE&quot;
          </a>
        </div>
      )}
    </nav>
  )
}
