import React from 'react'

export default function Header() {
  const navItems = [
    { href: '#home', label: 'Home' },
    { href: '#services', label: 'Services' },
    { href: '#quality', label: 'Quality' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <a href="#home" className="flex items-center gap-3">
          <img src="/logo.svg" alt="Alpha American Company Corporation" className="h-9 w-auto" />
          <div className="leading-tight">
            <p className="font-semibold text-slate-900">Alpha American</p>
            <p className="text-xs text-slate-600">Excellence in Home Maintenance & Remodeling</p>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map(item => (
            <a key={item.href} href={item.href} className="text-sm text-slate-700 hover:text-navy transition-colors">
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="hidden sm:inline-flex items-center rounded-xl bg-alphaRed text-white px-4 py-2 text-sm font-semibold shadow hover:shadow-md transition">
          Get a Free Quote
        </a>
      </div>
    </header>
  )
}