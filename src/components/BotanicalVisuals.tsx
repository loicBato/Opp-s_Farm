import React, { useState } from 'react';
import { Sprout } from 'lucide-react';
import { ProductIllustrationKind } from '../types/farm';

export function OppsFarmLogo({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <span
      className={`inline-block rounded-full overflow-hidden bg-[#16422C] shrink-0 ${className}`}
    >
      <img
        src="/assets/aistudio/opps-farm-logo-cropped.jpg"
        alt="Logo Opp’s-Farm"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover"
      />
    </span>
  );
}

interface FarmImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

export function FarmImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  priority = false,
  fallbackLabel = "Opp's Farm",
}: FarmImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E4EDE5] to-[#D1E0D3] text-[#16422C] p-6 text-center ${className}`}
      >
        <Sprout className="w-8 h-8 mb-2 opacity-75" aria-hidden="true" />
        <span className="text-sm font-medium">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export function ProductIllustration({
  kind,
  className = 'w-full h-full',
}: {
  kind: ProductIllustrationKind;
  className?: string;
}) {
  switch (kind) {
    case 'papaya':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#EDF3EC" />
          <path
            d="M112 72C138 52 178 62 192 98C206 134 190 182 152 192C116 200 84 176 80 140C76 106 90 86 112 72Z"
            fill="#E07A22"
          />
          <path
            d="M118 76C140 60 172 68 184 100C196 132 182 174 150 182"
            stroke="#52B788"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
            opacity="0.6"
          />
          <path
            d="M178 86C202 82 230 98 238 130C244 158 228 190 198 196C174 200 156 182 156 154C156 122 162 90 178 86Z"
            fill="#F4A236"
          />
          <ellipse cx="198" cy="142" rx="18" ry="34" transform="rotate(10 198 142)" fill="#D95326" />
          <circle cx="195" cy="130" r="3" fill="#2D1E17" />
          <circle cx="203" cy="136" r="3" fill="#2D1E17" />
          <circle cx="194" cy="144" r="3" fill="#2D1E17" />
          <circle cx="202" cy="150" r="3" fill="#2D1E17" />
          <circle cx="196" cy="158" r="3" fill="#2D1E17" />
          <path d="M112 72C106 58 100 50 92 48" stroke="#2D6A4F" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'sweet-banana':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#EFF3EB" />
          <path
            d="M84 154C116 182 184 176 226 124C234 114 234 102 224 98C214 94 202 106 184 126C158 152 116 154 92 140C84 136 78 148 84 154Z"
            fill="#EAB308"
          />
          <path
            d="M98 128C128 154 190 146 226 98C234 88 232 76 222 72C212 70 202 82 186 100C162 126 124 128 104 114C96 110 90 122 98 128Z"
            fill="#FACC15"
          />
          <path
            d="M214 76L228 62"
            stroke="#5C4033"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'plantain':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#ECF2EC" />
          <path
            d="M74 162C118 196 198 184 242 122C248 112 246 98 236 94C226 90 214 104 194 128C164 160 116 164 84 146C74 140 66 154 74 162Z"
            fill="#65A30D"
          />
          <path
            d="M88 134C130 166 204 152 242 92C248 82 244 70 234 66C224 64 212 76 194 98C166 130 124 134 96 118C88 112 80 126 88 134Z"
            fill="#84CC16"
          />
          <path d="M232 70L246 54" stroke="#3F6212" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );
    case 'onion':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#EEF3EE" />
          <path d="M132 82C102 92 84 120 88 150C92 178 116 194 144 194C172 194 196 178 200 150C204 120 186 92 156 82L144 58L132 82Z" fill="#9D4EDD" opacity="0.2" />
          <path d="M132 84C102 94 86 122 90 150C94 176 116 192 144 192C172 192 194 176 198 150C202 122 186 94 156 84L144 58L132 84Z" fill="#9A3448" />
          <path d="M144 58C136 94 136 160 144 192M144 58C158 96 160 158 144 192" stroke="#F5D0C5" strokeWidth="1.8" opacity="0.45" fill="none" />
          <circle cx="212" cy="158" r="32" fill="#B85D19" />
          <path d="M212 126L208 106L218 126Z" fill="#9A4B11" />
        </svg>
      );
    case 'beetroot':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#EDF3EC" />
          <path d="M160 102V54M160 88C138 78 126 58 134 42C152 48 160 66 160 88ZM160 84C182 74 194 54 186 38C168 44 160 62 160 84Z" stroke="#2D6A4F" strokeWidth="4" strokeLinecap="round" fill="#40916C" />
          <path d="M160 100C124 100 104 126 112 156C118 180 144 192 160 206C176 192 202 180 208 156C216 126 196 100 160 100Z" fill="#7F1D3A" />
          <ellipse cx="144" cy="134" rx="10" ry="16" transform="rotate(-18 144 134)" fill="#A63458" opacity="0.45" />
        </svg>
      );
    case 'peppers':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#EEF3EC" />
          <path d="M98 92C78 92 72 118 78 148C82 172 96 184 114 182C132 184 146 170 150 146C156 116 146 92 126 92C120 92 114 96 112 96C110 96 104 92 98 92Z" fill="#D97706" />
          <path d="M188 86C166 86 158 114 166 148C172 174 188 188 208 186C228 188 242 174 248 146C254 114 244 86 222 86C214 86 208 92 206 92C204 92 196 86 188 86Z" fill="#C83E2B" />
          <path d="M112 92C112 76 118 68 126 66" stroke="#1E563A" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M206 86C206 68 214 60 224 58" stroke="#1E563A" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M148 164C152 176 158 184 164 190" stroke="#16A34A" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );
    case 'chives':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#EBF3EC" />
          <path d="M146 196L116 54" stroke="#2D6A4F" strokeWidth="6" strokeLinecap="round" />
          <path d="M154 196L144 46" stroke="#1B4332" strokeWidth="6.5" strokeLinecap="round" />
          <path d="M162 196L172 48" stroke="#40916C" strokeWidth="6" strokeLinecap="round" />
          <path d="M170 196L200 60" stroke="#2D6A4F" strokeWidth="6" strokeLinecap="round" />
          <path d="M158 196L158 64" stroke="#52B788" strokeWidth="5" strokeLinecap="round" />
          <rect x="138" y="166" width="42" height="9" rx="4" fill="#B45309" />
        </svg>
      );
    case 'chicken':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#EDF3EC" />
          <path d="M98 144C98 112 126 92 164 96C194 98 214 114 218 142C220 166 196 180 160 180C120 180 98 166 98 144Z" fill="#B45309" />
          <circle cx="204" cy="96" r="22" fill="#C2641A" />
          <path d="M224 94L240 100L224 106Z" fill="#EAB308" />
          <path d="M196 74C198 64 208 62 212 72C216 64 224 68 220 78Z" fill="#DC2626" />
          <circle cx="212" cy="92" r="3" fill="#14231B" />
          <path d="M146 180V200M172 180V200" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
          <path d="M96 132L76 112L86 144Z" fill="#92400E" />
        </svg>
      );
    case 'pig':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#F4EFEA" />
          <ellipse cx="158" cy="142" rx="82" ry="52" fill="#D99A9A" />
          <circle cx="225" cy="110" r="38" fill="#E3ADAD" />
          <ellipse cx="250" cy="112" rx="24" ry="18" fill="#C98282" />
          <circle cx="244" cy="108" r="3" fill="#6B4040" />
          <circle cx="257" cy="108" r="3" fill="#6B4040" />
          <path d="M218 78L206 48L232 74Z" fill="#C98282" />
          <path d="M238 76L258 52L256 82Z" fill="#C98282" />
          <circle cx="218" cy="104" r="3.5" fill="#14231B" />
          <path d="M122 184V208M184 184V208" stroke="#A35F5F" strokeWidth="8" strokeLinecap="round" />
          <path d="M82 138C58 128 52 112 62 98C76 110 88 118 94 132Z" fill="#C98282" />
        </svg>
      );
    case 'eggs':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#EEF3EE" />
          <ellipse cx="122" cy="134" rx="34" ry="44" fill="#E9D8C0" />
          <ellipse cx="192" cy="138" rx="34" ry="44" fill="#DFC39D" />
          <ellipse cx="158" cy="124" rx="36" ry="48" fill="#F5EBDD" stroke="#D5B890" strokeWidth="2" />
          <path d="M84 176C124 188 196 188 236 176" stroke="#2D6A4F" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'guinea-fowl':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#ECF2ED" />
          <ellipse cx="154" cy="142" rx="56" ry="38" fill="#374151" />
          <circle cx="136" cy="134" r="3" fill="#E5E7EB" />
          <circle cx="156" cy="128" r="3" fill="#E5E7EB" />
          <circle cx="176" cy="138" r="3" fill="#E5E7EB" />
          <circle cx="144" cy="152" r="3" fill="#E5E7EB" />
          <circle cx="168" cy="154" r="3" fill="#E5E7EB" />
          <path d="M196 126L212 92" stroke="#4B5563" strokeWidth="14" strokeLinecap="round" />
          <circle cx="216" cy="86" r="14" fill="#E5E7EB" />
          <path d="M212 72L218 58L224 72Z" fill="#92400E" />
          <path d="M230 86L242 90L230 94Z" fill="#D97706" />
          <path d="M142 180V198M168 180V198" stroke="#4B5563" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'goat':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#EDF3EC" />
          <rect x="104" y="114" width="102" height="54" rx="24" fill="#8C6239" />
          <path d="M194 120L218 86" stroke="#8C6239" strokeWidth="18" strokeLinecap="round" />
          <ellipse cx="226" cy="86" rx="18" ry="13" fill="#734F2C" />
          <path d="M214 74C204 58 192 54 184 58" stroke="#D1C7B7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M120 166V198M138 166V198M178 166V198M194 166V198" stroke="#734F2C" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 'rabbit':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#EEF3EE" />
          <ellipse cx="148" cy="148" rx="52" ry="34" fill="#D6CFC4" />
          <circle cx="196" cy="122" r="24" fill="#DED8CE" />
          <ellipse cx="186" cy="80" rx="8" ry="26" transform="rotate(-10 186 80)" fill="#D6CFC4" />
          <ellipse cx="204" cy="78" rx="8" ry="26" transform="rotate(8 204 78)" fill="#E7E2DA" />
          <circle cx="96" cy="148" r="12" fill="#F3F1ED" />
          <circle cx="206" cy="118" r="3" fill="#1F2937" />
        </svg>
      );
    case 'goat-milk':
      return (
        <svg viewBox="0 0 320 240" className={className} aria-hidden="true">
          <rect width="320" height="240" fill="#EBF2EC" />
          <path d="M104 184C116 128 142 102 160 102C178 102 204 128 216 184Z" fill="#5C4033" />
          <path d="M126 184C136 146 150 128 160 128C170 128 184 146 194 184Z" fill="#463025" />
          <path d="M160 102V64M160 84C144 78 138 66 142 56C154 60 160 72 160 84ZM160 78C176 72 182 60 178 50C166 54 160 66 160 78Z" stroke="#2D6A4F" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
  }
}
