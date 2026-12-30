import type { Project } from "@/lib/site";

/* Small self-playing animated visuals, one per project. Pure SVG + CSS keyframes. */

export default function ProjectVisual({ kind }: { kind: Project["visual"] }) {
  if (kind === "ride") return <RideVisual />;
  if (kind === "hotel") return <HotelVisual />;
  return <CraftVisual />;
}

/* 01 — GenZRides: route draws itself, cab drives it, pins pop, booking badge confirms */
function RideVisual() {
  const route =
    "M28 118 C 78 118 86 62 128 62 S 178 104 216 86 S 250 44 282 46";
  return (
    <div className="pv" aria-hidden="true">
      <span className="pv-caption">
        <i />
        Ride · live route
      </span>
      <svg viewBox="0 0 440 240" preserveAspectRatio="xMidYMid meet" focusable="false">
        <defs>
          <linearGradient id="vr-route" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#b3202c" stopOpacity="0.2" />
            <stop offset="0.55" stopColor="#ffd9cf" />
            <stop offset="1" stopColor="#b3202c" />
          </linearGradient>
          <radialGradient id="vr-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#b3202c" stopOpacity="0.42" />
            <stop offset="1" stopColor="#b3202c" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="vr-body" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ede6df" />
            <stop offset="1" stopColor="#d9b9b0" />
          </linearGradient>
        </defs>

        <g stroke="rgba(237,230,223,0.06)" strokeWidth="1">
          <path d="M0 58 H440" />
          <path d="M0 150 H440" />
          <path d="M0 214 H440" />
          <path d="M86 0 V240" />
          <path d="M214 0 V240" />
          <path d="M344 0 V240" />
        </g>
        <ellipse cx="230" cy="128" rx="195" ry="98" fill="url(#vr-halo)" />

        <g transform="translate(56 44) scale(1.02)">
          <path
            d={route}
            fill="none"
            stroke="rgba(237,230,223,0.16)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="1 7"
          />
          <path
            className="pv-ride-route"
            d={route}
            fill="none"
            stroke="url(#vr-route)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          <g transform="translate(28 118)">
            <g className="pv-ride-pin">
              <path
                d="M0 0 C-8 -9 -10 -13 -10 -17 A10 10 0 1 1 10 -17 C10 -13 8 -9 0 0 Z"
                fill="#b3202c"
                stroke="#ede6df"
                strokeOpacity="0.55"
                strokeWidth="1"
              />
              <circle cx="0" cy="-17" r="3.4" fill="#fff3ee" />
            </g>
          </g>
          <g transform="translate(282 46)">
            <g className="pv-ride-pin b">
              <path
                d="M0 0 C-8 -9 -10 -13 -10 -17 A10 10 0 1 1 10 -17 C10 -13 8 -9 0 0 Z"
                fill="#ffd9cf"
                stroke="#ede6df"
                strokeOpacity="0.7"
                strokeWidth="1"
              />
              <circle cx="0" cy="-17" r="3.4" fill="#6e0a12" />
            </g>
          </g>

          <g className="pv-ride-car">
            <rect x="-12" y="-6" width="24" height="10.5" rx="3.4" fill="url(#vr-body)" />
            <rect x="-4.5" y="-5.2" width="10" height="4.6" rx="1.5" fill="#3a1116" />
            <circle cx="-6" cy="5" r="2.6" fill="#ede6df" />
            <circle cx="6" cy="5" r="2.6" fill="#ede6df" />
          </g>

          <g transform="translate(146 128)">
            <g className="pv-ride-badge">
              <rect
                width="130"
                height="30"
                rx="15"
                fill="rgba(20,10,12,0.86)"
                stroke="rgba(237,230,223,0.28)"
              />
              <circle cx="17" cy="15" r="7" fill="rgba(179,32,44,0.92)" />
              <path
                d="m13.6 15.2 2.4 2.4 4.4-4.8"
                fill="none"
                stroke="#fff3ee"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x="31"
                y="19"
                fontFamily="'Inter Tight', system-ui, sans-serif"
                fontSize="11.5"
                fontWeight="600"
                fill="#ede6df"
              >
                Ride confirmed
              </text>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}

/* 02 — AureliaStay: floating room cards, twinkling rating stars, breathing availability bars */
function HotelVisual() {
  const star =
    "M0 -5.2 L1.55 -1.7 L5.3 -1.35 L2.5 1.1 L3.35 4.8 L0 2.85 L-3.35 4.8 L-2.5 1.1 L-5.3 -1.35 L-1.55 -1.7 Z";
  return (
    <div className="pv" aria-hidden="true">
      <span className="pv-caption">
        <i />
        Stay · booking
      </span>
      <svg viewBox="0 0 440 240" preserveAspectRatio="xMidYMid meet" focusable="false">
        <defs>
          <linearGradient id="ah-front" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3d1b21" />
            <stop offset="0.55" stopColor="#1c0d10" />
            <stop offset="1" stopColor="#0c0607" />
          </linearGradient>
          <linearGradient id="ah-glass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffd9cf" stopOpacity="0.7" />
            <stop offset="1" stopColor="#8c0f1a" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id="ah-bar" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#b3202c" />
            <stop offset="1" stopColor="#ffd9cf" />
          </linearGradient>
        </defs>

        <ellipse cx="220" cy="134" rx="190" ry="100" fill="rgba(110,10,18,0.32)" />

        <g transform="translate(208 40)">
          <g className="pv-hotel-card c">
            <rect width="150" height="92" rx="16" fill="rgba(140,15,26,0.34)" stroke="rgba(255,255,255,0.12)" />
          </g>
        </g>

        <g transform="translate(166 56)">
          <g className="pv-hotel-card b">
            <rect width="150" height="92" rx="16" fill="rgba(26,12,15,0.88)" stroke="rgba(255,255,255,0.16)" />
            <rect x="12" y="12" width="52" height="40" rx="8" fill="rgba(255,217,207,0.14)" />
            <rect x="74" y="16" width="58" height="6" rx="3" fill="rgba(237,230,223,0.42)" />
            <rect x="74" y="28" width="40" height="5" rx="2.5" fill="rgba(237,230,223,0.2)" />
          </g>
        </g>

        <g transform="translate(96 74)">
          <g className="pv-hotel-card a">
            <rect width="168" height="104" rx="17" fill="url(#ah-front)" stroke="rgba(255,255,255,0.3)" />
            <rect x="12" y="12" width="84" height="54" rx="9" fill="url(#ah-glass)" opacity="0.5" />
            <path
              d="M30 56 V36 a11 11 0 0 1 22 0 V56 Z"
              fill="rgba(12,6,7,0.5)"
              stroke="rgba(255,255,255,0.38)"
            />
            <path
              d="M63 56 V42 h13 V56 Z"
              fill="rgba(12,6,7,0.34)"
              stroke="rgba(255,255,255,0.24)"
            />
            <g transform="translate(106 22)">
              {[0, 1, 2, 3, 4].map((i) => (
                <g key={i} transform={`translate(${i * 11} 0)`}>
                  <path
                    className="pv-hotel-star"
                    d={star}
                    fill="#ffd9cf"
                    style={{ animationDelay: `${i * 0.25}s` }}
                  />
                </g>
              ))}
            </g>
            <rect x="106" y="36" width="46" height="8" rx="4" fill="rgba(237,230,223,0.74)" />
            <rect x="106" y="50" width="30" height="6" rx="3" fill="rgba(237,230,223,0.32)" />
            <rect x="12" y="78" width="64" height="11" rx="5.5" fill="rgba(237,230,223,0.2)" />
            <rect x="84" y="78" width="30" height="11" rx="5.5" fill="rgba(179,32,44,0.8)" />
          </g>
        </g>

        <g transform="translate(322 72)">
          <rect className="pv-hotel-bar" width="84" height="9" rx="4.5" fill="url(#ah-bar)" />
          <rect className="pv-hotel-bar b" y="22" width="64" height="9" rx="4.5" fill="url(#ah-bar)" opacity="0.7" />
          <rect className="pv-hotel-bar c" y="44" width="46" height="9" rx="4.5" fill="url(#ah-bar)" opacity="0.45" />
        </g>
      </svg>
    </div>
  );
}

/* 03 — CraftAI: chat bubbles pop in, AI typing dots bounce */
function CraftVisual() {
  return (
    <div className="pv" aria-hidden="true">
      <span className="pv-caption">
        <i />
        AI concierge · orders
      </span>
      <svg viewBox="0 0 440 240" preserveAspectRatio="xMidYMid meet" focusable="false">
        <defs>
          <linearGradient id="ca-b1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgba(255,255,255,0.17)" />
            <stop offset="1" stopColor="rgba(255,255,255,0.05)" />
          </linearGradient>
          <linearGradient id="ca-b2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c22834" />
            <stop offset="1" stopColor="#7d0d16" />
          </linearGradient>
        </defs>

        <ellipse cx="220" cy="130" rx="190" ry="100" fill="rgba(110,10,18,0.3)" />

        <g transform="translate(254 52)">
          <g className="pv-chat-b right b">
            <rect width="142" height="32" rx="14" fill="url(#ca-b2)" stroke="rgba(255,255,255,0.25)" />
            <rect x="14" y="11" width="86" height="4.5" rx="2.25" fill="rgba(255,243,238,0.85)" />
            <rect x="14" y="19" width="56" height="4.5" rx="2.25" fill="rgba(255,243,238,0.5)" />
          </g>
        </g>

        <g transform="translate(42 92)">
          <g className="pv-chat-b">
            <rect width="166" height="34" rx="14" fill="url(#ca-b1)" stroke="rgba(255,255,255,0.2)" />
            <circle cx="17" cy="17" r="6" fill="rgba(179,32,44,0.92)" />
            <rect x="32" y="12" width="102" height="4.5" rx="2.25" fill="rgba(237,230,223,0.8)" />
            <rect x="32" y="20" width="72" height="4.5" rx="2.25" fill="rgba(237,230,223,0.42)" />
          </g>
        </g>

        <g transform="translate(252 136)">
          <g className="pv-chat-b right c">
            <rect width="144" height="30" rx="14" fill="url(#ca-b2)" stroke="rgba(255,255,255,0.22)" />
            <rect x="14" y="12.5" width="92" height="4.5" rx="2.25" fill="rgba(255,243,238,0.85)" />
          </g>
        </g>

        <g transform="translate(66 170)">
          <g className="pv-chat-b d">
            <rect width="72" height="28" rx="14" fill="url(#ca-b1)" stroke="rgba(255,255,255,0.18)" />
            <circle className="pv-chat-dot" cx="22" cy="14" r="2.6" fill="#ede6df" />
            <circle className="pv-chat-dot b" cx="36" cy="14" r="2.6" fill="#ede6df" />
            <circle className="pv-chat-dot c" cx="50" cy="14" r="2.6" fill="#ede6df" />
          </g>
        </g>
      </svg>
    </div>
  );
}
