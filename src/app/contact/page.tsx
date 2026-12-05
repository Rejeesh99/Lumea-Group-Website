import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { Mail, Phone, MapPin, MessageSquare, Clock, Instagram, Youtube, Linkedin, Facebook, Globe2 } from 'lucide-react';
import { CONTACT_INFO } from '@/data/brands';
import { ContactForm } from '@/components/ui/ContactForm';

export const metadata: Metadata = {
  title: 'Contact LUMEA Group — Kochi, Kerala, India',
  description: 'Get in touch with LUMEA Group, SRB Elevates Private Limited, headquartered in Kochi, Kerala, India.',
};

export default function ContactPage() {
  return (
    <main className="bg-jet px-4 py-16 text-silver sm:px-6 md:py-24">
      <div className="mx-auto max-w-7xl space-y-14">
        <header className="mx-auto max-w-3xl space-y-4 text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cerulean">Get in touch</span>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">LUMEA Group</h1>
          <p className="text-lg font-semibold text-cerulean">Elevate Your Future</p>
          <p className="text-base leading-relaxed text-slate-300">Have a question, an idea or an opportunity to discuss? Connect with our team in Kochi, Kerala, India.</p>
        </header>

        <div className="grid gap-8 lg:grid-cols-12">
          <section className="space-y-5 lg:col-span-4">
            <div className="space-y-5 rounded-3xl border border-graphite bg-charcoal p-7 shadow-glass">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-cerulean">Company</p>
                <h2 className="mt-2 text-xl font-bold text-white">SRB Elevates Private Limited</h2>
                <p className="mt-1 text-sm text-slate-300">{CONTACT_INFO.location}</p>
              </div>
              <div className="space-y-4 border-t border-graphite pt-5 text-sm">
                <div className="flex items-start gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-cerulean" /><div><strong className="block text-white">Location</strong><span>{CONTACT_INFO.location}</span></div></div>
                <div className="flex items-start gap-3"><Mail className="mt-0.5 h-5 w-5 shrink-0 text-cerulean" /><div><strong className="block text-white">Email</strong><a className="text-cerulean hover:underline" href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a></div></div>
                <div className="flex items-start gap-3"><Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-cerulean" /><div><strong className="block text-white">Website</strong><a className="text-cerulean hover:underline" href={CONTACT_INFO.website} target="_blank" rel="noreferrer">www.lumeagroup.in</a></div></div>
                <div className="flex items-start gap-3"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-cerulean" /><div><strong className="block text-white">Phone</strong><a className="text-white hover:text-cerulean" href={`tel:${CONTACT_INFO.phone}`}>{CONTACT_INFO.phone}</a></div></div>
                <div className="flex items-start gap-3"><MessageSquare className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" /><div><strong className="block text-white">WhatsApp</strong><a className="text-emerald-400 hover:underline" href="https://wa.me/919037998981" target="_blank" rel="noreferrer">90379 98981</a></div></div>
              </div>
            </div>

            <div className="rounded-3xl border border-graphite bg-charcoal/60 p-7">
              <h2 className="text-lg font-bold text-white">Follow Us</h2>
              <div className="mt-4 space-y-3 text-sm">
                <a href="https://www.instagram.com/lumea_study/" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-slate-300 transition hover:text-cerulean"><Instagram className="h-4 w-4" /> Instagram <span className="text-silver/60">@lumea_study</span></a>
                <a href="https://www.youtube.com/@lumea_study" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-slate-300 transition hover:text-cerulean"><Youtube className="h-4 w-4" /> YouTube <span className="text-silver/60">@lumea_study</span></a>
                <div className="flex items-center gap-3 text-slate-300"><Linkedin className="h-4 w-4" /> LinkedIn <span className="text-silver/60">Lumea by SRBELEVATE Pvt. Ltd.</span></div>
                <div className="flex items-center gap-3 text-slate-300"><Facebook className="h-4 w-4" /> Facebook <span className="text-silver/60">Lumea</span></div>
              </div>
              <p className="mt-5 text-xs leading-relaxed text-silver/70">Find LUMEA Group updates, learning initiatives and product news on our social channels.</p>
            </div>
          </section>

          <section className="lg:col-span-8">
            <Suspense fallback={<div className="rounded-3xl border border-graphite bg-charcoal p-12 text-center text-silver">Loading contact form...</div>}>
              <ContactForm />
            </Suspense>
          </section>
        </div>
      </div>
    </main>
  );
}
