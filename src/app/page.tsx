"use client";

import { useState } from "react";
import { Menu, X, Check, ArrowRight, Phone, Mail, ChevronDown, ChevronUp, Shield, FileText, TrendingUp, Building, Users, Globe } from "lucide-react";

const services = [
  { icon: FileText, title: "Jahresabschluss & Bilanzierung", desc: "Erstellung von Jahresabschlüssen für GmbH, AG, KG und Einzelunternehmen nach HGB und IFRS." },
  { icon: FileText, title: "Steuer­erklärungen", desc: "Einkommensteuer, Körperschaftsteuer, Umsatzsteuer, Gewerbesteuer — vollständig und fristgerecht." },
  { icon: TrendingUp, title: "Unternehmens­beratung", desc: "Rechtsformwahl, Nachfolgeplanung, Unternehmenskauf und -verkauf — strategisch begleitet." },
  { icon: Building, title: "Lohnbuchhaltung", desc: "Monatliche Lohn- und Gehaltsabrechnungen, Meldewesen, Lohnsteuerjahresausgleich." },
  { icon: Shield, title: "Steuerliche Gestaltung", desc: "Legale Steueroptimierung für Selbstständige, Freiberufler und Kapitalgesellschaften." },
  { icon: Globe, title: "Internationales Steuerrecht", desc: "Doppelbesteuerungsabkommen, Verrechnungspreise, grenzüberschreitende Transaktionen." },
];

const team = [
  { name: "Dr. Klaus Mayer", title: "Steuerberater · Wirtschaftsprüfer", years: "Kanzleigründer · 25 Jahre Erfahrung", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80" },
  { name: "Andrea Partner", title: "Steuerberaterin", years: "15 Jahre Erfahrung · Fokus: Mittelstand", img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80" },
  { name: "Stefan Braun", title: "Steuerberater", years: "10 Jahre Erfahrung · Fokus: Internationales Recht", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" },
];

const facts = [
  { n: "25+", label: "Jahre Kanzleigeschichte" },
  { n: "350+", label: "Aktive Mandanten" },
  { n: "3", label: "Steuerberater im Team" },
  { n: "100%", label: "Digitale Buchhaltung" },
];

const clients = [
  "Freiberufler & Selbstständige",
  "GmbH & Kapitalgesellschaften",
  "Familienunternehmen",
  "Start-ups & Wachstumsunternehmen",
  "Immobilieninvestoren",
  "Internationale Unternehmen",
];

const process = [
  { n: "01", title: "Erstgespräch", body: "Kostenloses 30-Minuten-Gespräch — wir lernen uns kennen und klären Ihren Beratungsbedarf." },
  { n: "02", title: "Angebot", body: "Transparentes Angebot nach StBVV oder Pauschalhonorar — keine versteckten Kosten." },
  { n: "03", title: "Mandatsübernahme", body: "Wir übernehmen alle Unterlagen und koordinieren direkt mit Behörden und dem Finanzamt." },
  { n: "04", title: "Laufende Betreuung", body: "Regelmäßige Berichte, feste Ansprechpartner, schnelle Reaktionszeiten — immer an Ihrer Seite." },
];

const faqs = [
  { q: "Wie hoch sind Ihre Honorare?", a: "Unsere Honorare richten sich nach der Steuerberatervergütungsverordnung (StBVV) oder werden als transparente Pauschale vereinbart. Im Erstgespräch erhalten Sie eine unverbindliche Einschätzung." },
  { q: "Arbeiten Sie mit DATEV?", a: "Ja, wir arbeiten vollständig mit DATEV. Belege können digital über DATEV Unternehmen online eingereicht werden — papierlos und effizient." },
  { q: "Wie lange dauert die Erstellung eines Jahresabschlusses?", a: "Das hängt von der Vollständigkeit der Unterlagen ab. Bei rechtzeitiger Einreichung aller Belege erstellen wir Ihren Jahresabschluss in der Regel innerhalb von 4–6 Wochen." },
  { q: "Betreuen Sie auch Mandanten außerhalb Frankfurts?", a: "Ja. Dank digitaler Prozesse betreuen wir Mandanten bundesweit. Ein persönliches Treffen ist möglich, aber nicht zwingend erforderlich." },
];

export default function MayerPartnerPage() {
  const [nav, setNav] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FAFAF8", fontFamily: "'Georgia', 'Times New Roman', serif", color: "#1C1C1C" }}>

      {/* Nav */}
      <nav className="fixed top-0 w-full z-50" style={{ backgroundColor: "rgba(250,250,248,0.97)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(28,28,28,0.1)" }}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div>
            <p className="font-serif text-base tracking-wide font-semibold">Mayer & Partner</p>
            <p className="text-xs font-sans" style={{ color: "#8B7355", fontFamily: "sans-serif" }}>Steuerberatungsgesellschaft mbH</p>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-sans" style={{ fontFamily: "sans-serif", color: "#6B6B6B" }}>
            {["Leistungen", "Team", "Prozess", "Kontakt"].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-gray-900 transition-colors">{l}</a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <a href="#kontakt"
              className="hidden md:inline-flex items-center gap-2 text-white text-sm font-sans px-6 py-2.5"
              style={{ backgroundColor: "#1C3553", fontFamily: "sans-serif" }}>
              Erstgespräch vereinbaren
            </a>
            <button className="md:hidden p-2" onClick={() => setNav(true)}>
              <Menu className="w-5 h-5" style={{ color: "#6B6B6B" }} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile nav */}
      {nav && (
        <div className="fixed inset-0 z-50 flex flex-col" style={{ backgroundColor: "#FAFAF8" }}>
          <div className="flex items-center justify-between px-6 h-16" style={{ borderBottom: "1px solid rgba(28,28,28,0.1)" }}>
            <span className="font-serif font-semibold">Mayer & Partner</span>
            <button onClick={() => setNav(false)} className="p-2"><X className="w-5 h-5" /></button>
          </div>
          <div className="flex flex-col px-6 pt-8 gap-0">
            {["Leistungen", "Team", "Prozess", "Kontakt"].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setNav(false)}
                className="text-2xl py-5 border-b font-sans" style={{ borderColor: "rgba(28,28,28,0.08)", fontFamily: "sans-serif" }}>{l}</a>
            ))}
          </div>
          <div className="mt-auto px-6 pb-10">
            <a href="#kontakt" onClick={() => setNav(false)}
              className="flex items-center justify-center text-white font-sans h-12 w-full"
              style={{ backgroundColor: "#1C3553", fontFamily: "sans-serif" }}>
              Erstgespräch vereinbaren
            </a>
          </div>
        </div>
      )}

      {/* Hero */}
      <section className="pt-16">
        <div className="max-w-6xl mx-auto px-6 py-24 grid lg:grid-cols-5 gap-16 items-start">
          <div className="lg:col-span-3">
            <p className="text-xs font-sans tracking-widest uppercase mb-8" style={{ color: "#8B7355", fontFamily: "sans-serif" }}>
              Steuerberatung · Frankfurt am Main · Seit 1999
            </p>
            <h1 className="text-5xl leading-tight mb-6" style={{ fontWeight: 300 }}>
              Ihre Steuern.<br />
              In besten Händen.
            </h1>
            <p className="text-lg font-sans leading-relaxed mb-8" style={{ color: "#5A5A5A", fontFamily: "sans-serif", fontWeight: 300 }}>
              Seit 25 Jahren beraten wir Selbstständige, Unternehmen und Investoren in Frankfurt und bundesweit — persönlich, kompetent und vorausschauend.
            </p>
            <div className="space-y-3 mb-10">
              {["Feste Ansprechpartner — kein Call-Center", "Digitale Buchhaltung mit DATEV", "Reaktionszeit unter 24 Stunden", "Transparent: Festhonorar oder nach StBVV"].map((item) => (
                <div key={item} className="flex items-center gap-3 font-sans text-sm" style={{ fontFamily: "sans-serif", color: "#4A4A4A" }}>
                  <Check className="w-4 h-4 shrink-0" style={{ color: "#1C3553" }} />
                  {item}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="#kontakt"
                className="inline-flex items-center gap-2 text-white font-sans text-sm px-8 py-4"
                style={{ backgroundColor: "#1C3553", fontFamily: "sans-serif" }}>
                Kostenloses Erstgespräch <ArrowRight className="w-4 h-4" />
              </a>
              <a href="tel:+496912345678"
                className="inline-flex items-center gap-2 font-sans text-sm px-8 py-4 border"
                style={{ fontFamily: "sans-serif", borderColor: "rgba(28,28,28,0.2)", color: "#1C3553" }}>
                <Phone className="w-4 h-4" /> Anrufen
              </a>
            </div>
          </div>

          {/* Stats panel */}
          <div className="lg:col-span-2">
            <div className="border" style={{ borderColor: "rgba(28,28,28,0.12)" }}>
              <div className="p-8 border-b" style={{ borderColor: "rgba(28,28,28,0.08)", backgroundColor: "#1C3553" }}>
                <p className="text-xs font-sans tracking-widest uppercase mb-2 text-white/50" style={{ fontFamily: "sans-serif" }}>Kanzlei auf einen Blick</p>
                <p className="text-white font-serif text-xl" style={{ fontWeight: 300 }}>Mayer & Partner</p>
              </div>
              {facts.map((f, i) => (
                <div key={i} className="flex items-center justify-between px-8 py-5 border-b last:border-b-0" style={{ borderColor: "rgba(28,28,28,0.08)" }}>
                  <span className="text-sm font-sans" style={{ color: "#5A5A5A", fontFamily: "sans-serif" }}>{f.label}</span>
                  <span className="text-2xl font-serif" style={{ color: "#1C3553" }}>{f.n}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-6 border" style={{ borderColor: "rgba(28,28,28,0.12)", backgroundColor: "#F3EFE8" }}>
              <p className="text-xs font-sans tracking-widest uppercase mb-2" style={{ color: "#8B7355", fontFamily: "sans-serif" }}>Wir betreuen</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {clients.map((c) => (
                  <span key={c} className="text-xs font-sans px-3 py-1.5 border" style={{ fontFamily: "sans-serif", borderColor: "rgba(28,28,28,0.15)", color: "#3A3A3A" }}>{c}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="border-y" style={{ borderColor: "rgba(28,28,28,0.08)", backgroundColor: "#F3EFE8" }}>
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-wrap gap-8 items-center justify-between">
          <p className="font-serif text-lg" style={{ fontWeight: 300 }}>Ihr Partner für alle steuerlichen Fragen.</p>
          <a href="#kontakt" className="text-sm font-sans underline" style={{ fontFamily: "sans-serif", color: "#1C3553" }}>
            Jetzt Beratungsgespräch vereinbaren →
          </a>
        </div>
      </div>

      {/* Services */}
      <section id="leistungen" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p className="text-xs font-sans tracking-widest uppercase mb-3" style={{ color: "#8B7355", fontFamily: "sans-serif" }}>LEISTUNGEN</p>
            <h2 className="text-4xl" style={{ fontWeight: 300 }}>Was wir für Sie leisten</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-0 border-t border-l" style={{ borderColor: "rgba(28,28,28,0.1)" }}>
            {services.map((s, i) => (
              <div key={i} className="p-8 border-b border-r flex gap-6" style={{ borderColor: "rgba(28,28,28,0.1)" }}>
                <div className="w-10 h-10 flex items-center justify-center shrink-0 border" style={{ borderColor: "rgba(28,53,83,0.2)" }}>
                  <s.icon className="w-5 h-5" style={{ color: "#1C3553" }} />
                </div>
                <div>
                  <h3 className="font-serif text-lg mb-2" style={{ fontWeight: 400 }}>{s.title}</h3>
                  <p className="text-sm font-sans leading-relaxed" style={{ color: "#5A5A5A", fontFamily: "sans-serif" }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-24 px-6" style={{ backgroundColor: "#F3EFE8" }}>
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p className="text-xs font-sans tracking-widest uppercase mb-3" style={{ color: "#8B7355", fontFamily: "sans-serif" }}>IHR TEAM</p>
            <h2 className="text-4xl" style={{ fontWeight: 300 }}>Kompetenz, auf die Sie zählen können</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((m, i) => (
              <div key={i} className="bg-white border" style={{ borderColor: "rgba(28,28,28,0.1)" }}>
                <div className="overflow-hidden" style={{ aspectRatio: "4/3" }}>
                  <img src={m.img} alt={m.name} className="w-full h-full object-cover object-top" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-lg mb-1" style={{ fontWeight: 400 }}>{m.name}</h3>
                  <p className="text-xs font-sans font-semibold mb-1" style={{ color: "#1C3553", fontFamily: "sans-serif" }}>{m.title}</p>
                  <p className="text-xs font-sans" style={{ color: "#8B7355", fontFamily: "sans-serif" }}>{m.years}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="prozess" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-16 text-center">
            <p className="text-xs font-sans tracking-widest uppercase mb-3" style={{ color: "#8B7355", fontFamily: "sans-serif" }}>ABLAUF</p>
            <h2 className="text-4xl" style={{ fontWeight: 300 }}>So arbeiten wir zusammen</h2>
          </div>
          <div className="space-y-0">
            {process.map((s, i) => (
              <div key={i} className="flex gap-8 py-10 border-b" style={{ borderColor: "rgba(28,28,28,0.08)" }}>
                <span className="text-5xl font-serif shrink-0 w-16" style={{ color: "rgba(28,53,83,0.2)", fontWeight: 300 }}>{s.n}</span>
                <div className="pt-2">
                  <h3 className="font-serif text-xl mb-2" style={{ fontWeight: 400 }}>{s.title}</h3>
                  <p className="font-sans text-sm leading-relaxed" style={{ color: "#5A5A5A", fontFamily: "sans-serif" }}>{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6" style={{ backgroundColor: "#F3EFE8" }}>
        <div className="max-w-3xl mx-auto">
          <div className="mb-12">
            <p className="text-xs font-sans tracking-widest uppercase mb-3" style={{ color: "#8B7355", fontFamily: "sans-serif" }}>HÄUFIGE FRAGEN</p>
            <h2 className="text-3xl" style={{ fontWeight: 300 }}>Was Mandanten fragen</h2>
          </div>
          <div className="space-y-2">
            {faqs.map((f, i) => (
              <div key={i} className="border bg-white" style={{ borderColor: "rgba(28,28,28,0.1)" }}>
                <button className="w-full flex items-center justify-between p-6 text-left font-sans font-semibold text-sm" style={{ fontFamily: "sans-serif" }}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  {f.q}
                  {openFaq === i
                    ? <ChevronUp className="w-4 h-4 shrink-0" style={{ color: "#1C3553" }} />
                    : <ChevronDown className="w-4 h-4 shrink-0" style={{ color: "#8B7355" }} />}
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6 text-sm font-sans leading-relaxed" style={{ color: "#5A5A5A", fontFamily: "sans-serif" }}>{f.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Contact */}
      <section id="kontakt" className="py-24 px-6" style={{ backgroundColor: "#1C3553" }}>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="text-white">
            <p className="text-xs font-sans tracking-widest uppercase mb-4 text-white/40" style={{ fontFamily: "sans-serif" }}>KONTAKT</p>
            <h2 className="text-4xl mb-4" style={{ fontWeight: 300 }}>Kostenloses Erstgespräch</h2>
            <p className="font-sans text-white/60 leading-relaxed mb-8 text-sm" style={{ fontFamily: "sans-serif" }}>
              30 Minuten — kostenlos und unverbindlich. Wir lernen uns kennen und klären ob und wie wir Ihnen helfen können.
            </p>
            <div className="space-y-4">
              <a href="tel:+496912345678" className="flex items-center gap-3 text-white/80 hover:text-white transition-colors font-sans text-sm" style={{ fontFamily: "sans-serif" }}>
                <Phone className="w-4 h-4" /> +49 69 123 456 78
              </a>
              <a href="mailto:info@mayer-partner-stb.de" className="flex items-center gap-3 text-white/80 hover:text-white transition-colors font-sans text-sm" style={{ fontFamily: "sans-serif" }}>
                <Mail className="w-4 h-4" /> info@mayer-partner-stb.de
              </a>
            </div>
          </div>
          <div className="border border-white/10 p-8 bg-white/5">
            <p className="text-white font-serif text-xl mb-6" style={{ fontWeight: 300 }}>Wann darf ich Sie zurückrufen?</p>
            <div className="space-y-3">
              <input type="text" placeholder="Ihr Name" className="w-full bg-white/10 border border-white/15 text-white placeholder-white/30 px-4 py-3 text-sm font-sans outline-none focus:border-white/40 transition-colors" style={{ fontFamily: "sans-serif" }} />
              <input type="tel" placeholder="Telefonnummer" className="w-full bg-white/10 border border-white/15 text-white placeholder-white/30 px-4 py-3 text-sm font-sans outline-none focus:border-white/40 transition-colors" style={{ fontFamily: "sans-serif" }} />
              <select className="w-full bg-white/10 border border-white/15 text-white/60 px-4 py-3 text-sm font-sans outline-none focus:border-white/40 transition-colors" style={{ fontFamily: "sans-serif" }}>
                <option>Ich bin... (Selbstständig / GmbH / Privatperson)</option>
                <option>Selbstständig / Freiberufler</option>
                <option>GmbH / Kapitalgesellschaft</option>
                <option>Privatperson</option>
              </select>
              <textarea placeholder="Ihr Anliegen (optional)" rows={3} className="w-full bg-white/10 border border-white/15 text-white placeholder-white/30 px-4 py-3 text-sm font-sans outline-none focus:border-white/40 transition-colors resize-none" style={{ fontFamily: "sans-serif" }} />
              <button className="w-full py-4 text-sm font-sans font-semibold" style={{ backgroundColor: "#C9A88A", color: "#1C1C1C", fontFamily: "sans-serif" }}>
                Rückruf anfragen
              </button>
            </div>
            <p className="text-white/30 text-xs font-sans mt-3" style={{ fontFamily: "sans-serif" }}>
              Ihre Daten sind sicher. Wir melden uns innerhalb von 24 Stunden.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t" style={{ borderColor: "rgba(28,28,28,0.1)", backgroundColor: "#FAFAF8" }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-8">
          <div>
            <p className="font-serif text-base mb-1 font-semibold">Mayer & Partner</p>
            <p className="text-sm font-sans" style={{ color: "#8B7355", fontFamily: "sans-serif" }}>Steuerberatungsgesellschaft mbH</p>
            <p className="text-sm font-sans" style={{ color: "#8B7355", fontFamily: "sans-serif" }}>Bockenheimer Landstr. 24, 60323 Frankfurt</p>
          </div>
          <div className="flex gap-8 text-sm font-sans" style={{ fontFamily: "sans-serif", color: "#8B7355" }}>
            {["Impressum", "Datenschutz", "AGB"].map((l) => (
              <a key={l} href="#" className="hover:opacity-60 transition-opacity">{l}</a>
            ))}
          </div>
          <p className="text-sm font-sans" style={{ color: "#BBBBBB", fontFamily: "sans-serif" }}>© 2026 Mayer & Partner StBG mbH</p>
        </div>
      </footer>
    </div>
  );
}
