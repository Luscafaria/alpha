import React from 'react'
import { services } from '../data/services'

function Card({ title, subtitle, bullets }) {
  return (
    <div className="h-full rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition bg-white">
      <h3 className="text-lg font-semibold text-navy">{title}</h3>
      <p className="text-sm text-slate-600 mb-4">{subtitle}</p>
      <ul className="text-sm space-y-2 list-disc pl-5">
        {bullets.map((b, i) => <li key={i}>{b}</li>)}
      </ul>
      <a href="#contact" className="mt-5 inline-flex items-center rounded-lg bg-alphaRed text-white px-4 py-2 text-sm font-semibold hover:shadow transition">
        Get a Quote
      </a>
    </div>
  )
}

export default function Services() {
  return (
    <section id="services" className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy">Services</h2>
          <p className="text-slate-600 mt-2 max-w-prose">Comprehensive care for your property—maintenance, HVAC, electrical, painting, remodeling, pool heating, plumbing, home automation, and more.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => <Card key={i} {...s} />)}
        </div>
      </div>
    </section>
  )
}