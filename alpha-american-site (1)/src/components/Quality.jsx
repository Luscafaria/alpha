import React from 'react'

const items = [
  { title: "12+ Years Experience", desc: "Proven track record in Florida." },
  { title: "Certified Team", desc: "Licensed, insured, and vetted." },
  { title: "Premium Materials", desc: "We only use trusted brands." },
  { title: "Rapid Response", desc: "Fast scheduling and execution." },
  { title: "Vacation Homes Focus", desc: "Specialists in rental-ready care." },
  { title: "Support 24/7", desc: "We’ve got your back anytime." },
]

export default function Quality() {
  return (
    <section id="quality" className="py-16 sm:py-20 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy">Quality & Reliability</h2>
          <p className="text-slate-600 mt-2 max-w-prose">We combine certified professionals, premium materials, and disciplined processes to deliver consistent results for homeowners and property managers.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it, idx) => (
            <div key={idx} className="rounded-2xl bg-white border border-slate-200 p-6">
              <h3 className="font-semibold text-navy">{it.title}</h3>
              <p className="text-sm text-slate-600 mt-2">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}