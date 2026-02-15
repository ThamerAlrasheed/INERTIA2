import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  status?: "success" | "warning" | "danger" | "neutral";
  className?: string;
}

export function StatCard({ title, value, subtitle, icon: Icon, trend, trendValue, status = "neutral", className }: StatCardProps) {
  const statusColors = {
    success: "text-green-500",
    warning: "text-amber-500",
    danger: "text-red-500",
    neutral: "text-primary",
  };

  const statusBorders = {
    success: "border-green-500/20 bg-green-500/5",
    warning: "border-amber-500/20 bg-amber-500/5",
    danger: "border-red-500/20 bg-red-500/5",
    neutral: "border-border bg-card",
  };

  return (
    <div className={cn("relative overflow-hidden rounded-lg border p-5 transition-all hover:border-primary/50 group", statusBorders[status], className)}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">{title}</p>
          <h3 className="text-2xl font-bold font-mono mt-1 tracking-tight text-foreground">{value}</h3>
        </div>
        <div className={cn("p-2 rounded-md bg-background/50 border border-white/5", statusColors[status])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      
      {(subtitle || trendValue) && (
        <div className="flex items-center gap-2 mt-2">
          {trendValue && (
            <span className={cn("text-xs font-bold px-1.5 py-0.5 rounded", 
              trend === "up" ? "bg-green-500/20 text-green-500" : 
              trend === "down" ? "bg-red-500/20 text-red-500" : 
              "bg-muted text-muted-foreground"
            )}>
              {trendValue}
            </span>
          )}
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
        </div>
      )}
      
      {/* Decorative corner accent */}
      <div className={cn("absolute -bottom-1 -right-1 w-6 h-6 border-t border-l rounded-tl bg-background/0 transition-all group-hover:border-primary/50 group-hover:w-8 group-hover:h-8", status === 'neutral' ? 'border-border' : `border-${status === 'success' ? 'green' : status === 'warning' ? 'amber' : 'red'}-500/30`)} />
    </div>
  );
}
