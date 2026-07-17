import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, FileText } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { FadeInUp } from "@/components/ui/FadeInUp";
import { ContactForm } from "./_components/ContactForm";
import { getWhatsAppLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez Madiba Group SARL à Douala — formulaire, téléphone, WhatsApp et localisation.",
};

// ─── Contact info ─────────────────────────────────────────────────────────────

const PHONES = [
  { label: "Mobile 1", number: "+237 650 606 478", href: "tel:+237650606478" },
  { label: "Mobile 2", number: "+237 674 939 454", href: "tel:+237674939454" },
  { label: "Mobile 3", number: "+237 686 183 777", href: "tel:+237686183777" },
];

const HOURS = [
  { day: "Lundi – Vendredi", time: "08h30 – 17h45" },
  { day: "Samedi", time: "Fermé" },
  { day: "Dimanche", time: "Fermé" },
];

const MAPS_URL =
  "https://maps.google.com/maps?q=4.0851,9.7347&output=embed&z=16";

const WHATSAPP_MSG =
  "Bonjour, je souhaite obtenir des informations sur les services de Madiba Group. Merci.";

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contactez-Nous"
        subtitle="Notre équipe est disponible pour répondre à toutes vos questions et vous accompagner dans votre projet."
        breadcrumbs={[
          { label: "Accueil", href: "/" },
          { label: "Contact" },
        ]}
        image="/images/hero-3.jpg"
      />

      {/* Two-column section */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">

            {/* ── Left: Form ─────────────────────────────────────── */}
            <div className="lg:col-span-3">
              <FadeInUp>
                <div>
                  <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">
                    Formulaire de contact
                  </p>
                  <h2 className="font-cormorant text-4xl font-bold text-navy mb-2 leading-tight">
                    Parlons de votre projet
                  </h2>
                  <div className="h-0.5 w-12 bg-gold mb-8" />
                  <ContactForm />
                </div>
              </FadeInUp>
            </div>

            {/* ── Right: Info ─────────────────────────────────────── */}
            <aside className="lg:col-span-2">
              <FadeInUp delay={0.1}>
                <div className="space-y-6">

                  {/* Address */}
                  <div className="flex items-start gap-4 border border-gray-100 p-5">
                    <div className="w-10 h-10 bg-gold/10 flex items-center justify-center text-gold shrink-0">
                      <MapPin size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-medium text-navy text-sm mb-1">Adresse</p>
                      <address className="text-gray-500 text-sm not-italic leading-relaxed">
                        Rue des Écoles, Sable Bonamoussadi<br />
                        Douala, Cameroun
                      </address>
                    </div>
                  </div>

                  {/* Phones */}
                  <div className="flex items-start gap-4 border border-gray-100 p-5">
                    <div className="w-10 h-10 bg-gold/10 flex items-center justify-center text-gold shrink-0">
                      <Phone size={18} aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-navy text-sm mb-3">Téléphone</p>
                      <ul className="space-y-2">
                        {PHONES.map(({ label, number, href }) => (
                          <li key={href} className="flex items-center justify-between text-sm">
                            <span className="text-gray-400">{label}</span>
                            <a
                              href={href}
                              className="text-navy hover:text-gold transition-colors font-medium"
                            >
                              {number}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4 border border-gray-100 p-5">
                    <div className="w-10 h-10 bg-gold/10 flex items-center justify-center text-gold shrink-0">
                      <Mail size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-medium text-navy text-sm mb-1">Email</p>
                      <a
                        href="mailto:contact@madiba-group.com"
                        className="text-gold hover:text-gold-dark text-sm transition-colors"
                      >
                        contact@madiba-group.com
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp CTA */}
                  <a
                    href={getWhatsAppLink(WHATSAPP_MSG)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1fb959] text-white font-medium px-6 py-4 w-full transition-colors duration-200"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="w-5 h-5 fill-current shrink-0"
                      aria-hidden="true"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Discuter sur WhatsApp Business
                  </a>

                  {/* Hours */}
                  <div className="flex items-start gap-4 border border-gray-100 p-5">
                    <div className="w-10 h-10 bg-gold/10 flex items-center justify-center text-gold shrink-0">
                      <Clock size={18} aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-navy text-sm mb-3">Heures d&apos;ouverture</p>
                      <ul className="space-y-1.5">
                        {HOURS.map(({ day, time }) => (
                          <li key={day} className="flex justify-between text-sm">
                            <span className="text-gray-400">{day}</span>
                            <span
                              className={`font-medium ${
                                time === "Fermé" ? "text-red-400" : "text-navy"
                              }`}
                            >
                              {time}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* RCCM / NIU */}
                  <div className="flex items-start gap-4 border border-gray-100 p-5">
                    <div className="w-10 h-10 bg-gold/10 flex items-center justify-center text-gold shrink-0">
                      <FileText size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-medium text-navy text-sm mb-2">Informations légales</p>
                      <dl className="space-y-1">
                        <div className="flex gap-3 text-sm">
                          <dt className="text-gray-400 w-14 shrink-0">RCCM</dt>
                          <dd className="text-navy font-mono text-xs">RC / DLN / 2023 / B</dd>
                        </div>
                        <div className="flex gap-3 text-sm">
                          <dt className="text-gray-400 w-14 shrink-0">NIU</dt>
                          <dd className="text-navy font-mono text-xs">M112316257378H</dd>
                        </div>
                        <div className="flex gap-3 text-sm">
                          <dt className="text-gray-400 w-14 shrink-0">Capital</dt>
                          <dd className="text-gold font-medium text-xs">10 000 000 FCFA</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </div>
              </FadeInUp>
            </aside>
          </div>
        </div>
      </section>

      {/* Full-width Maps */}
      <section aria-label="Notre localisation">
        <div className="relative w-full h-[450px] bg-cream">
          <iframe
            src={MAPS_URL}
            title="Localisation Madiba Group — Bonamoussadi, Douala"
            className="absolute inset-0 w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <div className="bg-navy py-4">
          <div className="container mx-auto px-4 lg:px-8">
            <p className="text-white/60 text-sm flex items-center gap-2">
              <MapPin size={13} className="text-gold shrink-0" aria-hidden="true" />
              Rue des Écoles, Sable Bonamoussadi, Douala, Cameroun
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
