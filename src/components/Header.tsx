import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { NAV_LINKS } from '../data/site'
import { MenuIcon, CloseIcon, PlayIcon } from './Icons'

export default function Header() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink/10 bg-cream/85 backdrop-blur-md">
      <div className="container-prose flex h-20 items-center justify-between gap-4">
        <Link to="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src="/logo.png"
            alt=""
            className="h-12 w-12 object-contain transition-transform duration-200 group-hover:-rotate-6"
          />
          <span className="hidden font-display text-lg font-bold leading-tight text-ink sm:block">
            ACE AROund
            <br />
            <span className="text-grape">the Cake</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                  isActive ? 'bg-grape-tint text-grape' : 'text-ink/70 hover:bg-white hover:text-ink'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/podcast" className="btn-accent hidden px-5 py-2.5 text-sm sm:inline-flex">
            <PlayIcon className="h-4 w-4" />
            Anhören
          </Link>
          <button
            type="button"
            className="rounded-full p-2 text-ink hover:bg-white lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menü öffnen"
            aria-expanded={open}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-ink/5 bg-cream lg:hidden">
          <nav className="container-prose flex flex-col gap-1 py-4">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3 text-base font-bold ${
                    isActive ? 'bg-grape-tint text-grape' : 'text-ink/80 hover:bg-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <button
              className="btn-accent mt-2"
              onClick={() => {
                setOpen(false)
                navigate('/podcast')
              }}
            >
              <PlayIcon className="h-4 w-4" />
              Jetzt anhören
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
