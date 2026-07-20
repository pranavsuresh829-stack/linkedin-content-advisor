export default function CairnMascot({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 116" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="104" rx="32" ry="4" fill="#0B1420" opacity="0.14" />

      {/* bottom stone */}
      <ellipse cx="50" cy="88" rx="34" ry="16" fill="#3E7C8A" stroke="#16302E" strokeWidth="3" />
      <ellipse cx="40" cy="81" rx="10" ry="4.5" fill="#EDEFF2" opacity="0.22" />

      {/* arm + pencil */}
      <path d="M74 70 Q86 66 87 52" stroke="#16302E" strokeWidth="3" fill="none" strokeLinecap="round" />
      <g transform="rotate(-10 88 40)">
        <rect x="84" y="18" width="8" height="30" rx="3" fill="#F2A65A" stroke="#16302E" strokeWidth="3" />
        <path d="M84 18 L92 18 L88 7 Z" fill="#EDEFF2" stroke="#16302E" strokeWidth="3" strokeLinejoin="round" />
        <rect x="84" y="15" width="8" height="5" fill="#16302E" />
      </g>

      {/* middle stone */}
      <ellipse cx="50" cy="63" rx="26" ry="13.5" fill="#9FB4C7" stroke="#16302E" strokeWidth="3" />
      <ellipse cx="40" cy="57" rx="8" ry="3.5" fill="#EDEFF2" opacity="0.3" />

      {/* other arm */}
      <path d="M27 70 Q15 66 15 56" stroke="#16302E" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="15" cy="54" r="5" fill="#EDEFF2" stroke="#16302E" strokeWidth="3" />

      {/* scarf */}
      <path
        d="M28 49 Q50 60 72 49 L72 44 Q50 54 28 44 Z"
        fill="#F2A65A"
        stroke="#16302E"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* head stone */}
      <circle cx="50" cy="30" r="21" fill="#EDEFF2" stroke="#16302E" strokeWidth="3.5" />

      {/* cheeks */}
      <ellipse cx="35" cy="35" rx="5.5" ry="3.5" fill="#F2A65A" opacity="0.55" />
      <ellipse cx="65" cy="35" rx="5.5" ry="3.5" fill="#F2A65A" opacity="0.55" />

      {/* eyes */}
      <circle cx="40" cy="28" r="7.5" fill="#FFFFFF" stroke="#16302E" strokeWidth="2.5" />
      <circle cx="60" cy="28" r="7.5" fill="#FFFFFF" stroke="#16302E" strokeWidth="2.5" />
      <circle cx="42" cy="29" r="3.4" fill="#16302E" />
      <circle cx="62" cy="29" r="3.4" fill="#16302E" />
      <circle cx="43.3" cy="27.3" r="1.1" fill="#FFFFFF" />
      <circle cx="63.3" cy="27.3" r="1.1" fill="#FFFFFF" />

      {/* brows */}
      <path d="M33 18 Q40 14.5 46 17.5" stroke="#16302E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M54 17.5 Q60 14.5 67 18" stroke="#16302E" strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* smile */}
      <path d="M40 40 Q50 47 60 40" stroke="#16302E" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}
