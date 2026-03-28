interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  neonAccent?: boolean;
  hover?: boolean;
}

export default function GlassCard({ children, className = '', neonAccent = false, hover = false }: GlassCardProps) {
  const baseClasses = "backdrop-blur-xl bg-white/5 rounded-2xl border border-white/10 shadow-2xl";
  const neonClasses = neonAccent ? "shadow-[0_0_30px_rgba(59,130,246,0.3)]" : "";
  const hoverClasses = hover ? "transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:shadow-[0_0_40px_rgba(59,130,246,0.4)] hover:-translate-y-1" : "";

  return (
    <div className={`${baseClasses} ${neonClasses} ${hoverClasses} ${className}`}>
      {children}
    </div>
  );
}
