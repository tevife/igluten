type Level = "GREEN" | "YELLOW" | "RED";
type BadgeSize = "sm" | "md" | "lg";

interface TrafficLightBadgeProps {
  level: Level;
  size?: BadgeSize;
  showIcon?: boolean;
  pulse?: boolean;
  className?: string;
}

const levelConfig: Record<Level, { bg: string; text: string; border: string; label: string; glow: string }> = {
  GREEN: {
    bg: "bg-[var(--color-surface)]",
    text: "text-[var(--color-foreground)]",
    border: "border-[var(--color-border)]",
    label: "Seguro",
    glow: "",
  },
  YELLOW: {
    bg: "bg-[var(--color-surface)]",
    text: "text-[var(--color-foreground)]",
    border: "border-[var(--color-border)]",
    label: "Atenção",
    glow: "",
  },
  RED: {
    bg: "bg-[var(--color-surface)]",
    text: "text-[var(--color-foreground)]",
    border: "border-[var(--color-border)]",
    label: "Evitar",
    glow: "",
  },
};

const sizeConfig: Record<BadgeSize, { padding: string; text: string; icon: string; gap: string }> = {
  sm: { padding: "px-2 py-0.5", text: "text-xs", icon: "w-3 h-3", gap: "gap-1" },
  md: { padding: "px-3 py-1", text: "text-sm", icon: "w-4 h-4", gap: "gap-1.5" },
  lg: { padding: "px-4 py-1.5", text: "text-base", icon: "w-5 h-5", gap: "gap-2" },
};

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}

function AlertIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

const levelIcons: Record<Level, React.FC<{ className?: string }>> = {
  GREEN: CheckIcon,
  YELLOW: AlertIcon,
  RED: XIcon,
};

export function TrafficLightBadge({
  level,
  size = "md",
  showIcon = true,
  pulse = false,
  className = "",
}: TrafficLightBadgeProps) {
  const config = levelConfig[level];
  const sizeStyles = sizeConfig[size];
  const Icon = levelIcons[level];

  return (
    <span
      className={`
        inline-flex items-center font-semibold rounded-full border
        transition-all duration-200
        ${config.bg} ${config.text} ${config.border}
        ${sizeStyles.padding} ${sizeStyles.text} ${sizeStyles.gap}
        ${pulse ? "animate-pulse-soft" : ""}
        ${className}
      `}
      role="status"
      aria-label={`Nível de segurança: ${config.label}`}
    >
      {showIcon && <Icon className={sizeStyles.icon} />}
      {config.label}
    </span>
  );
}

// Compact version for lists
export function TrafficLightDot({ level, className = "" }: { level: Level; className?: string }) {
  const dotColors: Record<Level, string> = {
    GREEN: "bg-[var(--color-primary-700)]",
    YELLOW: "bg-[var(--color-accent-600)]",
    RED: "bg-[var(--color-danger-600)]",
  };

  return (
    <span
      className={`inline-block w-3 h-3 rounded-full ${dotColors[level]} ${className}`}
      role="img"
      aria-label={`Nível: ${levelConfig[level].label}`}
    />
  );
}
