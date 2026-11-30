'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const navItems = ['About', 'Lab', 'Experience']

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className="nav shell">
      <a className="brand" href="#top" onClick={closeMenu}>
        <span className="brand-mark">/</span> mahela.builds
      </a>
      <button
        className="menu-toggle"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
            {item}
          </a>
        ))}
        <Link href="/blog" onClick={closeMenu}>
          Build log
        </Link>
        <a className="nav-button" href="#contact" onClick={closeMenu}>
          Let&apos;s talk <ArrowUpRight />
        </a>
      </div>
    </nav>
  )
}
