import { Sidebar } from "@/components/layout/Sidebar";
import { AIChat } from "@/components/layout/AIChat";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Shield, Users, FileText, Lock } from "lucide-react";
import generatedImage from "@assets/generated_images/dark_abstract_isometric_grid_for_bcp_dashboard_background.png";

const auditLogs = [
  { id: 1, user: "Hamza Alshaya", action: "Modified Plan ALPHA-RED", time: "10:42 AM", ip: "192.168.1.42" },
  { id: 2, user: "Thamer Alrasheed", action: "Approved Access Request #8821", time: "09:15 AM", ip: "192.168.1.15" },
  { id: 3, user: "System AI", action: "Auto-generated Validation Report", time: "08:00 AM", ip: "LOCALHOST" },
  { id: 4, user: "Ahmed Abdelbary", action: "Failed Login Attempt", time: "Yesterday", ip: "10.0.0.5" },
];

export default function Admin() {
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
               <h2 className="text-2xl font-display font-bold text-white">System Administration</h2>
               <p className="text-muted-foreground">Access Control (UC-9) and Audit Logging (UC-10).</p>
             </div>
           </div>
        </div>

        <div className="p-8 z-10 relative space-y-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Access Control */}
            <div className="lg:col-span-1 space-y-6">
              <div className="p-6 border border-border rounded-lg bg-card">
                <div className="flex items-center gap-3 mb-6">
                  <Shield className="h-6 w-6 text-primary" />
                  <h3 className="font-bold text-lg">Access Control</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-secondary/20 rounded border border-border">
                    <div className="flex items-center gap-3">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">User Management</span>
                    </div>
                    <Button size="sm" variant="outline">Manage</Button>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-secondary/20 rounded border border-border">
                    <div className="flex items-center gap-3">
                      <Lock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Role Permissions</span>
                    </div>
                    <Button size="sm" variant="outline">Configure</Button>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-secondary/20 rounded border border-border">
                    <div className="flex items-center gap-3">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Approval Queue</span>
                    </div>
                    <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">3 Pending</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Audit Logs */}
            <div className="lg:col-span-2">
              <div className="p-6 border border-border rounded-lg bg-card h-full">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-lg">Audit Logs (Immutable)</h3>
                  <Button variant="outline" size="sm">Export Logs</Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead className="text-muted-foreground">Timestamp</TableHead>
                      <TableHead className="text-muted-foreground">User / Actor</TableHead>
                      <TableHead className="text-muted-foreground">Action</TableHead>
                      <TableHead className="text-muted-foreground">Source IP</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {auditLogs.map((log) => (
                      <TableRow key={log.id} className="border-border hover:bg-secondary/20">
                        <TableCell className="font-mono text-xs">{log.time}</TableCell>
                        <TableCell className="font-medium text-primary">{log.user}</TableCell>
                        <TableCell>{log.action}</TableCell>
                        <TableCell className="font-mono text-xs text-muted-foreground">{log.ip}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>
        </div>
      </main>
      <AIChat />
    </div>
  );
}
