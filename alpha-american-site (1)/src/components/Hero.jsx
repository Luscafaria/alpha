import React from 'react'
import Badge from './Badge'

export default function Hero() {
  return (
    <section id="home" className="pt-24 sm:pt-28 bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="flex flex-wrap gap-2 mb-6">
              <Badge>12+ years of experience</Badge>
              <Badge>Vacation homes experts</Badge>
              <Badge>Monthly service contracts</Badge>
              <Badge>Rapid response</Badge>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
              Premium Property Care for Florida Homes
            </h1>
            <p className="mt-4 text-slate-200 text-base sm:text-lg max-w-prose">
              From maintenance and HVAC to small remodeling, our certified team keeps your property in top shape—fast, reliable, and with the finest materials.
            </p>

            <div className="mt-8 flex gap-4">
              <a href="#contact" className="inline-flex items-center rounded-xl bg-alphaRed text-white px-5 py-3 font-semibold shadow hover:shadow-lg transition">
                Get a Free Quote
              </a>
              <a href="#services" className="inline-flex items-center rounded-xl border border-white/30 text-white px-5 py-3 font-semibold hover:bg-white/10 transition">
                Explore Services
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-white/10 to-white/0 border border-white/10 p-6">
              <div className="h-full w-full rounded-xl border border-white/10 flex items-center justify-center">
                <img src="/hero-logo.svg" alt="Alpha American Logo" className="h-28 sm:h-36" />
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 hidden sm:block">
              <div className="rounded-xl bg-white text-navy px-4 py-3 shadow-lg">
                <p className="text-xs">Orlando, Florida</p>
                <p className="font-semibold">+1 (321) 512-8965</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}