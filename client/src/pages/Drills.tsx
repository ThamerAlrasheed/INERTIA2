import { Sidebar } from "@/components/layout/Sidebar";
import { AIChat } from "@/components/layout/AIChat";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Play, Brain, AlertTriangle, CheckCircle, BarChart3, Terminal, RotateCw, Server, Globe, Shield, Activity, Database } from "lucide-react";
import generatedImage from "@assets/generated_images/dark_abstract_isometric_grid_for_bcp_dashboard_background.png";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

export default function Drills() {
  const [simulationState, setSimulationState] = useState<"idle" | "running" | "completed">("idle");
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [activePhase, setActivePhase] = useState(0);

  const phases = [
    { id: 1, name: "Detection & Alert", status: "completed" },
    { id: 2, name: "Primary Isolation", status: "pending" },
    { id: 3, name: "Failover Sequence", status: "pending" },
    { id: 4, name: "Data Integrity Check", status: "pending" },
    { id: 5, name: "Service Restoration", status: "pending" },
  ];

  useEffect(() => {
    if (simulationState === "running") {
      const logSequence = [
        { text: "Initializing Drill Protocol: ALPHA-RED-01...", delay: 0, phase: 0 },
        { text: "Alert sent to Command Center (Ack: 200ms)", delay: 800, phase: 0 },
        { text: "Disconnecting Primary Data Center Link... [OK]", delay: 1800, phase: 1 },
        { text: "Primary Gateway Unreachable. Isolating Subnets...", delay: 2800, phase: 1 },
        { text: "Verifying Failover DNS Propagation...", delay: 4000, phase: 2 },
        { text: "WARNING: High latency detected in Region EU-West (240ms)", delay: 5000, phase: 2 },
        { text: "Switching to Standby Database Cluster...", delay: 6500, phase: 2 },
        { text: "Mounting Read-Replica as Master...", delay: 8000, phase: 3 },
        { text: "Database Integrity Check: PASSED (Checksum: 0x4F2A)", delay: 9500, phase: 3 },
        { text: "Rerouting Traffic via Load Balancer...", delay: 11000, phase: 4 },
        { text: "Services Online. Traffic Flow: 100%", delay: 12500, phase: 4 },
        { text: "Drill Completed Successfully. Generating Report...", delay: 14000, phase: 4 }
      ];
      
      setLogs([]);
      setProgress(0);
      setActivePhase(0);

      let timeouts: NodeJS.Timeout[] = [];

      logSequence.forEach((log, index) => {
        const timeout = setTimeout(() => {
          setLogs(prev => [...prev, log.text]);
          setActivePhase(log.phase);
          setProgress(((index + 1) / logSequence.length) * 100);
          
          if (index === logSequence.length - 1) {
            setTimeout(() => setSimulationState("completed"), 1000);
          }
        }, log.delay);
        timeouts.push(timeout);
      });

      return () => timeouts.forEach(clearTimeout);
    }
  }, [simulationState]);

  return (
    <div className="flex h-screen bg-background text-foreground font-sans overflow-hidden">
      <div className="scanline" />
      <Sidebar />
      <main className="flex-1 overflow-y-auto relative">
         <div className="relative h-32 border-b border-border overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent z-10" />
           <img src={generatedImage} className="absolute inset-0 w-full h-full object-cover opacity-20" />
           <div className="relative z-20 p-8 flex justify-between items-center h-full">
             <div>
               <h2 className="text-2xl font-display font-bold text-white">Simulation Drills</h2>
               <p className="text-muted-foreground">Recorded results of continuity exercises, including pre-assumptions, execution logs, and lessons learned.</p>
             </div>
           </div>
        </div>

        <div className="p-8 z-10 relative space-y-8">
          
          {/* Active Simulation */}
          <div className="rounded-lg border border-primary/30 bg-primary/5 p-6 relative overflow-hidden min-h-[400px] flex flex-col">
            {simulationState === "idle" ? (
              <>
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Brain className="h-32 w-32" />
                </div>
                <div className="relative z-10">
                   <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                     <Brain className="h-5 w-5 text-primary" />
                     AI Pre-Drill Validation (UC-18)
                   </h3>
                   <p className="text-muted-foreground max-w-2xl mb-6">
                     Before initiating the "Data Center Failure" simulation, the AI Agent recommends reviewing the secondary DNS propagation time. Current configuration may lead to a 45s delay exceeding RTO.
                   </p>
                   <div className="flex gap-4">
                     <Button onClick={() => setSimulationState("running")} className="bg-primary text-primary-foreground shadow-[0_0_20px_-5px_var(--color-primary)] hover:shadow-[0_0_30px_-5px_var(--color-primary)] transition-all">
                       <Play className="h-4 w-4 mr-2" />
                       Start Simulation Anyway
                     </Button>
                     <Button variant="outline" className="border-primary/30 text-primary">
                       View AI Recommendations
                     </Button>
                   </div>
                </div>
              </>
            ) : (
              <div className="relative z-10 w-full flex flex-col h-full gap-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-3">
                     <div className={cn("p-2 rounded", simulationState === "running" ? "bg-green-500/20 text-green-500 animate-pulse" : "bg-primary/20 text-primary")}>
                       <Activity className="h-6 w-6" />
                     </div>
                     <div>
                       <h3 className="text-xl font-bold font-display tracking-wide">
                         {simulationState === "running" ? "DRILL SEQUENCE IN PROGRESS" : "DRILL COMPLETED"}
                       </h3>
                       <p className="text-xs text-muted-foreground font-mono">PROTOCOL: ALPHA-RED-01 // FAILOVER TEST</p>
                     </div>
                   </div>
                   {simulationState === "completed" && (
                     <Button onClick={() => setSimulationState("idle")} variant="outline" className="border-white/10 text-gray-400">
                       <RotateCw className="h-4 w-4 mr-2" /> Reset Simulation
                     </Button>
                   )}
                </div>

                {/* Visual Status Grid */}
                <div className="grid grid-cols-4 gap-4">
                  <div className={cn("p-4 rounded border bg-card transition-all duration-500", activePhase >= 1 ? "border-red-500/50 bg-red-500/10" : "border-white/10")}>
                    <div className="text-xs text-muted-foreground uppercase mb-2">Primary DC</div>
                    <div className="flex items-center justify-between">
                      <Server className={cn("h-6 w-6", activePhase >= 1 ? "text-red-500" : "text-green-500")} />
                      <span className={cn("text-xs font-bold px-2 py-1 rounded", activePhase >= 1 ? "bg-red-500/20 text-red-500" : "bg-green-500/20 text-green-500")}>
                        {activePhase >= 1 ? "OFFLINE" : "ONLINE"}
                      </span>
                    </div>
                  </div>
                  <div className={cn("p-4 rounded border bg-card transition-all duration-500", activePhase >= 3 ? "border-green-500/50 bg-green-500/10" : "border-white/10")}>
                    <div className="text-xs text-muted-foreground uppercase mb-2">Secondary DC</div>
                    <div className="flex items-center justify-between">
                      <Database className={cn("h-6 w-6", activePhase >= 3 ? "text-green-500" : "text-gray-500")} />
                      <span className={cn("text-xs font-bold px-2 py-1 rounded", activePhase >= 3 ? "bg-green-500/20 text-green-500" : "bg-white/5 text-gray-500")}>
                        {activePhase >= 3 ? "ACTIVE" : "STANDBY"}
                      </span>
                    </div>
                  </div>
                  <div className={cn("p-4 rounded border bg-card transition-all duration-500", activePhase >= 2 ? "border-blue-500/50 bg-blue-500/10" : "border-white/10")}>
                    <div className="text-xs text-muted-foreground uppercase mb-2">DNS Routing</div>
                    <div className="flex items-center justify-between">
                      <Globe className={cn("h-6 w-6", activePhase >= 2 ? "text-blue-500 animate-spin-slow" : "text-gray-500")} />
                      <span className="text-xs font-mono text-gray-400">TTL: 60s</span>
                    </div>
                  </div>
                  <div className={cn("p-4 rounded border bg-card transition-all duration-500", activePhase >= 4 ? "border-green-500/50 bg-green-500/10" : "border-white/10")}>
                    <div className="text-xs text-muted-foreground uppercase mb-2">Data Integrity</div>
                    <div className="flex items-center justify-between">
                      <Shield className={cn("h-6 w-6", activePhase >= 4 ? "text-green-500" : "text-gray-500")} />
                      <span className={cn("text-xs font-bold", activePhase >= 4 ? "text-green-500" : "text-gray-500")}>
                        {activePhase >= 4 ? "VERIFIED" : "PENDING"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div className="relative py-4">
                  <Progress value={progress} className="h-2 bg-white/10" />
                  <div className="flex justify-between mt-2">
                    {phases.map((phase, idx) => (
                      <div key={idx} className={cn("flex flex-col items-center transition-colors duration-300", idx <= activePhase ? "text-primary" : "text-muted-foreground/30")}>
                        <div className={cn("w-3 h-3 rounded-full mb-1 border-2", idx <= activePhase ? "bg-background border-primary" : "bg-transparent border-muted-foreground/30")} />
                        <span className="text-[10px] uppercase font-bold tracking-wider">{phase.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Terminal Log */}
                <div className="flex-1 bg-black/50 rounded-lg border border-white/10 p-4 font-mono text-sm overflow-y-auto space-y-2 shadow-inner relative">
                  <div className="absolute top-2 right-2 text-[10px] text-gray-600 flex items-center gap-1">
                    <Terminal className="h-3 w-3" />
                    EXEC_LOG_V1
                  </div>
                  {logs.map((log, idx) => (
                    <div key={idx} className={cn(
                      "border-l-2 pl-2 animate-in slide-in-from-left-2 fade-in duration-300",
                      log.includes("WARNING") ? "border-amber-500 text-amber-500" : 
                      log.includes("FAILED") ? "border-red-500 text-red-500" : 
                      "border-green-500/50 text-green-400"
                    )}>
                      <span className="opacity-50 mr-2">[{new Date().toLocaleTimeString()}]</span>
                      {log}
                    </div>
                  ))}
                  {simulationState === "running" && (
                    <div className="animate-pulse text-green-500/50">_</div>
                  )}
                </div>

              </div>
            )}
          </div>

          {/* Past Drills */}
          <h3 className="text-lg font-display font-medium mt-8 mb-4">Post-Drill Evaluations (UC-19)</h3>
          <div className="space-y-4">
            {[
              { name: "Q3 Ransomware Drill", date: "Nov 12, 2025", score: "85%", status: "Passed", finding: "Communication delay in stage 2" },
              { name: "Power Grid Failure", date: "Oct 05, 2025", score: "92%", status: "Passed", finding: "Optimal performance" },
              { name: "API Gateway Outage", date: "Sep 15, 2025", score: "64%", status: "Failed", finding: "Failover failed to trigger auto-scaling" },
            ].map((drill, i) => (
              <Card key={i} className="bg-card border-border">
                <div className="flex items-center p-4 gap-6">
                   <div className="p-3 rounded bg-secondary text-secondary-foreground">
                     <BarChart3 className="h-6 w-6" />
                   </div>
                   <div className="flex-1">
                     <h4 className="font-bold">{drill.name}</h4>
                     <p className="text-sm text-muted-foreground">{drill.date}</p>
                   </div>
                   <div className="text-right px-6 border-x border-border/50">
                     <div className="text-2xl font-mono font-bold">{drill.score}</div>
                     <div className="text-xs text-muted-foreground">AI Score</div>
                   </div>
                   <div className="w-1/3">
                     <div className="flex items-center gap-2 text-sm mb-1">
                       {drill.status === 'Passed' ? <CheckCircle className="h-4 w-4 text-green-500" /> : <AlertTriangle className="h-4 w-4 text-red-500" />}
                       <span className={drill.status === 'Passed' ? 'text-green-500' : 'text-red-500'}>{drill.status}</span>
                     </div>
                     <p className="text-xs text-muted-foreground truncate">
                       AI Finding: {drill.finding}
                     </p>
                   </div>
                   <Button variant="ghost" size="sm">View Report</Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <AIChat />
    </div>
  );
}
