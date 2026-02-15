import { motion } from "framer-motion";
import { CheckCircle, Circle, Clock, AlertTriangle } from "lucide-react";

interface Step {
  id: string;
  label: string;
  status: "completed" | "in-progress" | "pending" | "error";
  time?: string;
  duration?: string;
}

interface RecoveryTimelineProps {
  steps: Step[];
}

export function RecoveryTimeline({ steps }: RecoveryTimelineProps) {
  return (
    <div className="relative space-y-0">
      {/* Vertical Line */}
      <div className="absolute left-[19px] top-2 bottom-2 w-px bg-border" />

      {steps.map((step, index) => (
        <motion.div
          key={step.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="relative flex gap-4 pb-8 last:pb-0 group"
        >
          <div className="relative z-10 bg-background">
            {step.status === "completed" && <CheckCircle className="h-10 w-10 text-green-500 bg-background p-1" />}
            {step.status === "in-progress" && <Clock className="h-10 w-10 text-blue-500 bg-background p-1 animate-pulse" />}
            {step.status === "pending" && <Circle className="h-10 w-10 text-muted-foreground bg-background p-1" />}
            {step.status === "error" && <AlertTriangle className="h-10 w-10 text-red-500 bg-background p-1" />}
          </div>

          <div className="flex-1 pt-1">
            <div className="flex justify-between items-start">
              <h4 className={`text-sm font-medium ${step.status === 'in-progress' ? 'text-blue-400' : 'text-foreground'}`}>
                {step.label}
              </h4>
              {step.time && <span className="text-xs font-mono text-muted-foreground">{step.time}</span>}
            </div>
            <div className="mt-1 flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                {step.status === "completed" ? "Successfully executed" : 
                 step.status === "in-progress" ? "Execution in progress..." : 
                 step.status === "error" ? "Failed to execute" : "Waiting for previous step"}
              </p>
              {step.duration && <span className="text-[10px] px-1.5 py-0.5 bg-secondary rounded text-secondary-foreground font-mono">{step.duration}</span>}
            </div>
            
            {step.status === "in-progress" && (
              <div className="mt-3 h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-blue-500" 
                  initial={{ width: "0%" }}
                  animate={{ width: "65%" }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
