export interface IconProps {
  className?: string;
  size?: number;
}

function BaseIcon({
  size = 20,
  className,
  children,
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function BrandDumbbellIcon({ size = 16, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <path d="M6 7v10M18 7v10M3 9.5v5M21 9.5v5M6 12h12" />
    </BaseIcon>
  );
}

export function ChevronLeftIcon({ size = 20, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <path d="M15 5l-7 7 7 7" />
    </BaseIcon>
  );
}

export function ChevronRightIcon({ size = 16, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <path d="M9 5l7 7-7 7" />
    </BaseIcon>
  );
}

export function ChevronDownIcon({ size = 16, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <path d="M6 9l6 6 6-6" />
    </BaseIcon>
  );
}

export function CheckIcon({ size = 18, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <path d="M5 13l4 4L19 7" />
    </BaseIcon>
  );
}

export function BoltIcon({ size = 20, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
    </BaseIcon>
  );
}

export function ClockIcon({ size = 24, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </BaseIcon>
  );
}

export function ChartBarsIcon({ size = 24, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <path d="M4 19h16M7 15v4M12 10v9M17 6v13" />
    </BaseIcon>
  );
}

export function RoutineListIcon({ size = 24, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M8 9h8M8 13h5M8 17h3" />
    </BaseIcon>
  );
}

export function UserCircleIcon({ size = 18, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="10" r="3" />
      <path d="M6.8 18.2a6 6 0 0 1 10.4 0" />
    </BaseIcon>
  );
}

export function SlidersIcon({ size = 18, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <path d="M4 7h9M17 7h3M4 17h3M11 17h9M4 12h16" />
      <circle cx="15" cy="7" r="2" />
      <circle cx="9" cy="17" r="2" />
    </BaseIcon>
  );
}

export function LogoutIcon({ size = 18, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="M16 17l5-5-5-5M21 12H9" />
    </BaseIcon>
  );
}

export function MailIcon({ size = 18, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M4 7l8 6 8-6" />
    </BaseIcon>
  );
}

export function LockIcon({ size = 18, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <rect x="5" y="11" width="14" height="10" rx="2.5" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </BaseIcon>
  );
}

export function CalendarIcon({ size = 18, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </BaseIcon>
  );
}

export function RulerIcon({ size = 18, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <path d="M16 4l4 4L8 20l-4-4L16 4z" />
      <path d="M13 7l2 2M10 10l2 2M7 13l2 2" />
    </BaseIcon>
  );
}

export function ScaleIcon({ size = 18, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <path d="M8.5 10.5a3.5 3.5 0 0 1 7 0" />
      <path d="M12 10.5l1.5-2" />
    </BaseIcon>
  );
}

export function AlertCircleIcon({ size = 18, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5M12 16h.01" />
    </BaseIcon>
  );
}

export function SparklesIcon({ size = 20, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <path d="M12 3l1.8 4.8L18.5 9.5l-4.7 1.7L12 16l-1.8-4.8L5.5 9.5l4.7-1.7L12 3z" />
      <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
    </BaseIcon>
  );
}

export function PlayFilledIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 5v14l11-7z" />
    </svg>
  );
}

export function SearchIcon({ size = 18, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </BaseIcon>
  );
}

export function PlusIcon({ size = 18, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <path d="M12 5v14M5 12h14" />
    </BaseIcon>
  );
}

export function EditIcon({ size = 16, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3z" />
      <path d="M13.5 6.5l4 4" />
    </BaseIcon>
  );
}

export function TrashIcon({ size = 16, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </BaseIcon>
  );
}

export function CloseIcon({ size = 18, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <path d="M6 6l12 12M18 6L6 18" />
    </BaseIcon>
  );
}

export function HomeIcon({ size = 20, className }: IconProps) {
  return (
    <BaseIcon size={size} className={className}>
      <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
    </BaseIcon>
  );
}

