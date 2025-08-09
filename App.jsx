import React, { useState } from "react";
import { Check, Home, Shield, Users, FileText, Wallet, ArrowRight, Sparkles, Mail, Phone, MapPin } from "lucide-react";

export default function App(){
  const [openDemo, setOpenDemo] = useState(false);
  return (
    <div className="min-h-screen bg-brand-50 text-brand-950">
      <div className="w-full bg-gradient-to-r from-brand-700 to-brand-500 text-white text-center text-sm py-2">
        Co-own smarter. Make homeownership possible—together.
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-30 backdrop-blur bg-white/70 border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="relative h-9 w-9 rounded-full grid place-items-center bg-white border border-brand-200 shadow-soft overflow-hidden">
              <img src="/logo.png" onError={(e)=>{e.currentTarget.style.display='none'}} alt="EquiHome" className="h-full w-full object-cover"/>
              <span className="absolute inset-0 grid place-items-center font-semibold text-white" style={{textShadow:"0 1px 2px rgba(0,0,0,.15)"}}>E:</span>
            </div>
            <span className="font-semibold tracking-tight text-lg">equihome</span>
          </div>
          <nav className="hidden md:flex items-center gap-7 text-sm">
            <a href="#how" className="hover:text-brand-700">How it works</a>
            <a href="#benefits" className="hover:text-brand-700">Benefits</a>
            <a href="#legal" className="hover:text-brand-700">Legal</a>
            <a href="#faq" className="hover:text-brand-700">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <button className="hidden sm:inline-flex px-4 py-2 rounded-xl hover:bg-brand-100" onClick={()=>document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}>Contact</button>
            <button className="px-4 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white" onClick={()=>setOpenDemo(true)}>Book a demo</button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute -top-28 -right-24 h-72 w-72 rounded-full bg-gradient-to-br from-brand-700 to-brand-500 blur-3xl opacity-20"/>
        <div className="absolute top-32 -left-24 h-80 w-80 rounded-full bg-gradient-to-br from-brand-700 to-brand-500 blur-3xl opacity-10"/>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
              Make <span className="text-brand-700">homeownership</span> possible through <span className="whitespace-nowrap">co‑ownership</span>
            </h1>
            <p className="mt-5 text-lg text-slate-600 max-w-xl">
              EquiHome helps friends and family buy property together with clear agreements, transparent payments, and tools that keep relationships—and finances—healthy.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button className="px-4 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white flex items-center" onClick={()=>setOpenDemo(true)}>
                Get started <ArrowRight className="ml-2 h-4 w-4"/>
              </button>
              <button className="px-4 py-2 rounded-xl ring-1 ring-brand-700/30 hover:bg-brand-100" onClick={()=>document.getElementById('how')?.scrollIntoView({behavior:'smooth'})}>See how it works</button>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm text-slate-500">
              <div className="flex items-center gap-2"><Shield className="h-4 w-4"/> Lawyer‑vetted templates</div>
              <div className="flex items-center gap-2"><Users className="h-4 w-4"/> Fair, flexible splits</div>
              <div className="flex items-center gap-2"><Wallet className="h-4 w-4"/> Payment automation</div>
            </div>
          </div>
          <div>
            <div className="relative rounded-2xl border bg-white shadow-soft p-6">
              <div className="absolute -top-4 -left-4 bg-white rounded-full p-3 shadow-soft"><Sparkles className="h-5 w-5 text-brand-700"/></div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <FeatureCard icon={<Home className='h-4 w-4'/>} title='Find co‑buyers' desc='Match with trusted partners and align on goals.'/>
                <FeatureCard icon={<FileText className='h-4 w-4'/>} title='Draft agreement' desc='Use our guided co‑ownership contract.'/>
                <FeatureCard icon={<Wallet className='h-4 w-4'/>} title='Track equity' desc='Live dashboards for contributions & shares.'/>
                <FeatureCard icon={<Shield className='h-4 w-4'/>} title='Protect relationships' desc='Clear rules for exits, buyouts & disputes.'/>
              </div>
              <div className="mt-5 rounded-xl bg-brand-100 p-4 text-sm">
                "EquiHome made splitting costs and responsibilities a non‑issue. We focused on building a home, not spreadsheets." — A real user
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-16 md:py-24 bg-white border-t">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold">How it works</h2>
            <p className="mt-2 text-slate-600">Simple steps, built‑in guardrails.</p>
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <div key={i} className="h-full rounded-2xl border p-6 bg-white">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-9 w-9 rounded-full bg-brand-200 text-brand-700 grid place-items-center font-semibold">{i+1}</div>
                  <div className="text-base font-medium">{s.title}</div>
                </div>
                <div className="text-sm text-slate-600">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-3xl font-semibold">Why EquiHome</h2>
              <p className="mt-2 text-slate-600">Professional structure without the lawyer‑sized price tag.</p>
              <ul className="mt-6 space-y-3">
                {benefits.map((b, i)=> (
                  <li key={i} className="flex gap-3">
                    <Check className="h-5 w-5 text-brand-700 mt-0.5"/>
                    <div>
                      <div className="font-medium">{b.title}</div>
                      <div className="text-slate-600 text-sm">{b.desc}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border shadow-soft p-6 bg-white">
              <div className="text-lg font-semibold mb-4">Common scenarios</div>
              <Tabs />
            </div>
          </div>
        </div>
      </section>

      {/* Legal */}
      <section id="legal" className="py-16 md:py-24 bg-white border-t">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-semibold">Legal clarity, built‑in</h2>
              <p className="mt-3 text-slate-600">Our framework covers contributions, decision‑making, exits, and dispute resolution. Export a clean agreement to share with your lawyer or lender.</p>
              <div className="mt-6 grid sm:grid-cols-2 gap-4 text-sm">
                {legalPoints.map((p,i)=> (
                  <div key={i} className="rounded-xl border p-4 bg-white">
                    <div className="font-medium mb-1">{p.title}</div>
                    <div className="text-slate-600">{p.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border bg-brand-100 p-6">
              <div className="text-sm text-slate-700">
                <div className="font-medium mb-2">Template preview</div>
                <div className="rounded-lg bg-white p-4 border text-xs leading-6">
                  <p className="font-semibold">EquiHome Co‑Ownership Agreement (Excerpt)</p>
                  <p>Section 2.2 Mortgage Contributions — obligations paid in agreed proportions; automated reminders & ledger included.</p>
                  <p>Section 3.2 Occupancy Rights — leasing to third parties requires written consent of all co‑owners.</p>
                  <p>Section 7 Exit & Buyout — fair valuation formula and timelines to keep relationships whole.</p>
                </div>
              </div>
              <div className="mt-4 flex gap-3">
                <button className="px-4 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white">Download sample</button>
                <button className="px-4 py-2 rounded-xl border">View all clauses</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl overflow-hidden relative">
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-700 to-brand-500"/>
            <div className="absolute -top-12 -left-16 h-48 w-48 rounded-full bg-white/10 blur-2xl"/>
            <div className="p-8 md:p-12 text-white grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-semibold">Ready to co‑own with confidence?</h3>
                <p className="mt-2 text-white/90">Book a 15‑minute walkthrough. We'll map your scenario and share best‑practice terms.</p>
              </div>
              <div className="flex md:justify-end">
                <button className="px-4 py-2 rounded-xl bg-white text-brand-700 hover:bg-brand-100" onClick={()=>setOpenDemo(true)}>Book a demo</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 md:py-24 bg-white border-t">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-3xl font-semibold">Contact us</h2>
              <p className="mt-2 text-slate-600">Tell us a little about your goals. We'll reply within one business day.</p>
              <div className="mt-6 space-y-3 text-slate-600 text-sm">
                <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-brand-700"/> hello@equihome.co</p>
                <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-brand-700"/> (000) 000‑0000</p>
                <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-brand-700"/> Toronto, Canada</p>
              </div>
            </div>
            <div className="rounded-2xl border shadow-soft p-6 bg-white">
              <div className="text-lg font-semibold mb-4">Send a message</div>
              <form className="space-y-4" onSubmit={(e)=>{e.preventDefault(); alert('Thanks! We’ll be in touch.')}}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input className="px-3 py-2 rounded-lg border" placeholder="Full name" required />
                  <input className="px-3 py-2 rounded-lg border" type="email" placeholder="Email" required />
                </div>
                <input className="px-3 py-2 rounded-lg border w-full" placeholder="Subject" />
                <textarea className="px-3 py-2 rounded-lg border w-full" rows="5" placeholder="How can we help?" required />
                <button className="px-4 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white w-full">Send</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 text-sm text-slate-600">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-brand-700 grid place-items-center text-white font-semibold">E:</div>
              <span className="font-medium">equihome</span>
            </div>
            <div className="flex gap-6">
              <a href="#how" className="hover:text-brand-700">How it works</a>
              <a href="#benefits" className="hover:text-brand-700">Benefits</a>
              <a href="#legal" className="hover:text-brand-700">Legal</a>
              <a href="#contact" className="hover:text-brand-700">Contact</a>
            </div>
          </div>
          <div className="mt-6 text-xs text-slate-500">© {new Date().getFullYear()} EquiHome. All rights reserved.</div>
        </div>
      </footer>

      {/* Demo modal */}
      {openDemo && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={()=>setOpenDemo(false)}>
          <div className="w-full max-w-lg" onClick={(e)=>e.stopPropagation()}>
            <div className="rounded-2xl border bg-white p-6">
              <div className="text-lg font-semibold mb-4">Book a 15‑min demo</div>
              <form className="space-y-4" onSubmit={(e)=>{e.preventDefault(); setOpenDemo(false); alert('Booked! Check your email for confirmation.')}}>
                <input className="px-3 py-2 rounded-lg border w-full" placeholder="Name" required />
                <input className="px-3 py-2 rounded-lg border w-full" type="email" placeholder="Work email" required />
                <input className="px-3 py-2 rounded-lg border w-full" placeholder="Preferred date/time" />
                <div className="grid grid-cols-2 gap-3">
                  <button className="px-4 py-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white">Book now</button>
                  <button type="button" className="px-4 py-2 rounded-xl border" onClick={()=>setOpenDemo(false)}>Close</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FeatureCard({icon, title, desc}){
  return (
    <div className="rounded-xl border p-4 bg-white/70">
      <div className="flex items-center gap-2 font-medium">
        <span className="text-brand-700">{icon}</span>
        {title}
      </div>
      <p className="text-slate-600 text-sm mt-1">{desc}</p>
    </div>
  );
}

const steps = [
  {title:"Create your co‑ownership plan", desc:"Choose owners, set contribution percentages, define roles, and align on an exit approach."},
  {title:"Generate a clear agreement", desc:"Guided terms cover payments, maintenance, decision‑making, leasing, buyouts and dispute resolution."},
  {title:"Automate & track", desc:"Share a dashboard, schedule reminders, and maintain a clean ledger of equity and expenses."},
];

const benefits = [
  {title:"Clarity from day one", desc:"No awkward money talks—let the framework do the heavy lifting."},
  {title:"Professional but friendly", desc:"Language designed to protect relationships while staying enforceable."},
  {title:"Bank & lawyer ready", desc:"Export your agreement and ledgers for smooth financing and legal review."},
  {title:"Flexible structures", desc:"Change contributions or occupants as life evolves—without chaos."},
];

const useCases = {
  friends:[
    "Two friends buy a starter condo with 60/40 equity.",
    "Agree on quiet hours, guest policy, and shared items.",
    "Clear 2‑year buyout window at fair market value.",
  ],
  family:[
    "Parents help adult child with down payment and equity.",
    "Basement unit leased with revenue split.",
    "Maintenance responsibilities and budget caps defined.",
  ],
  investors:[
    "Three investors co‑purchase a duplex.",
    "Leasing decisions require unanimous consent.",
    "Quarterly distributions with reserve fund rules.",
  ],
};

function Tabs(){
  const [tab, setTab] = React.useState("friends");
  return (
    <div>
      <div className="grid grid-cols-3 rounded-xl overflow-hidden border">
        {["friends","family","investors"].map(k => (
          <button key={k} onClick={()=>setTab(k)}
            className={"px-3 py-2 text-sm " + (tab===k ? "bg-brand-100 text-brand-700" : "hover:bg-gray-50")}>
            {k[0].toUpperCase()+k.slice(1)}
          </button>
        ))}
      </div>
      <div className="mt-4">
        <ul className="space-y-2 text-sm text-slate-600">
          {useCases[tab].map((t,i)=>(<li key={i} className="list-disc list-inside">{t}</li>))}
        </ul>
      </div>
    </div>
  );
}
