import { cn } from "@/lib/utils";
import { Server, Database, Cloud, Network, Globe, Shield } from "lucide-react";

const systems = [
  { name: "Primary DB Cluster", status: "operational", icon: Database, uptime: "99.99%" },
  { name: "Auth Service", status: "operational", icon: Shield, uptime: "100%" },
  { name: "API Gateway", status: "degraded", icon: Network, uptime: "98.45%" },
  { name: "Storage SAN-01", status: "operational", icon: Server, uptime: "99.95%" },
  { name: "CDN Edge", status: "operational", icon: Globe, uptime: "99.99%" },
  { name: "Backup Vault", status: "maintenance", icon: Cloud, uptime: "N/A" },
];

export function HealthGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {systems.map((sys) => (
        <div key={sys.name} className="flex items-center gap-4 p-4 rounded-lg border border-border bg-card hover:bg-accent/5 transition-colors">
          <div className={cn(
            "p-2.5 rounded-md",
            sys.status === 'operational' ? "bg-green-500/10 text-green-500" :
            sys.status === 'degraded' ? "bg-amber-500/10 text-amber-500" :
            "bg-blue-500/10 text-blue-500"
          )}>
            <sys.icon className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex justify-between mb-1">
              <h4 className="text-sm font-medium truncate">{sys.name}</h4>
              <div className={cn(
                "h-2 w-2 rounded-full mt-1.5",
                sys.status === 'operational' ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" :
                sys.status === 'degraded' ? "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]" :
                "bg-blue-500 animate-pulse"
              )} />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground font-mono">
              <span className="uppercase">{sys.status}</span>
              <span>{sys.uptime}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
