import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, Send, X, Sparkles, PanelRightClose, AlertTriangle, Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface AIChatProps {
  context?: string;
}

export function AIChat({ context }: AIChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm your Inertia AI Assistant. I'm analyzing your plan in real-time. How can I help you optimize your BCP?",
      timestamp: new Date(),
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  // Context-aware initial suggestions
  const suggestions = context === "bia" ? [
    "Validate RTO against Tier 1 standards",
    "Identify missing upstream dependencies",
    "Generate impact analysis summary"
  ] : context === "team" ? [
    "Check for role redundancy",
    "Verify contact info completeness",
    "Suggest alternate team leads"
  ] : [
    "Analyze plan completeness",
    "Show outstanding risks",
    "Draft executive summary"
  ];

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newUserMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setInputValue("");

    // Simulate AI response based on context
    setTimeout(() => {
      let response = "I've updated the plan with that information.";
      
      if (context === "bia" && (inputValue.toLowerCase().includes("rto") || inputValue.toLowerCase().includes("validate"))) {
         response = "I've analyzed your RTO of 4 hours. For a Mission Critical (Tier 1) system like Billing, industry standard is typically < 2 hours. I recommend adding a 'Hot Standby' database to reduce this.";
      } else if (context === "team") {
         response = "I notice you only have one DBA listed. Best practice requires at least one alternate for critical roles. Shall I flag this as a gap?";
      }

      const newAiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, newAiMessage]);
    }, 1000);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-[0_0_20px_-5px_var(--color-primary)] bg-primary hover:bg-primary/90 text-primary-foreground z-50 animate-in zoom-in duration-300"
        >
          <Bot className="h-8 w-8" />
        </Button>
      )}

      {/* Side Drawer Panel */}
      <div className={cn(
        "fixed inset-y-0 right-0 w-[400px] bg-background border-l border-border shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}>
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center justify-between bg-card">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-md bg-primary/10 border border-primary/20">
              <Bot className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-foreground">Inertia AI</h3>
              <p className="text-xs text-green-500 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                Active Analysis
              </p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-foreground">
            <PanelRightClose className="h-5 w-5" />
          </Button>
        </div>

        {/* Smart Alerts Section (Context Aware) */}
        <div className="bg-primary/5 p-4 border-b border-border">
          <h4 className="text-xs font-bold text-primary uppercase mb-2 flex items-center gap-2">
            <Sparkles className="h-3 w-3" />
            Active Context Suggestions
          </h4>
          <div className="space-y-2">
             {context === 'bia' && (
               <div className="text-xs bg-card p-2 rounded border border-amber-500/30 text-amber-500 flex gap-2">
                 <AlertTriangle className="h-3 w-3 shrink-0 mt-0.5 text-amber-500" />
                 <span>RTO (4h) exceeds Tier 1 max (2h). Consider redundant pathways.</span>
               </div>
             )}
             <div className="text-xs bg-card p-2 rounded border border-border text-muted-foreground flex gap-2 hover:border-primary/50 cursor-pointer transition-colors">
               <Lightbulb className="h-3 w-3 shrink-0 mt-0.5 text-yellow-500" />
               <span>Auto-fill "Dependencies" based on network topology?</span>
             </div>
          </div>
        </div>

        {/* Chat Area */}
        <ScrollArea className="flex-1 p-4" ref={scrollRef}>
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex gap-3 max-w-[90%]",
                  msg.role === "user" ? "ml-auto flex-row-reverse" : ""
                )}
              >
                <div className={cn(
                  "h-8 w-8 rounded-full flex items-center justify-center shrink-0",
                  msg.role === "user" ? "bg-muted text-foreground" : "bg-primary/10 text-primary"
                )}>
                  {msg.role === "user" ? "You" : <Bot className="h-4 w-4" />}
                </div>
                <div className={cn(
                  "p-3 rounded-lg text-sm",
                  msg.role === "user" 
                    ? "bg-primary text-primary-foreground rounded-tr-none" 
                    : "bg-muted text-foreground border border-border rounded-tl-none"
                )}>
                  {msg.content}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="p-4 border-t border-border bg-card">
          {/* Suggestions Pills */}
          <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide">
            {suggestions.map((s, i) => (
               <button 
                 key={i}
                 onClick={() => setInputValue(s)}
                 className="text-[10px] px-2 py-1 rounded-full bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground whitespace-nowrap transition-colors border border-border"
               >
                 {s}
               </button>
            ))}
          </div>
          
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask Inertia AI..."
              className="bg-background border-border focus-visible:ring-primary text-sm"
            />
            <Button onClick={handleSend} size="icon" className="shrink-0">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
