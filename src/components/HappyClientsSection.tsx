import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

interface HappyClientLogo {
  id: string;
  src: string;
  alt: string;
}

const HAPPY_CLIENT_LOGOS: HappyClientLogo[] = [
  {
    id: 'client-1',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1795944120/01d0f989-d9d0-42ba-ad64-7186bd4256c6.png',
    alt: 'Sevenpro Entertainment Happy Client Partner 1',
  },
  {
    id: 'client-2',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1795944128/2ca6a6c1-0589-4d2f-b3cc-27ec17fdb349.png',
    alt: 'Sevenpro Entertainment Happy Client Partner 2',
  },
  {
    id: 'client-3',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1795944137/9213ec60-1446-478b-bdf9-32b959ca2be6.png',
    alt: 'Sevenpro Entertainment Happy Client Partner 3',
  },
  {
    id: 'client-4',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1795944140/03cb42de-41fa-4f63-adfe-ed3fe7ce6202.png',
    alt: 'Sevenpro Entertainment Happy Client Partner 4',
  },
  {
    id: 'client-5',
    src: 'https://res.cloudinary.com/y1nkin5g/image/upload/v1795944192/1d6bf718-9583-4224-a6db-46db964e35cc.png',
    alt: 'Sevenpro Entertainment Happy Client Partner 5',
  },
];

// Two sets per half guarantee seamless looping even on wide 1440px+ viewports
const MARQUEE_HALF = [...HAPPY_CLIENT_LOGOS, ...HAPPY_CLIENT_LOGOS];
const MARQUEE_TRACK = [...MARQUEE_HALF, ...MARQUEE_HALF];

export const HappyClientsSection: React.FC = () => {
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});

  return (
    <section
      aria-label="Our Happy Client"
      className="bg-white text-neutral-900 border-t border-neutral-200 py-4 md:py-5"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-3">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#8F6D13] uppercase">
              Trusted Partners
            </span>
            <span aria-hidden="true" className="text-neutral-300">
              ·
            </span>
            <h2 className="font-display text-lg sm:text-xl font-semibold tracking-tight text-neutral-950">
              Our Happy Client
            </h2>
          </div>

          <p className="text-xs sm:text-[13px] text-neutral-600">
            <span className="font-semibold text-neutral-900">Ribuan klien</span> dari perusahaan,
            hotel, resor, dan penyelenggara acara telah bekerja sama bersama kami.
          </p>
        </div>

        <div className="marquee-wrapper relative overflow-hidden">
          {/* Subtle edge fade masks on white canvas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-14 bg-gradient-to-r from-white to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-14 bg-gradient-to-l from-white to-transparent"
          />

          <div className="animate-client-marquee items-center gap-3 sm:gap-4">
            {MARQUEE_TRACK.map((client, idx) => {
              const hasFailed = Boolean(failedLogos[client.id]);
              const isDuplicate = idx >= HAPPY_CLIENT_LOGOS.length;

              return (
                <div
                  key={`${client.id}-${idx}`}
                  aria-hidden={isDuplicate ? true : undefined}
                  className="w-32 sm:w-40 h-16 sm:h-[72px] shrink-0 bg-white border border-neutral-200 hover:border-[#C59B27] transition-colors duration-200 px-3 py-2 flex items-center justify-center"
                >
                  {!hasFailed ? (
                    <img
                      src={client.src}
                      alt={isDuplicate ? '' : client.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedLogos((prev) => ({ ...prev, [client.id]: true }))
                      }
                      className="max-h-[46px] max-w-[96px] sm:max-h-[54px] sm:max-w-[116px] w-auto h-auto object-contain"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-neutral-500 text-center">
                      <Building2 className="h-4 w-4 text-[#8F6D13] mb-0.5" />
                      <span className="text-[10px] font-medium">Client Partner</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
