import React from 'react';

const CAKE_IMAGES: Record<string, string> = {
  'roti-jala': '/assets/aistudio/WhatsApp_Image_2026-11-19_at_23.20.34__2__fb328f54.jpeg',
  'timpan-aceh': '/assets/aistudio/WhatsApp_Image_2026-11-19_at_23.20.33__3__da33c32d.jpeg',
  'kue-rangi': '/assets/aistudio/WhatsApp_Image_2026-11-19_at_23.20.32_a609b029.jpeg',
  'bandros-keju': '/assets/aistudio/WhatsApp_Image_2026-11-19_at_23.20.33_76f1e2a0.jpeg',
  'baytat-bengkulu': '/assets/aistudio/WhatsApp_Image_2026-11-19_at_23.20.33__1__469fbe9a.jpeg',
  'kue-jongkong': '/assets/aistudio/WhatsApp_Image_2026-11-19_at_23.20.33__2__32d51cd7.jpeg',
};

export const CakeIllustration: React.FC<{ cakeId: string; className?: string }> = ({
  cakeId,
  className = 'w-40 h-32',
}) => {
  const src = CAKE_IMAGES[cakeId] || CAKE_IMAGES['roti-jala'];
  return (
    <img
      src={src}
      alt={cakeId}
      loading="lazy"
      className={`${className} object-cover rounded-xl border border-[#E6D5B8] bg-[#FFF9ED]`}
      draggable={false}
    />
  );
};

export const ChefCharacter: React.FC<{
  mood?: 'happy' | 'excited' | 'oops' | 'focus';
  className?: string;
}> = ({ mood = 'happy', className = 'w-28 h-28' }) => {
  return (
    <svg viewBox="0 0 160 160" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Warm background aura */}
      <circle cx="80" cy="86" r="64" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
      {/* Chef Toque Hat */}
      <path
        d="M46 52 C34 46, 36 24, 54 24 C60 12, 100 12, 106 24 C124 24, 126 46, 114 52 Z"
        fill="#FFFFFF"
        stroke="#78350F"
        strokeWidth="3"
      />
      <rect x="46" y="47" width="68" height="14" rx="4" fill="#FFFBEB" stroke="#78350F" strokeWidth="3" />
      <path d="M56 54 H104" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />

      {/* Hair & Ears */}
      <circle cx="42" cy="84" r="9" fill="#FDBA74" stroke="#78350F" strokeWidth="2.5" />
      <circle cx="118" cy="84" r="9" fill="#FDBA74" stroke="#78350F" strokeWidth="2.5" />
      <path d="M44 60 C38 74, 40 96, 46 104" stroke="#3E2723" strokeWidth="8" strokeLinecap="round" />
      <path d="M116 60 C122 74, 120 96, 114 104" stroke="#3E2723" strokeWidth="8" strokeLinecap="round" />

      {/* Face */}
      <rect x="46" y="57" width="68" height="58" rx="28" fill="#FED7AA" stroke="#78350F" strokeWidth="3" />

      {/* Rosy Cheeks */}
      <ellipse cx="58" cy="90" rx="6" ry="3.5" fill="#FB7185" fillOpacity="0.55" />
      <ellipse cx="102" cy="90" rx="6" ry="3.5" fill="#FB7185" fillOpacity="0.55" />

      {/* Eyes by mood */}
      {mood === 'excited' && (
        <>
          <path d="M58 78 L65 73 L72 78" stroke="#3E2723" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M88 78 L95 73 L102 78" stroke="#3E2723" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {mood === 'oops' && (
        <>
          <path d="M58 73 L70 81 M70 73 L58 81" stroke="#3E2723" strokeWidth="3" strokeLinecap="round" />
          <path d="M90 73 L102 81 M102 73 L90 81" stroke="#3E2723" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {(mood === 'happy' || mood === 'focus') && (
        <>
          <circle cx="65" cy="78" r="4.5" fill="#3E2723" />
          <circle cx="95" cy="78" r="4.5" fill="#3E2723" />
          <circle cx="63.5" cy="76.5" r="1.5" fill="#FFFFFF" />
          <circle cx="93.5" cy="76.5" r="1.5" fill="#FFFFFF" />
        </>
      )}

      {/* Mouth by mood */}
      {mood === 'oops' ? (
        <circle cx="80" cy="96" r="5.5" fill="#991B1B" stroke="#3E2723" strokeWidth="2.5" />
      ) : mood === 'excited' ? (
        <path d="M68 92 C72 104, 88 104, 92 92 Z" fill="#E11D48" stroke="#3E2723" strokeWidth="2.5" />
      ) : (
        <path d="M70 93 Q80 102 90 93" stroke="#3E2723" strokeWidth="3" strokeLinecap="round" />
      )}

      {/* Chef Apron & Neckerchief */}
      <path d="M52 116 L108 116 L116 146 L44 146 Z" fill="#EA580C" stroke="#78350F" strokeWidth="3" />
      <path d="M68 115 L80 129 L92 115" fill="#FEF08A" stroke="#78350F" strokeWidth="2.5" />
    </svg>
  );
};

export const IngredientIcon: React.FC<{
  type: 'flour' | 'coconut' | 'sugar' | 'egg' | 'spice' | 'liquid' | 'leaf' | 'butter' | 'fruit' | 'meat';
  className?: string;
}> = ({ type, className = 'w-8 h-8' }) => {
  switch (type) {
    case 'flour':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none">
          <rect x="8" y="10" width="24" height="24" rx="5" fill="#FFFBEB" stroke="#B45309" strokeWidth="2.2" />
          <path d="M12 10 C15 6, 25 6, 28 10" stroke="#B45309" strokeWidth="2.2" />
          <circle cx="20" cy="22" r="5" fill="#FDE68A" />
        </svg>
      );
    case 'coconut':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none">
          <path d="M6 20 C6 30, 34 30, 34 20 Z" fill="#78350F" stroke="#451A03" strokeWidth="2" />
          <ellipse cx="20" cy="20" rx="14" ry="6" fill="#FFFFFF" stroke="#78350F" strokeWidth="2" />
          <ellipse cx="20" cy="20" rx="8" ry="3" fill="#E0F2FE" />
        </svg>
      );
    case 'sugar':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none">
          <rect x="8" y="16" width="12" height="12" rx="2" fill="#92400E" stroke="#451A03" strokeWidth="2" />
          <rect x="18" y="12" width="13" height="13" rx="2" fill="#B45309" stroke="#451A03" strokeWidth="2" />
          <circle cx="15" cy="29" r="2" fill="#F59E0B" />
          <circle cx="26" cy="29" r="2" fill="#F59E0B" />
        </svg>
      );
    case 'egg':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none">
          <ellipse cx="20" cy="22" rx="12" ry="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
          <circle cx="20" cy="22" r="5.5" fill="#F59E0B" />
          <circle cx="18.5" cy="20.5" r="1.5" fill="#FEF08A" />
        </svg>
      );
    case 'leaf':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none">
          <path d="M8 32 C8 16, 20 8, 32 8 C32 20, 24 32, 8 32 Z" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
          <path d="M10 30 L28 12" stroke="#BBF7D0" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'liquid':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none">
          <path d="M11 10 H29 L27 32 H13 Z" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="2.2" />
          <path d="M13 18 Q20 21 27 18" stroke="#FACC15" strokeWidth="2" />
        </svg>
      );
    case 'butter':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none">
          <rect x="7" y="15" width="26" height="14" rx="3" fill="#FACC15" stroke="#B45309" strokeWidth="2.2" />
          <circle cx="14" cy="21" r="2" fill="#CA8A04" />
          <circle cx="24" cy="23" r="2.5" fill="#CA8A04" />
        </svg>
      );
    case 'fruit':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none">
          <circle cx="20" cy="23" r="11" fill="#F59E0B" stroke="#B45309" strokeWidth="2.2" />
          <path d="M16 12 L20 6 L24 12" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'meat':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none">
          <path d="M10 24 C10 14, 24 12, 28 18 L33 24 L27 30 C20 32, 10 30, 10 24 Z" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
        </svg>
      );
    case 'spice':
    default:
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none">
          <circle cx="20" cy="20" r="11" fill="#FDE68A" stroke="#92400E" strokeWidth="2.2" />
          <path d="M20 11 V29 M11 20 H29 M14 14 L26 26 M26 14 L14 26" stroke="#B45309" strokeWidth="2" />
        </svg>
      );
  }
};
