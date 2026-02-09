interface SkeletonProps {
    className?: string;
    variant?: "text" | "circular" | "rectangular" | "card";
    width?: string | number;
    height?: string | number;
}

export function Skeleton({
    className = "",
    variant = "text",
    width,
    height,
}: SkeletonProps) {
    const baseStyles = "animate-shimmer bg-[var(--color-neutral-200)]";

    const variantStyles = {
        text: "h-4 rounded-[var(--radius-sm)]",
        circular: "rounded-full aspect-square",
        rectangular: "rounded-[var(--radius-md)]",
        card: "rounded-[var(--radius-xl)] h-48",
    };

    const style: React.CSSProperties = {
        width: width ?? (variant === "text" ? "100%" : undefined),
        height: height ?? undefined,
    };

    return (
        <div
            className={`${baseStyles} ${variantStyles[variant]} ${className}`}
            style={style}
            aria-hidden="true"
        />
    );
}

export function CardSkeleton() {
    return (
        <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 space-y-3">
            <div className="flex items-start justify-between">
                <div className="flex-1 space-y-2">
                    <Skeleton variant="text" width="60%" height={20} />
                    <Skeleton variant="text" width="40%" height={14} />
                </div>
                <Skeleton variant="rectangular" width={64} height={24} />
            </div>
            <div className="space-y-1">
                <div className="flex justify-between">
                    <Skeleton variant="text" width={40} height={12} />
                    <Skeleton variant="text" width={40} height={12} />
                </div>
                <Skeleton variant="rectangular" height={8} />
            </div>
        </div>
    );
}

export function ListSkeleton({ count = 4 }: { count?: number }) {
    return (
        <div className="grid gap-4 sm:grid-cols-2">
            {Array.from({ length: count }).map((_, i) => (
                <CardSkeleton key={i} />
            ))}
        </div>
    );
}
