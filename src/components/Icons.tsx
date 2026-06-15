// Minimal inline SVG icons so we don't pull in an icon dependency.
import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const base = (props: IconProps) => ({
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  ...props,
})

export const SearchIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-4.3-4.3" />
  </svg>
)

export const PlayIcon = (props: IconProps) => (
  <svg {...base(props)} fill="currentColor" stroke="none">
    <path d="M9.2 5.8v12.4l9.4-6.2-9.4-6.2Z" />
  </svg>
)

export const PauseIcon = (props: IconProps) => (
  <svg {...base(props)} fill="currentColor" stroke="none">
    <path d="M7 5h3.5v14H7V5Zm6.5 0H17v14h-3.5V5Z" />
  </svg>
)

export const RewindIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M10 7H5V2" />
    <path d="M5.4 7.3A8 8 0 1 1 4 12" />
  </svg>
)

export const ForwardIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M14 7h5V2" />
    <path d="M18.6 7.3A8 8 0 1 0 20 12" />
  </svg>
)

export const VolumeIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M4 9v6h4l5 4V5L8 9H4Z" />
    <path d="M16 9.5a4 4 0 0 1 0 5" />
    <path d="M19 7a8 8 0 0 1 0 10" />
  </svg>
)

export const VolumeOffIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M4 9v6h4l5 4V5L8 9H4Z" />
    <path d="m17 9 4 4" />
    <path d="m21 9-4 4" />
  </svg>
)

export const RadioIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="m7 6 10-3" />
    <rect x="4" y="8" width="16" height="11" rx="2" />
    <circle cx="15.5" cy="13.5" r="2.2" />
    <path d="M7.5 12h4" />
    <path d="M7.5 15h3" />
  </svg>
)

export const ArrowRight = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
)

export const ChevronDown = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="m6 9 6 6 6-6" />
  </svg>
)

export const MenuIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
)

export const CloseIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

export const MailIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
)

export const HeartIcon = (props: IconProps) => (
  <svg {...base(props)} fill="currentColor" stroke="none">
    <path d="M12 21s-7.5-4.6-10-9.3C.4 8.4 2 5 5.3 5c2 0 3.4 1.2 4.7 2.8C11.3 6.2 12.7 5 14.7 5 18 5 19.6 8.4 22 11.7 19.5 16.4 12 21 12 21Z" />
  </svg>
)

export const InstagramIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
  </svg>
)

export const YoutubeIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <rect x="2" y="5" width="20" height="14" rx="4" />
    <path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none" />
  </svg>
)

export const GridIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </svg>
)

export const ListIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M8 6h13M8 12h13M8 18h13" />
    <circle cx="3.5" cy="6" r="1.2" fill="currentColor" stroke="none" />
    <circle cx="3.5" cy="12" r="1.2" fill="currentColor" stroke="none" />
    <circle cx="3.5" cy="18" r="1.2" fill="currentColor" stroke="none" />
  </svg>
)

export const ChevronLeft = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="m15 18-6-6 6-6" />
  </svg>
)

export const ChevronRight = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="m9 18 6-6-6-6" />
  </svg>
)

export const DiscordIcon = (props: IconProps) => (
  <svg {...base(props)} fill="currentColor" stroke="none">
    <path d="M19.3 5.4A16.6 16.6 0 0 0 15.1 4l-.3.5c1.4.4 2.6 1 3.7 1.7a13.6 13.6 0 0 0-12 0C7.6 5.5 8.9 4.9 10.2 4.5L9.9 4a16.6 16.6 0 0 0-4.2 1.4C3 9.3 2.2 13.1 2.5 16.8A16.8 16.8 0 0 0 7.7 19l.7-1c-.6-.2-1.2-.5-1.7-.8l.4-.3a11.9 11.9 0 0 0 10 0l.4.3c-.5.3-1.1.6-1.7.8l.7 1a16.7 16.7 0 0 0 5.2-2.2c.4-4.3-.7-8-3.1-11.4ZM9.3 14.5c-.8 0-1.5-.8-1.5-1.7s.7-1.7 1.5-1.7 1.5.8 1.5 1.7-.7 1.7-1.5 1.7Zm5.4 0c-.8 0-1.5-.8-1.5-1.7s.7-1.7 1.5-1.7 1.5.8 1.5 1.7-.7 1.7-1.5 1.7Z" />
  </svg>
)
