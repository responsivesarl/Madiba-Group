"use client";

import "swiper/css";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import type { Testimonial } from "@/lib/types";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeInUp } from "@/components/ui/FadeInUp";

const SAMPLE: Testimonial[] = [
  {
    id: "t1",
    client_name: "Jean-Pierre Abomo",
    client_role: "Entrepreneur, Douala",
    client_photo: "",
    content:
      "Madiba Group a su transformer mon rêve en réalité. Un professionnalisme et une transparence exemplaires tout au long du projet. Je recommande vivement leurs services.",
    rating: 5,
    project_id: null,
    active: true,
  },
  {
    id: "t2",
    client_name: "Marie-Claire Nkolo",
    client_role: "Médecin, Bonanjo",
    client_photo: "",
    content:
      "L'acquisition de mon terrain s'est faite en toute sérénité grâce à l'équipe Madiba Group. Un suivi impeccable et des conseils vraiment avisés.",
    rating: 5,
    project_id: null,
    active: true,
  },
  {
    id: "t3",
    client_name: "Paul Essomba",
    client_role: "Directeur Commercial",
    client_photo: "",
    content:
      "Trois ans après notre premier investissement avec Madiba Group, nous sommes toujours aussi satisfaits. La qualité est au rendez-vous à chaque livraison.",
    rating: 5,
    project_id: null,
    active: true,
  },
];

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div className="bg-cream p-8 h-full flex flex-col">
      {/* Stars */}
      <div className="flex gap-1 mb-5" aria-label={`Note : ${t.rating}/5`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={13}
            className={i < t.rating ? "text-gold fill-gold" : "text-gray-200 fill-gray-200"}
          />
        ))}
      </div>

      <Quote size={28} className="text-gold/20 mb-4 shrink-0" />

      <p className="text-gray-600 text-sm leading-relaxed mb-6 italic flex-1">
        &ldquo;{t.content}&rdquo;
      </p>

      <div className="flex items-center gap-3 border-t border-gray-200 pt-5 mt-auto">
        {t.client_photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={t.client_photo}
            alt={t.client_name}
            className="w-10 h-10 rounded-full object-cover"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold font-cormorant font-bold text-lg shrink-0">
            {t.client_name.charAt(0)}
          </div>
        )}
        <div>
          <p className="font-semibold text-navy text-sm">{t.client_name}</p>
          <p className="text-gray-400 text-xs">{t.client_role}</p>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const data = testimonials.length > 0 ? testimonials : SAMPLE;
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="bg-white py-20 lg:py-28 overflow-hidden" aria-labelledby="testimonials-title">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeInUp>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <SectionHeader
              title="Ils nous font confiance"
              subtitle="Les témoignages de nos clients sont notre meilleure récompense."
              align="left"
              className="mb-0"
            />
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Témoignage précédent"
                className="w-10 h-10 border border-gray-200 text-gray-400 hover:border-gold hover:text-gold flex items-center justify-center transition-all duration-200"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Témoignage suivant"
                className="w-10 h-10 border border-gray-200 text-gray-400 hover:border-gold hover:text-gold flex items-center justify-center transition-all duration-200"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </FadeInUp>

        <Swiper
          modules={[A11y, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          loop={data.length >= 3}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          a11y={{ enabled: true }}
          onSwiper={(s) => { swiperRef.current = s; }}
          breakpoints={{ 768: { slidesPerView: 2 } }}
        >
          {data.map((t) => (
            <SwiperSlide key={t.id} className="!h-auto">
              <TestimonialCard t={t} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
