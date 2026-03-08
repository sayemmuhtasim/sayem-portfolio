import { cn } from "@/lib/cn";

export default function GlassCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/10 bg-white/6 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.45)] ring-1 ring-blue-400/10",
        className
      )}
    >
      {children}
    </div>
  );
}