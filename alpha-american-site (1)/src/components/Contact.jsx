import React, { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [status, setStatus] = useState({ sending: false, sent: false, error: '' })

  // Default: use FormSubmit (works without creating an account).
  const action = "https://formsubmit.co/contact@alphaamericancorp.com"

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = (e) => {
    // Let the browser submit to FormSubmit endpoint.
    setStatus({ sending: true, sent: false, error: '' })
  }

  return (
    <section id="contact" className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy">Contact</h2>
            <p className="text-slate-600 mt-2 max-w-prose">
              Tell us about your property. We’ll respond quickly with next steps and a free quote.
            </p>

            <div className="mt-6 space-y-2 text-sm">
              <p><span className="font-semibold">Phone:</span> <a href="tel:+13215128965" className="text-alphaRed">+1 (321) 512-8965</a></p>
              <p><span className="font-semibold">Email:</span> <a href="mailto:contact@alphaamericancorp.com" className="text-alphaRed">contact@alphaamericancorp.com</a></p>
              <p><span className="font-semibold">Location:</span> Orlando, Florida</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 p-6 bg-slate-50">
            <form
              method="POST"
              action={action}
              onSubmit={onSubmit}
              className="grid gap-4"
            >
              {/* FormSubmit options */}
              <input type="hidden" name="_subject" value="New Quote Request - Alpha American" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />

              <div>
                <label className="block text-sm font-medium text-slate-700">Full name</label>
                <input
                  name="name"
                  required
                  value={form.name}
                  onChange={onChange}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-alphaRed"
                  placeholder="Your name"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={onChange}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-alphaRed"
                    placeholder="you@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Phone</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-alphaRed"
                    placeholder="+1 (321) 512-8965"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Message</label>
                <textarea
                  name="message"
                  required
                  rows="4"
                  value={form.message}
                  onChange={onChange}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-alphaRed"
                  placeholder="Tell us what you need help with"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-xl bg-alphaRed text-white px-5 py-3 font-semibold shadow hover:shadow-lg transition disabled:opacity-60"
                disabled={status.sending}
              >
                {status.sending ? 'Sending...' : 'Send message'}
              </button>

              {status.error && <p className="text-sm text-red-600">{status.error}</p>}
            </form>

            <p className="mt-3 text-xs text-slate-500">
              Tip: Replace FormSubmit with EmailJS later if you prefer. Works on Vercel without server code.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}