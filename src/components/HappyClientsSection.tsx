import React, { useState } from 'react';
import { Building2 } from 'lucide-react';
import { ALL_HAPPY_CLIENT_LOGOS, type HappyClientLogo } from '../data/happyClients';

const ROW_ONE_LOGOS = ALL_HAPPY_CLIENT_LOGOS.slice(0, 15);
const ROW_TWO_LOGOS = ALL_HAPPY_CLIENT_LOGOS.slice(15, 29);
const ROW_THREE_LOGOS = ALL_HAPPY_CLIENT_LOGOS.slice(29);

interface MarqueeRowProps {
  logos: HappyClientLogo[];
  direction: 'left' | 'right';
  failedLogos: Record<string, boolean>;
  onImageError: (id: string) => void;
}

const MarqueeRow: React.FC<MarqueeRowProps> = ({
  logos,
  direction,
  failedLogos,
  onImageError,
}) => {
  const animationClass =
    direction === 'left' ? 'animate-client-marquee-left' : 'animate-client-marquee-right';

  const renderHalf = (halfKey: string, isDuplicateHalf: boolean) => (
    <div
      key={halfKey}
      aria-hidden={isDuplicateHalf ? true : undefined}
      className="flex shrink-0 items-center gap-2.5 sm:gap-3 pr-2.5 sm:pr-3"
    >
      {logos.map((client) => {
        const hasFailed = Boolean(failedLogos[client.id]);

        return (
          <div
            key={`${halfKey}-${client.id}`}
            data-partnership-type={client.partnershipType}
            className="w-28 sm:w-36 h-12 sm:h-14 shrink-0 bg-white border border-neutral-200 hover:border-[#C59B27] transition-colors duration-200 px-3 py-1.5 flex items-center justify-center"
          >
            {!hasFailed ? (
              <img
                src={client.src}
                alt={isDuplicateHalf ? '' : client.alt}
                referrerPolicy="no-referrer"
                onError={() => onImageError(client.id)}
                className="max-h-[36px] max-w-[88px] sm:max-h-[42px] sm:max-w-[112px] w-auto h-auto object-contain"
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
  );

  return (
    <div className="overflow-hidden">
      <div className={animationClass}>
        {renderHalf('first', false)}
        {renderHalf('second', true)}
      </div>
    </div>
  );
};

export const HappyClientsSection: React.FC = () => {
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setFailedLogos((prev) => ({ ...prev, [id]: true }));
  };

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

        <div className="marquee-wrapper relative space-y-2 overflow-hidden">
          {/* Subtle edge fade masks on white canvas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-14 bg-gradient-to-r from-white to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-14 bg-gradient-to-l from-white to-transparent"
          />

          <MarqueeRow
            logos={ROW_ONE_LOGOS}
            direction="left"
            failedLogos={failedLogos}
            onImageError={handleImageError}
          />
          <MarqueeRow
            logos={ROW_TWO_LOGOS}
            direction="right"
            failedLogos={failedLogos}
            onImageError={handleImageError}
          />
          <MarqueeRow
            logos={ROW_THREE_LOGOS}
            direction="left"
            failedLogos={failedLogos}
            onImageError={handleImageError}
          />
        </div>
      </div>
    </section>
  );
};
