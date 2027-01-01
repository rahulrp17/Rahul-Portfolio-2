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
            <stop offset="0" stopColor="#ff8a7a" stopOpacity="0.4" />
            <stop offset="0.55" stopColor="#ffe4dc" />
            <stop offset="1" stopColor="#ff6a5e" />
          </linearGradient>
          <radialGradient id="vr-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#b3202c" stopOpacity="0.48" />
            <stop offset="0.6" stopColor="#6e0a12" stopOpacity="0.22" />
            <stop offset="1" stopColor="#6e0a12" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="vr-body" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ede6df" />
            <stop offset="1" stopColor="#e2b8ad" />
          </linearGradient>
          <linearGradient id="vr-pin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e0353f" />
            <stop offset="1" stopColor="#8c0f1a" />
          </linearGradient>
          <linearGradient id="vr-badge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e0353f" />
            <stop offset="1" stopColor="#8c0f1a" />
          </linearGradient>
        </defs>

        <ellipse cx="222" cy="132" rx="206" ry="104" fill="url(#vr-halo)" />

        {/* city map layer: soft blocks, avenues and minor streets */}
        <g>
          <path
            d="M0 108 H440 M160 0 V240"
            stroke="rgba(237,230,223,0.04)"
            strokeWidth="10"
          />
          <g fill="rgba(237,230,223,0.035)" stroke="rgba(237,230,223,0.05)">
            <rect x="22" y="28" width="52" height="22" rx="6" />
            <rect x="96" y="24" width="50" height="26" rx="6" />
            <rect x="232" y="24" width="52" height="22" rx="6" />
            <rect x="364" y="26" width="50" height="24" rx="6" />
            <rect x="18" y="72" width="44" height="24" rx="6" />
            <rect x="112" y="184" width="60" height="22" rx="6" />
            <rect x="250" y="206" width="90" height="18" rx="6" />
            <rect x="366" y="72" width="48" height="28" rx="6" />
          </g>
          <rect
            x="24"
            y="126"
            width="44"
            height="24"
            rx="8"
            fill="rgba(140,15,26,0.26)"
            stroke="rgba(255,217,207,0.08)"
          />
          <g stroke="rgba(237,230,223,0.06)" strokeWidth="1">
            <path d="M0 60 H440" />
            <path d="M0 152 H440" />
            <path d="M0 214 H440" />
            <path d="M86 0 V240" />
            <path d="M214 0 V240" />
            <path d="M344 0 V240" />
          </g>
          <g stroke="rgba(237,230,223,0.08)" strokeWidth="1" strokeDasharray="2 6">
            <path d="M0 82 H440" />
            <path d="M0 182 H440" />
            <path d="M282 0 V240" />
          </g>
        </g>

        <g transform="translate(56 44) scale(1.02)">
          {/* route: under-glow, ghost guide, animated draw (CSS) */}
          <path
            d={route}
            fill="none"
            stroke="#b3202c"
            strokeOpacity="0.32"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d={route}
            fill="none"
            stroke="rgba(255,217,207,0.16)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d={route}
            fill="none"
            stroke="rgba(237,230,223,0.2)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="1 7"
          />
          <path
            className="pv-ride-route"
            d={route}
            fill="none"
            stroke="url(#vr-route)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {/* destination halo */}
          <circle
            cx="282"
            cy="46"
            r="19"
            fill="rgba(255,217,207,0.08)"
            stroke="rgba(255,217,207,0.22)"
            strokeWidth="1"
          />
          <circle cx="282" cy="46" r="29" fill="none" stroke="rgba(255,217,207,0.09)" />

          <g transform="translate(28 118)">
            <g className="pv-ride-pin">
              <path
                d="M0 0 C-8 -9 -10 -13 -10 -17 A10 10 0 1 1 10 -17 C10 -13 8 -9 0 0 Z"
                fill="url(#vr-pin)"
                stroke="#ede6df"
                strokeOpacity="0.6"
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
                strokeOpacity="0.75"
                strokeWidth="1"
              />
              <circle cx="0" cy="-17" r="3.4" fill="#6e0a12" />
            </g>
          </g>

          <g className="pv-ride-car">
            <path d="M-6 -5.6 C-3.6 -9.6 4 -9.6 6.4 -5.6 Z" fill="#d9b9b0" />
            <rect x="-12" y="-6" width="24" height="10.5" rx="3.4" fill="url(#vr-body)" />
            <rect x="-5.2" y="-4.6" width="4.8" height="3.6" rx="1.2" fill="#3a1116" />
            <rect x="1.2" y="-4.6" width="4.8" height="3.6" rx="1.2" fill="#3a1116" />
            <circle cx="10.6" cy="-1" r="1.1" fill="#fff3ee" />
            <circle cx="-6" cy="5" r="2.6" fill="#1b0a0d" stroke="#ede6df" strokeWidth="1" />
            <circle cx="6" cy="5" r="2.6" fill="#1b0a0d" stroke="#ede6df" strokeWidth="1" />
          </g>

          <g transform="translate(146 128)">
            <g className="pv-ride-badge">
              <rect
                width="132"
                height="32"
                rx="16"
                fill="rgba(20,10,12,0.9)"
                stroke="rgba(255,217,207,0.34)"
              />
              <circle cx="17" cy="16" r="8" fill="url(#vr-badge)" />
              <path
                d="m13.4 16.2 2.5 2.5 4.6-5"
                fill="none"
                stroke="#fff3ee"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x="32"
                y="20"
                fontFamily="'Inter Tight', system-ui, sans-serif"
                fontSize="11.5"
                fontWeight="600"
                fill="#ede6df"
              >
                Ride confirmed
              </text>
              <path
                d="m114 12 4 4 -4 4"
                fill="none"
                stroke="rgba(255,217,207,0.7)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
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
          <radialGradient id="ah-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#b3202c" stopOpacity="0.42" />
            <stop offset="0.62" stopColor="#6e0a12" stopOpacity="0.2" />
            <stop offset="1" stopColor="#6e0a12" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ah-front" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3d1b21" />
            <stop offset="0.55" stopColor="#1c0d10" />
            <stop offset="1" stopColor="#0c0607" />
          </linearGradient>
          <linearGradient id="ah-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffb199" />
            <stop offset="0.5" stopColor="#b3202c" />
            <stop offset="1" stopColor="#3a0a10" />
          </linearGradient>
          <linearGradient id="ah-bar" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#b3202c" />
            <stop offset="1" stopColor="#ffd9cf" />
          </linearGradient>
          <linearGradient id="ah-btn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e0353f" />
            <stop offset="1" stopColor="#8c0f1a" />
          </linearGradient>
          <clipPath id="ah-clip">
            <rect x="12" y="12" width="90" height="60" rx="10" />
          </clipPath>
        </defs>

        <ellipse cx="220" cy="130" rx="204" ry="106" fill="url(#ah-halo)" />

        {/* faint dotted texture */}
        <g fill="rgba(237,230,223,0.14)">
          <circle cx="34" cy="46" r="1.2" />
          <circle cx="48" cy="46" r="1.2" />
          <circle cx="62" cy="46" r="1.2" />
          <circle cx="34" cy="60" r="1.2" />
          <circle cx="48" cy="60" r="1.2" />
          <circle cx="62" cy="60" r="1.2" />
          <circle cx="386" cy="206" r="1.2" />
          <circle cx="400" cy="206" r="1.2" />
          <circle cx="414" cy="206" r="1.2" />
        </g>

        <g transform="translate(204 30)">
          <g className="pv-hotel-card c">
            <rect
              width="156"
              height="92"
              rx="16"
              fill="rgba(140,15,26,0.34)"
              stroke="rgba(255,255,255,0.12)"
            />
            {[0, 1, 2].map((row) =>
              [0, 1, 2, 3, 4, 5].map((col) => (
                <rect
                  key={`${row}-${col}`}
                  x={14 + col * 22}
                  y={16 + row * 24}
                  width="15"
                  height="15"
                  rx="4"
                  fill={
                    (row === 1 && col === 2) || (row === 1 && col === 4)
                      ? "rgba(255,217,207,0.85)"
                      : "rgba(255,255,255,0.14)"
                  }
                />
              )),
            )}
          </g>
        </g>

        <g transform="translate(154 46)">
          <g className="pv-hotel-card b">
            <rect
              width="158"
              height="96"
              rx="16"
              fill="rgba(26,12,15,0.9)"
              stroke="rgba(255,255,255,0.16)"
            />
            <rect x="12" y="12" width="58" height="42" rx="9" fill="url(#ah-sky)" opacity="0.7" />
            <path
              d="M30 54 V40 a11 11 0 0 1 22 0 V54 Z"
              fill="rgba(12,6,7,0.55)"
              stroke="rgba(255,255,255,0.35)"
            />
            <rect x="80" y="16" width="62" height="6" rx="3" fill="rgba(237,230,223,0.46)" />
            <rect x="80" y="28" width="42" height="5" rx="2.5" fill="rgba(237,230,223,0.22)" />
            <rect x="80" y="42" width="28" height="8" rx="4" fill="rgba(179,32,44,0.7)" />
            <g fill="rgba(255,255,255,0.13)">
              <rect x="12" y="66" width="26" height="16" rx="5" />
              <rect x="44" y="66" width="26" height="16" rx="5" />
              <rect x="76" y="66" width="26" height="16" rx="5" />
              <rect x="108" y="66" width="38" height="16" rx="5" fill="rgba(255,217,207,0.28)" />
            </g>
          </g>
        </g>

        <g transform="translate(84 62)">
          <g className="pv-hotel-card a">
            <rect
              width="178"
              height="112"
              rx="18"
              fill="url(#ah-front)"
              stroke="rgba(255,255,255,0.32)"
            />
            {/* room picture */}
            <g clipPath="url(#ah-clip)">
              <rect x="12" y="12" width="90" height="60" fill="url(#ah-sky)" />
              <circle cx="80" cy="31" r="10" fill="#ffe4d6" opacity="0.85" />
              <path
                d="M12 72 V60 h10 v-7 h8 v7 h8 v-11 h10 v11 h8 v-6 h10 v6 h8 v-8 h10 v8 h18 V72 Z"
                fill="rgba(12,6,7,0.72)"
              />
              <path
                d="M34 72 V50 a13 13 0 0 1 26 0 V72 Z"
                fill="rgba(10,5,6,0.28)"
                stroke="rgba(255,255,255,0.34)"
              />
              <path d="M47 37 V72 M34 58 H60" stroke="rgba(255,255,255,0.26)" />
              <path d="M12 12 L60 12 L30 72 L12 72 Z" fill="rgba(255,255,255,0.07)" />
            </g>
            <rect
              x="12"
              y="12"
              width="90"
              height="60"
              rx="10"
              fill="none"
              stroke="rgba(255,255,255,0.18)"
            />

            {/* rating + copy */}
            <g transform="translate(112 20)">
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
            <rect x="112" y="36" width="48" height="8" rx="4" fill="rgba(237,230,223,0.8)" />
            <rect x="112" y="50" width="32" height="6" rx="3" fill="rgba(237,230,223,0.34)" />
            <circle cx="120" cy="68" r="4" fill="rgba(179,32,44,0.85)" />
            <rect x="128" y="64.5" width="34" height="7" rx="3.5" fill="rgba(237,230,223,0.26)" />

            {/* footer row */}
            <rect x="12" y="84" width="72" height="16" rx="8" fill="rgba(237,230,223,0.18)" />
            <rect x="24" y="90.5" width="48" height="3.5" rx="1.75" fill="rgba(237,230,223,0.5)" />
            <rect x="90" y="84" width="42" height="16" rx="8" fill="url(#ah-btn)" />
            <rect x="101" y="90.5" width="20" height="3.5" rx="1.75" fill="#fff3ee" />
            <g transform="translate(148 88)">
              <circle r="8" fill="rgba(255,217,207,0.16)" stroke="rgba(255,217,207,0.4)" />
              <path
                d="m-3.2 0.2 2.2 2.2 4.2-4.5"
                fill="none"
                stroke="#ffd9cf"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </g>
        </g>

        <g transform="translate(336 56)">
          <rect className="pv-hotel-bar" width="74" height="9" rx="4.5" fill="url(#ah-bar)" />
          <rect
            className="pv-hotel-bar b"
            y="20"
            width="56"
            height="9"
            rx="4.5"
            fill="url(#ah-bar)"
            opacity="0.7"
          />
          <rect
            className="pv-hotel-bar c"
            y="40"
            width="42"
            height="9"
            rx="4.5"
            fill="url(#ah-bar)"
            opacity="0.45"
          />
          <circle cx="74" cy="58" r="4" fill="rgba(255,217,207,0.55)" />
        </g>

        {/* booking search strip */}
        <g transform="translate(56 190)">
          <g className="pv-hotel-card d">
            <rect
              width="328"
              height="40"
              rx="14"
              fill="rgba(20,10,12,0.86)"
              stroke="rgba(255,255,255,0.15)"
            />
            <rect x="12" y="9" width="22" height="22" rx="7" fill="rgba(179,32,44,0.85)" />
            <path
              d="M18 17 h10 M18 22 h10 M21 14 v3 M25 14 v3"
              stroke="#fff3ee"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <rect x="44" y="12" width="56" height="6" rx="3" fill="rgba(237,230,223,0.75)" />
            <rect x="44" y="23" width="38" height="5" rx="2.5" fill="rgba(237,230,223,0.32)" />
            <path d="M126 11 V29" stroke="rgba(237,230,223,0.14)" />
            <rect x="140" y="12" width="64" height="6" rx="3" fill="rgba(237,230,223,0.75)" />
            <rect x="140" y="23" width="44" height="5" rx="2.5" fill="rgba(237,230,223,0.32)" />
            <rect x="252" y="8" width="64" height="24" rx="12" fill="url(#ah-btn)" />
            <text
              x="284"
              y="24"
              textAnchor="middle"
              fontFamily="'Inter Tight', system-ui, sans-serif"
              fontSize="10.5"
              fontWeight="600"
              fill="#fff3ee"
            >
              Book now
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
}

/* 03 — CraftAI: chat bubbles pop in, product card slides up, AI typing dots bounce */
function CraftVisual() {
  return (
    <div className="pv" aria-hidden="true">
      <span className="pv-caption">
        <i />
        AI concierge · orders
      </span>
      <svg viewBox="0 0 440 240" preserveAspectRatio="xMidYMid meet" focusable="false">
        <defs>
          <radialGradient id="ca-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#b3202c" stopOpacity="0.44" />
            <stop offset="0.62" stopColor="#6e0a12" stopOpacity="0.2" />
            <stop offset="1" stopColor="#6e0a12" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ca-b1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgba(255,255,255,0.16)" />
            <stop offset="1" stopColor="rgba(255,255,255,0.05)" />
          </linearGradient>
          <linearGradient id="ca-b2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d2323e" />
            <stop offset="1" stopColor="#7d0d16" />
          </linearGradient>
          <linearGradient id="ca-thumb" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffb199" />
            <stop offset="0.55" stopColor="#b3202c" />
            <stop offset="1" stopColor="#4d0a12" />
          </linearGradient>
        </defs>

        <ellipse cx="220" cy="128" rx="204" ry="104" fill="url(#ca-halo)" />

        {/* faint dot texture */}
        <g fill="rgba(237,230,223,0.13)">
          <circle cx="34" cy="48" r="1.2" />
          <circle cx="48" cy="48" r="1.2" />
          <circle cx="62" cy="48" r="1.2" />
          <circle cx="34" cy="62" r="1.2" />
          <circle cx="48" cy="62" r="1.2" />
          <circle cx="62" cy="62" r="1.2" />
          <circle cx="396" cy="210" r="1.2" />
          <circle cx="410" cy="210" r="1.2" />
          <circle cx="396" cy="222" r="1.2" />
        </g>

        {/* sparkles */}
        <g transform="translate(414 32)">
          <path
            className="pv-spark"
            d="M0 -7 L1.8 -1.8 L7 0 L1.8 1.8 L0 7 L-1.8 1.8 L-7 0 L-1.8 -1.8 Z"
            fill="#ffd9cf"
            opacity="0.75"
          />
        </g>
        <g transform="translate(34 208)">
          <path
            className="pv-spark b"
            d="M0 -5 L1.3 -1.3 L5 0 L1.3 1.3 L0 5 L-1.3 1.3 L-5 0 L-1.3 -1.3 Z"
            fill="#ffd9cf"
            opacity="0.55"
          />
        </g>

        <g transform="translate(250 40)">
          <g className="pv-chat-b right b">
            <rect
              width="148"
              height="32"
              rx="15"
              fill="url(#ca-b2)"
              stroke="rgba(255,255,255,0.26)"
            />
            <rect x="16" y="11" width="94" height="4.5" rx="2.25" fill="rgba(255,243,238,0.88)" />
            <rect x="16" y="19" width="60" height="4.5" rx="2.25" fill="rgba(255,243,238,0.52)" />
          </g>
        </g>

        <g transform="translate(38 90)">
          <g className="pv-chat-b">
            <rect
              width="186"
              height="40"
              rx="16"
              fill="url(#ca-b1)"
              stroke="rgba(255,255,255,0.22)"
            />
            <circle cx="20" cy="20" r="9.5" fill="url(#ca-b2)" />
            <path
              d="M20 14.5 L21.6 18.4 L25.5 20 L21.6 21.6 L20 25.5 L18.4 21.6 L14.5 20 L18.4 18.4 Z"
              fill="#fff3ee"
            />
            <rect x="38" y="11" width="120" height="4.5" rx="2.25" fill="rgba(237,230,223,0.82)" />
            <rect x="38" y="19" width="96" height="4.5" rx="2.25" fill="rgba(237,230,223,0.44)" />
            <rect x="38" y="27" width="62" height="4.5" rx="2.25" fill="rgba(237,230,223,0.3)" />
          </g>
        </g>

        <g transform="translate(242 142)">
          <g className="pv-chat-b right c">
            <rect
              width="156"
              height="64"
              rx="16"
              fill="url(#ca-b1)"
              stroke="rgba(255,255,255,0.24)"
            />
            <rect x="10" y="10" width="44" height="44" rx="11" fill="url(#ca-thumb)" />
            <path
              d="M25 20 h14 v3 c0 5.5 -3.6 8 -4.6 11.5 v3 h-4.8 v-3 c-1 -3.5 -4.6 -6 -4.6 -11.5 z"
              fill="rgba(255,243,238,0.94)"
            />
            <path
              d="M32 26 c0 4 -0.4 7 -0.4 9.5"
              stroke="rgba(140,15,26,0.4)"
              strokeWidth="1.2"
              fill="none"
              strokeLinecap="round"
            />
            <rect x="64" y="13" width="72" height="6" rx="3" fill="rgba(237,230,223,0.86)" />
            <rect x="64" y="25" width="46" height="5" rx="2.5" fill="rgba(237,230,223,0.42)" />
            <rect x="64" y="38" width="34" height="6" rx="3" fill="#ffb199" />
            <circle cx="131" cy="42" r="11" fill="url(#ca-b2)" stroke="rgba(255,255,255,0.32)" />
            <path
              d="M126.5 42 h9 M131 37.5 v9"
              stroke="#fff3ee"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
        </g>

        <g transform="translate(58 158)">
          <g className="pv-chat-b d">
            <rect
              width="74"
              height="30"
              rx="15"
              fill="url(#ca-b1)"
              stroke="rgba(255,255,255,0.18)"
            />
            <circle className="pv-chat-dot" cx="24" cy="15" r="2.6" fill="#ede6df" />
            <circle className="pv-chat-dot b" cx="37" cy="15" r="2.6" fill="#ede6df" />
            <circle className="pv-chat-dot c" cx="50" cy="15" r="2.6" fill="#ede6df" />
          </g>
        </g>
      </svg>
    </div>
  );
}
