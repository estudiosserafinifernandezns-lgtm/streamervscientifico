import { useState } from 'react';
import { ExternalLink } from 'lucide-react';

const PROMO_URL = 'https://quienobtuvomasvotos.lol';
const PROMO_IMAGE_URL = '/images/qomv.png';
const YOUTUBE_URL = 'https://www.youtube.com/@nisedumplings';

export function PromoCard() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="w-full max-w-sm mt-8 lg:mt-0 lg:absolute lg:top-6 lg:right-6 lg:w-48 lg:max-w-none animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
      <p className="text-[10px] font-pixel text-gray-400 uppercase tracking-wider mb-2 text-center lg:text-left">
        Otro juegazo
      </p>
      <a
        href={PROMO_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="¿Quién obtuvo más votos? - Jugar ahora (se abre en una nueva pestaña)"
        className="group block bg-white border-2 border-[var(--color-ink)] rounded-lg overflow-hidden shadow-arcade-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-arcade focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-purple)] focus-visible:ring-offset-2"
      >
        <div className="relative aspect-[16/9] bg-gray-100 overflow-hidden border-b-2 border-[var(--color-ink)]">
          {imageFailed ? (
            <div className="w-full h-full flex items-center justify-center bg-[var(--color-red)]/10">
              <span className="font-display text-lg text-[var(--color-red)]">VOTOS</span>
            </div>
          ) : (
            <img
              src={PROMO_IMAGE_URL}
              alt="Urna de votación"
              loading="lazy"
              onError={() => setImageFailed(true)}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/50 to-transparent pointer-events-none" />
        </div>

        <div className="p-3 space-y-2.5">
          <h3 className="font-display text-sm leading-tight text-[var(--color-ink)]">
            ¿Quién obtuvo más votos?
          </h3>
          <span className="flex items-center justify-center gap-1.5 w-full bg-[var(--color-yellow)] group-hover:bg-[var(--color-yellow-light)] text-[var(--color-ink)] font-pixel text-xs font-bold rounded-md px-3 py-2 border-2 border-[var(--color-ink)] transition-colors">
            Jugar ahora
            <ExternalLink className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </a>

      <a
        href={YOUTUBE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube - Nise Dumplings (se abre en una nueva pestaña)"
        className="group mt-2.5 flex items-center gap-3 bg-white border-2 border-[var(--color-ink)] rounded-lg px-3 py-2.5 shadow-arcade-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-arcade focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-purple)] focus-visible:ring-offset-2"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5 flex-shrink-0" fill="#FF0000" aria-hidden="true">
          <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
        </svg>
        <div className="flex-1 min-w-0">
          <p className="font-display text-sm leading-tight text-[var(--color-ink)]">YouTube</p>
          <p className="text-[11px] text-gray-400 leading-tight">Nise Dumplings</p>
        </div>
        <ExternalLink className="w-3.5 h-3.5 text-gray-300 transition-all duration-300 group-hover:text-[var(--color-red)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </div>
  );
}
