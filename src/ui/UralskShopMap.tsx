import React from 'react';
import { ExternalLink, Navigation } from 'lucide-react';
import { SHOP_INFO } from '../data/products';

/**
 * Custom Uralsk Privokzalny district map centered on ул. Курмангазы, 208 (вход с ул. Привокзальная)
 * highlighting ЖД Вокзал «Уральск» (~100 м), Привокзальная площадь, пр. Абулхаир Хана and Привокзальный рынок.
 */
export const UralskShopMap: React.FC = () => {
  return (
    <div className="map-wrapper" aria-label="Карта расположения магазина И Рыба И Мясо в Уральске">
      <svg
        className="uralsk-map-svg"
        viewBox="0 0 720 520"
        role="img"
        aria-label="Карта Уральска: ул. Курмангазы, 208 и ЖД Вокзал рядом"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="uralskGrid2" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(26, 34, 40, 0.06)" strokeWidth="1" />
          </pattern>
          <filter id="pinShadowUralsk" x="-40%" y="-40%" width="180%" height="180%">
            <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#1A2228" floodOpacity="0.32" />
          </filter>
        </defs>

        <rect width="720" height="520" fill="#F2ECE2" />
        <rect width="720" height="520" fill="url(#uralskGrid2)" />

        {/* Railway Square Park & District Blocks */}
        <rect x="44" y="54" width="182" height="106" rx="20" fill="#D9E8DA" />
        <rect x="488" y="346" width="188" height="114" rx="20" fill="#D9E8DA" />
        <rect x="242" y="182" width="218" height="148" rx="18" fill="#E8DFD1" />

        {/* Railway tracks north of station */}
        <path d="M -20 42 L 740 42" fill="none" stroke="#9EA6AE" strokeWidth="4" strokeDasharray="12 6" />

        {/* Streets */}
        <path d="M -20 156 L 740 156" fill="none" stroke="#FFFFFF" strokeWidth="22" strokeLinecap="round" />
        <path d="M -20 356 L 740 344" fill="none" stroke="#FFFFFF" strokeWidth="16" strokeLinecap="round" />
        <path d="M 224 -20 L 228 540" fill="none" stroke="#FFFFFF" strokeWidth="18" />

        {/* Major Avenue: пр. Абулхаир хана */}
        <path d="M 548 -20 Q 542 260 552 540" fill="none" stroke="#F4D7AE" strokeWidth="26" />
        <path d="M 548 -20 Q 542 260 552 540" fill="none" stroke="#FFFDF9" strokeWidth="18" />

        {/* 100m walk from Station to 208 entrance on Привокзальная */}
        <path d="M 152 156 L 352 156 L 352 246" fill="none" stroke="#C82829" strokeWidth="3.5" strokeDasharray="6 6" strokeLinecap="round" />

        {/* Buildings */}
        <g fill="#E0D5C5" stroke="#C5B6A2" strokeWidth="1.2">
          <rect x="76" y="76" width="128" height="58" rx="8" fill="#E6EEF2" stroke="#9BB3BF" />
          <rect x="260" y="76" width="114" height="52" rx="7" />
          <rect x="248" y="370" width="110" height="48" rx="7" />
          <rect x="588" y="196" width="98" height="58" rx="8" />
        </g>

        {/* LANDMARKS */}
        <g transform="translate(172, 116)">
          <rect x="-74" y="-14" width="148" height="28" rx="14" fill="#FFFFFF" stroke="#9BB3BF" strokeWidth="1.3" />
          <circle cx="-58" cy="0" r="5" fill="#117A82" />
          <text x="8" y="4" fill="#1A2228" fontFamily="'Manrope', sans-serif" fontSize="10.2" fontWeight="800" textAnchor="middle">
            ЖД Вокзал (100 м)
          </text>
        </g>

        <g transform="translate(436, 102)">
          <rect x="-66" y="-13" width="132" height="26" rx="13" fill="#FFFFFF" stroke="#D2C4B0" strokeWidth="1.2" />
          <text x="0" y="4" fill="#1A2228" fontFamily="'Manrope', sans-serif" fontSize="10.2" fontWeight="700" textAnchor="middle">
            Привокзальная пл.
          </text>
        </g>

        <g transform="translate(454, 412)">
          <rect x="-72" y="-13" width="144" height="26" rx="13" fill="#FFFFFF" stroke="#D2C4B0" strokeWidth="1.2" />
          <text x="0" y="4" fill="#1A2228" fontFamily="'Manrope', sans-serif" fontSize="10.2" fontWeight="700" textAnchor="middle">
            Привокзальный рынок
          </text>
        </g>

        {/* TARGET BUILDING 208 */}
        <rect x="308" y="216" width="96" height="62" rx="10" fill="#FDECEB" stroke="#C82829" strokeWidth="2.5" />
        <text x="356" y="252" fill="#A51D1E" fontFamily="'Manrope', sans-serif" fontSize="14" fontWeight="800" textAnchor="middle">
          дом 208
        </text>

        {/* Street Names */}
        <g fill="#564C42" fontFamily="'Manrope', sans-serif" fontWeight="700">
          <text x="380" y="152" fontSize="11.5">
            ул. Привокзальная (вход)
          </text>
          <text x="212" y="295" fontSize="11.5" transform="rotate(-90 212 295)">
            ул. Курмангазы
          </text>
          <text x="562" y="296" fontSize="12" transform="rotate(-90 562 296)">
            пр. Абулхаир хана
          </text>
          <text x="366" y="340" fontSize="11">
            ул. Ескалиева
          </text>
        </g>

        {/* Main Pin */}
        <g transform="translate(356, 222)" filter="url(#pinShadowUralsk)">
          <path
            d="M 0 0 C -18 -20 -26 -35 -26 -49 A 26 26 0 1 1 26 -49 C 26 -35 18 -20 0 0 Z"
            fill="#C82829"
            stroke="#FFFFFF"
            strokeWidth="3"
          />
          <circle cx="0" cy="-49" r="10.5" fill="#FFFFFF" />
          <g transform="translate(0, -88)">
            <rect x="-112" y="-22" width="224" height="36" rx="18" fill="#1A2228" />
            <text
              x="0"
              y="1"
              fill="#FFFFFF"
              fontFamily="'Manrope', sans-serif"
              fontSize="11.8"
              fontWeight="800"
              textAnchor="middle"
            >
              И Рыба И Мясо · Курмангазы, 208
            </text>
          </g>
        </g>
      </svg>

      <div className="map-overlay-card">
        <div>
          <span className="map-coords">
            Уральск · Привокзальный · {SHOP_INFO.lat.toFixed(4)}° N, {SHOP_INFO.lng.toFixed(4)}° E
          </span>
          <strong>ул. Курмангазы, 208 (вход с ул. Привокзальная)</strong>
          <p className="map-landmarks-note">
            100 м от ЖД Вокзала «Уральск» · Ежедневно 10:00–17:00
          </p>
        </div>
        <div className="map-links">
          <a href={SHOP_INFO.links.twoGis} target="_blank" rel="noreferrer" className="map-btn-primary">
            <Navigation size={15} />
            <span>Маршрут в 2ГИС</span>
          </a>
          <a href={SHOP_INFO.links.yandexMaps} target="_blank" rel="noreferrer" className="map-btn-secondary">
            <span>Яндекс Карты</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
};
