import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const base = ({ size = 20, ...props }: IconProps) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false,
  ...props,
});

export const CartIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M3 4h2l2.2 10.4a2 2 0 0 0 2 1.6h7.5a2 2 0 0 0 2-1.55L20.5 8H6" />
    <circle cx="9.5" cy="19.5" r="1.3" />
    <circle cx="17" cy="19.5" r="1.3" />
  </svg>
);

export const UserIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="8.5" r="3.5" />
    <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
  </svg>
);

export const OrdersIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M6 3.5h9l4 4V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" />
    <path d="M14.5 3.5V8h4.2M8.5 12.5h7M8.5 16h4.5" />
  </svg>
);

export const SunIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4" />
  </svg>
);

export const MoonIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
  </svg>
);

export const SearchIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </svg>
);

export const ChevronLeft = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m14.5 6-6 6 6 6" />
  </svg>
);

export const ChevronRight = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m9.5 6 6 6-6 6" />
  </svg>
);

export const CloseIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const CheckIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m5 12.5 4.5 4.5L19 6.5" />
  </svg>
);

export const AlertIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5v5.5M12 16.4v.1" />
  </svg>
);

export const MenuIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const ProductGlyph = ({ icon, size = 48 }: { icon: string; size?: number }) => {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 64 64',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    focusable: false,
  };
  switch (icon) {
    case 'monitor':
      return (
        <svg {...common}>
          <rect x="6" y="12" width="52" height="32" rx="3" />
          <path d="M24 52h16M32 44v8" />
        </svg>
      );
    case 'laptop':
      return (
        <svg {...common}>
          <rect x="10" y="10" width="44" height="32" rx="3" />
          <path d="M6 48h52l-4-6H10l-4 6Z" />
        </svg>
      );
    case 'desktop':
      return (
        <svg {...common}>
          <rect x="8" y="8" width="48" height="34" rx="3" />
          <path d="M32 42v10M22 52h20M18 26h28" />
        </svg>
      );
    case 'tablet':
      return (
        <svg {...common}>
          <rect x="16" y="6" width="32" height="52" rx="5" />
          <circle cx="32" cy="52" r=".8" />
        </svg>
      );
    case 'console':
      return (
        <svg {...common}>
          <rect x="8" y="20" width="48" height="26" rx="9" />
          <path d="M20 30v6M17 33h6M42 31h.1M45 35h.1" />
        </svg>
      );
    case 'keyboard':
      return (
        <svg {...common}>
          <rect x="5" y="21" width="54" height="24" rx="4" />
          <path d="M12 28h.1M19 28h.1M26 28h.1M33 28h.1M40 28h.1M47 28h.1M12 36h28M45 36h7" />
        </svg>
      );
    case 'headset':
      return (
        <svg {...common}>
          <path d="M12 34v-3a20 20 0 0 1 40 0v3" />
          <rect x="8" y="32" width="10" height="16" rx="3" />
          <rect x="46" y="32" width="10" height="16" rx="3" />
        </svg>
      );
    case 'mouse':
      return (
        <svg {...common}>
          <rect x="19" y="9" width="26" height="46" rx="13" />
          <path d="M32 9v18" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect x="12" y="10" width="40" height="26" rx="3" />
          <path d="M6 48h52l-4-12H10l-4 12Z" />
        </svg>
      );
  }
};
