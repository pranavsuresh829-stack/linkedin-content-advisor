export default function CairnMascot({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 112" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* ground shadow */}
      <ellipse cx="50" cy="101" rx="30" ry="4" fill="#0B1420" opacity="0.12" />

      {/* bottom stone */}
      <ellipse cx="50" cy="86" rx="33" ry="15.5" fill="#3E7C8A" />
      <ellipse cx="42" cy="80" rx="11" ry="5" fill="#EDEFF2" opacity="0.18" />

      {/* pencil, held against the middle stone */}
      <g transform="rotate(-18 82 62)">
        <rect x="79" y="40" width="6" height="34" rx="3" fill="#F2A65A" />
        <path d="M79 40 L85 40 L82 31 Z" fill="#EDEFF2" />
        <rect x="79" y="37" width="6" height="4" fill="#2F4A3C" />
      </g>

      {/* middle stone */}
      <ellipse cx="50" cy="62" rx="25.5" ry="13" fill="#9FB4C7" />
      <ellipse cx="41" cy="57" rx="8" ry="4" fill="#EDEFF2" opacity="0.25" />

      {/* top stone / head */}
      <circle cx="50" cy="33" r="19" fill="#EDEFF2" />
      <ellipse cx="43" cy="26" rx="6" ry="4" fill="#FFFFFF" opacity="0.5" />

      {/* scarf accent between head and middle stone */}
      <path d="M31 47 Q50 56 69 47 L69 43 Q50 51 31 43 Z" fill="#F2A65A" />

      {/* face */}
      <circle cx="43" cy="32" r="2.6" fill="#2F4A3C" />
      <circle cx="58" cy="32" r="2.6" fill="#2F4A3C" />
      <path d="M43 41 Q50 46 57 41" stroke="#2F4A3C" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </svg>
  );
}
