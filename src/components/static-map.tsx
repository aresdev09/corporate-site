import { ArrowUpRight, PinIcon } from "@/components/icons";

/**
 * Self-contained static map of the Finsbury Circus area.
 * No third-party iframe: loads instantly, respects privacy and never renders blank.
 */
export function StaticMap() {
  return (
    <div className="relative overflow-hidden rounded-sm border border-ink-900/[0.08] bg-paper-3 shadow-[var(--shadow-card)]">
      <div className="relative h-[21rem] w-full sm:h-[25rem]">
        <svg
          viewBox="0 0 1200 440"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
          role="img"
          aria-label="Stylised map of the Finsbury Circus area of London showing the Northline Advisory headquarters, near Moorgate and Liverpool Street stations"
        >
          {/* ground */}
          <rect width="1200" height="440" fill="#e9e3d7" />

          {/* park / circus garden */}
          <ellipse cx="600" cy="215" rx="128" ry="74" fill="#cfd8c3" />
          <ellipse cx="600" cy="215" rx="128" ry="74" fill="none" stroke="#bcc7ad" strokeWidth="2" />
          <ellipse cx="600" cy="215" rx="68" ry="30" fill="#c2cdb6" />

          {/* city blocks */}
          <g fill="#ded7c8" stroke="#d2c9b8" strokeWidth="1.5">
            <rect x="40" y="30" width="150" height="92" rx="3" />
            <rect x="206" y="30" width="176" height="92" rx="3" />
            <rect x="398" y="30" width="120" height="92" rx="3" />
            <rect x="534" y="30" width="146" height="92" rx="3" />
            <rect x="696" y="30" width="150" height="92" rx="3" />
            <rect x="862" y="30" width="140" height="92" rx="3" />
            <rect x="1018" y="30" width="150" height="92" rx="3" />

            <rect x="40" y="140" width="150" height="64" rx="3" />
            <rect x="206" y="140" width="110" height="64" rx="3" />
            <rect x="332" y="140" width="128" height="64" rx="3" />
            <rect x="742" y="140" width="118" height="64" rx="3" />
            <rect x="876" y="140" width="126" height="64" rx="3" />
            <rect x="1018" y="140" width="150" height="64" rx="3" />

            <rect x="40" y="228" width="150" height="86" rx="3" />
            <rect x="206" y="228" width="110" height="86" rx="3" />
            <rect x="332" y="228" width="128" height="86" rx="3" />
            <rect x="742" y="228" width="118" height="86" rx="3" />
            <rect x="876" y="228" width="126" height="86" rx="3" />
            <rect x="1018" y="228" width="150" height="86" rx="3" />

            <rect x="40" y="336" width="150" height="76" rx="3" />
            <rect x="206" y="336" width="176" height="76" rx="3" />
            <rect x="398" y="336" width="120" height="76" rx="3" />
            <rect x="534" y="336" width="146" height="76" rx="3" />
            <rect x="696" y="336" width="150" height="76" rx="3" />
            <rect x="862" y="336" width="140" height="76" rx="3" />
            <rect x="1018" y="336" width="150" height="76" rx="3" />
          </g>

          {/* major streets */}
          <g stroke="#f7f4ee" fill="none" strokeLinecap="round">
            <path d="M0 124 H1200" strokeWidth="20" />
            <path d="M0 318 H1200" strokeWidth="24" />
            <path d="M196 0 V440" strokeWidth="18" />
            <path d="M858 0 V440" strokeWidth="18" />
            <path d="M0 436 L1200 4" strokeWidth="10" strokeOpacity="0.7" />
          </g>
          <g stroke="#d9d1c2" fill="none" strokeWidth="1.5" strokeDasharray="10 12">
            <path d="M0 124 H1200" />
            <path d="M0 318 H1200" />
            <path d="M196 0 V440" />
            <path d="M858 0 V440" />
          </g>

          {/* circus ring road */}
          <ellipse cx="600" cy="215" rx="152" ry="92" fill="none" stroke="#f7f4ee" strokeWidth="18" />
          <ellipse cx="600" cy="215" rx="152" ry="92" fill="none" stroke="#ddd5c6" strokeWidth="1.5" strokeDasharray="9 11" />

          {/* street labels */}
          <g
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="11.5"
            fontWeight="600"
            letterSpacing="2.4"
            fill="#7d8791"
          >
            <text x="34" y="119">LONDON WALL</text>
            <text x="1010" y="463">LONDON WALL</text>
            <text x="900" y="312">MOORGATE</text>
            <text x="46" y="182" transform="rotate(-90 46 182)">MOORGATE</text>
            <text x="206" y="70" transform="rotate(90 206 70)">MOORGATE</text>
            <text x="878" y="410" transform="rotate(-90 878 410)">LIVERPOOL STREET</text>
            <text x="905" y="70" transform="rotate(90 905 70)">LIVERPOOL STREET</text>
            <text x="560" y="219" fill="#6f8a62" fontSize="10.5" letterSpacing="2">FINSBURY CIRCUS</text>
          </g>

          {/* HQ marker */}
          <g>
            <circle cx="600" cy="266" r="34" fill="#c86b3f" opacity="0.14" />
            <circle cx="600" cy="266" r="20" fill="#c86b3f" opacity="0.22" />
            <circle cx="600" cy="266" r="9.5" fill="#a9502a" stroke="#f7f4ee" strokeWidth="3" />
            <path d="M600 250 V258" stroke="#a9502a" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>

        {/* HQ label chip */}
        <div className="absolute left-1/2 top-[63%] hidden -translate-x-1/2 sm:block">
          <div className="ml-6 flex items-center gap-2 rounded-sm bg-ink-900 px-3.5 py-2 text-paper shadow-lg">
            <PinIcon width={14} height={14} className="text-copper-300" />
            <span className="text-xs font-semibold leading-none">Northline Advisory · 18 Finsbury Circus</span>
          </div>
        </div>

        {/* Compass + scale */}
        <div className="absolute right-4 top-4 flex items-center gap-2 rounded-sm bg-paper/90 px-3 py-2 text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-ink-900 backdrop-blur-sm">
          <span className="relative flex h-5 w-5 items-center justify-center rounded-full border border-ink-900/25 text-[0.5rem]">N</span>
          City of London
        </div>

        {/* Overlay card */}
        <div className="absolute inset-x-4 bottom-4 flex flex-col gap-3 rounded-sm border border-ink-900/[0.08] bg-paper/95 p-5 backdrop-blur-sm sm:inset-x-auto sm:left-6 sm:max-w-sm sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-copper-700">Headquarters</p>
            <p className="display mt-1.5 text-[1.5rem] leading-none text-ink-900">18 Finsbury Circus</p>
            <p className="mt-1.5 text-[0.8125rem] leading-snug text-muted">
              London EC2M 7EB · 2 min from Moorgate &amp; Liverpool Street
            </p>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Finsbury+Circus%2C+London+EC2M+7EB"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary shrink-0 !min-h-[2.5rem] !px-4 !text-[0.8125rem]"
          >
            Google Maps
            <ArrowUpRight width={14} height={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
