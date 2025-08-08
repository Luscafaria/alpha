import React from 'react'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-navy text-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src="/logo.svg" alt="Alpha American" className="h-8 w-auto" />
            <div className="leading-tight">
              <p className="font-semibold text-white">Alpha American Company Corporation</p>
              <p className="text-xs">Excellence in Home Maintenance & Remodeling</p>
            </div>
          </div>
          <nav className="flex gap-6 text-sm">
            <a href="#home" className="hover:text-white">Home</a>
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#quality" className="hover:text-white">Quality</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
        </div>
        <div className="mt-8 text-xs text-slate-400">
          © {year} Alpha American Company Corporation — Orlando, Florida. All rights reserved.
          <span className="mx-2">•</span>
          <a href="tel:+13215128965" className="hover:text-white">+1 (321) 512-8965</a>
          <span className="mx-2">•</span>
          <a href="mailto:contact@alphaamericancorp.com" className="hover:text-white">contact@alphaamericancorp.com</a>
        </div>
      </div>
    </footer>
  )
}