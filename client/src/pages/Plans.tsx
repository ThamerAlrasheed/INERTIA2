import { Sidebar } from "@/components/layout/Sidebar";
import { AIChat } from "@/components/layout/AIChat";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, FileText, MoreVertical, Search, Brain } from "lucide-react";
import generatedImage from "@assets/generated_images/dark_abstract_isometric_grid_for_bcp_dashboard_background.png";
import { Link } from "wouter";

const plans = [
  { id: 1, name: "ALPHA-RED", type: "Data Center", owner: "J. Doe", status: "Active", lastAudit: "2d ago", risk: "Low" },
  { id: 2, name: "BETA-BLUE", type: "Cyber Attack", owner: "A. Smith", status: "Draft", lastAudit: "-", risk: "High" },
  { id: 3, name: "GAMMA-GREEN", type: "Pandemic", owner: "HR Dept", status: "Review", lastAudit: "1y ago", risk: "Medium" },
  { id: 4, name: "DELTA-YELLOW", type: "Power Outage", owner: "Ops Team", status: "Active", lastAudit: "1mo ago", risk: "Low" },
];

export default function Plans() {
  return (
    <div className="flex h-screen bg-background text-foreground font-sans overflow-hidden">
      <div className="scanline" />
      <Sidebar />
      <main className="flex-1 overflow-y-auto relative">
        {/* Header */}
        <div className="relative h-32 border-b border-border overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent z-10" />
           <img src={generatedImage} className="absolute inset-0 w-full h-full object-cover opacity-20" />
           <div className="relative z-20 p-8 flex justify-between items-center h-full">
             <div>
               <h2 className="text-2xl font-display font-bold text-white">Recovery Plans</h2>
               <p className="text-muted-foreground">Manage, audit, and validate BCP protocols.</p>
             </div>
             <Link href="/plan/new">
               <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                 <Plus className="h-4 w-4" />
                 Create New Plan
               </Button>
             </Link>
           </div>
        </div>

        <div className="p-8 z-10 relative">
          {/* Search & Filter */}
          <div className="flex gap-4 mb-8">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search plans..." 
                className="w-full bg-card border border-border rounded-md pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <Button variant="outline" className="gap-2 border-primary/30 text-primary hover:bg-primary/10">
              <Brain className="h-4 w-4" />
              AI SLA Validation
            </Button>
          </div>

          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <Card key={plan.id} className="bg-card border-border hover:border-primary/50 transition-colors group cursor-pointer">
                <CardHeader className="flex flex-row items-start justify-between pb-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded bg-secondary text-secondary-foreground">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-lg font-display">{plan.name}</CardTitle>
                      <p className="text-xs text-muted-foreground">{plan.type}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mt-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Owner:</span>
                      <span className="font-mono">{plan.owner}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Status:</span>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        plan.status === 'Active' ? 'bg-green-500/10 text-green-500' :
                        plan.status === 'Draft' ? 'bg-muted text-muted-foreground' :
                        'bg-amber-500/10 text-amber-500'
                      }`}>{plan.status}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Last Audit:</span>
                      <span className="font-mono">{plan.lastAudit}</span>
                    </div>
                    
                    <div className="pt-4 border-t border-border mt-4 flex gap-2">
                      <Button size="sm" variant="outline" className="w-full text-xs">Edit</Button>
                      <Button size="sm" className="w-full text-xs bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground border border-primary/20">
                         Validate
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            {/* Add New Placeholder */}
            <Link href="/plan/new">
              <button className="w-full border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center gap-4 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all h-full min-h-[250px]">
                <div className="h-12 w-12 rounded-full bg-secondary/50 flex items-center justify-center">
                  <Plus className="h-6 w-6" />
                </div>
                <span className="font-medium">Create New Plan</span>
              </button>
            </Link>
          </div>
        </div>
      </main>
      <AIChat />
    </div>
  );
}
