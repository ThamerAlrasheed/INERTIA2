import { Sidebar } from "@/components/layout/Sidebar";
import { AIChat } from "@/components/layout/AIChat";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Save, FileDown, Send, Plus, Trash2, Paperclip, FileText, MapPin, HardDrive, FolderLock, User, Phone, Mail, Building, Activity, Clock, Shield, AlertTriangle, CheckCircle, Calendar, Users, Target, Layers, Bell, PieChart } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function BCPPlan() {
  const [activeTab, setActiveTab] = useState("overview");
  const [showAddRecord, setShowAddRecord] = useState(false);
  const [showAddContact, setShowAddContact] = useState(false);
  const [showAddMember, setShowAddMember] = useState(false);
  const [showAddProcess, setShowAddProcess] = useState(false);
  const [showAddAttachment, setShowAddAttachment] = useState(false);
  const [showDrillForm, setShowDrillForm] = useState(false);
  const [activeBiaSection, setActiveBiaSection] = useState("processes");

  const [contacts, setContacts] = useState([
    {
      id: 1,
      name: "Emergency Command Center",
      role: "24/7 Hotline",
      org: "Internal",
      email: "bcp.command@inertia.com",
      phone: "+965 112",
      ext: "9999",
      notes: "Primary escalation point for all critical incidents."
    },
    {
      id: 2,
      name: "Oracle Premium Support",
      role: "Vendor Support",
      org: "Oracle Corp",
      email: "support@oracle.com",
      phone: "1-800-ORACLE",
      ext: "",
      notes: "Contract #: KW-9921-A. SLA: 4h response."
    },
    {
      id: 3,
      name: "Yousef Al-Ghanim",
      role: "IT Director",
      org: "Infrastructure",
      email: "y.alghanim@inertia.com",
      phone: "+965 9999 8888",
      ext: "1234",
      notes: "Escalation for infrastructure outages."
    }
  ]);

  const [newContact, setNewContact] = useState({
    name: "",
    role: "",
    org: "",
    email: "",
    phone: "",
    ext: "",
    notes: ""
  });

  const handleAddContact = () => {
    const contact = {
      id: Date.now(),
      name: newContact.name || "New Contact",
      role: newContact.role || "Role",
      org: newContact.org || "Organization",
      email: newContact.email,
      phone: newContact.phone,
      ext: newContact.ext,
      notes: newContact.notes
    };
    setContacts([...contacts, contact]);
    setNewContact({ name: "", role: "", org: "", email: "", phone: "", ext: "", notes: "" });
    setShowAddContact(false);
  };

  const [records, setRecords] = useState([
    {
      id: 1,
      name: "System Architecture Diagrams",
      updated: "2 weeks ago",
      type: "digital",
      primaryLoc: "HQ Server Room, Rack B-04",
      backupLoc: "Iron Mountain Facility, Box #992"
    },
    {
      id: 2,
      name: "Oracle Database Cold Backup",
      updated: "Yesterday",
      type: "hdd",
      primaryLoc: "Storage SAN-01 (Virtual Volume)",
      backupLoc: "Azure Cloud Blob Storage (Encrypted)"
    }
  ]);

  const [newRecord, setNewRecord] = useState({
    name: "",
    type: "digital",
    retention: "",
    primaryLoc: "",
    backupLoc: ""
  });

  const handleAddRecord = () => {
    const record = {
      id: Date.now(),
      name: newRecord.name || "New Vital Record",
      updated: "Just now",
      type: newRecord.type,
      primaryLoc: newRecord.primaryLoc || "Not specified",
      backupLoc: newRecord.backupLoc || "Not specified"
    };
    setRecords([...records, record]);
    setNewRecord({ name: "", type: "digital", retention: "", primaryLoc: "", backupLoc: "" });
    setShowAddRecord(false);
  };

  return (
    <div className="flex h-screen bg-background text-foreground font-sans overflow-hidden">
      <div className="scanline" />
      <Sidebar />
      <main className="flex-1 overflow-y-auto relative">
        {/* Sticky Header */}
        <div className="sticky top-0 z-30 bg-background/95 backdrop-blur border-b border-border p-6 flex justify-between items-center">
          <div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
              <span>My Plans</span>
              <span>/</span>
              <span>Billing & Revenue Management</span>
              <span>/</span>
              <span className="text-foreground">Billing & Mediation Systems</span>
            </div>
            <h1 className="text-2xl font-display font-bold text-foreground">Billing & Mediation Recovery Plan</h1>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="border-border hover:bg-muted/50 text-muted-foreground">
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button variant="outline" className="border-border hover:bg-muted/50 text-muted-foreground">
              <FileDown className="h-4 w-4 mr-2" />
              Export PDF
            </Button>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Send className="h-4 w-4 mr-2" />
              Submit for Approval
            </Button>
          </div>
        </div>

        <div className="p-8 max-w-6xl mx-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
            <div className="sticky top-20 z-20 bg-background/95 backdrop-blur py-2 -mx-2 px-2">
              <TabsList className="w-full justify-start overflow-x-auto flex-nowrap h-14 bg-muted/10 border border-border p-1.5 rounded-full no-scrollbar gap-1">
                {[
                  { id: "overview", label: "Overview", icon: Target },
                  { id: "team", label: "Recovery Team", icon: Users },
                  { id: "contacts", label: "Contact Directory", icon: Phone },
                  { id: "drills", label: "Drills & Simulations", icon: Activity },
                  { id: "bia", label: "Business Impact Analysis", icon: PieChart },
                  { id: "records", label: "Vital Records", icon: HardDrive },
                  { id: "attachments", label: "Attachments", icon: Paperclip },
                  { id: "approval", label: "Approval Summary", icon: CheckCircle }
                ].map((tab) => (
                  <TabsTrigger 
                    key={tab.id} 
                    value={tab.id} 
                    className="rounded-full px-4 h-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md transition-all duration-300 ease-in-out flex items-center gap-2 font-medium text-muted-foreground hover:text-foreground hover:bg-muted/20"
                  >
                    <tab.icon className="h-4 w-4" />
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {/* OVERVIEW TAB */}
            <TabsContent value="overview" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Plan Details</CardTitle>
                  <CardDescription>A structured continuity plan outlining unit scope, ownership, and recovery strategy during operational disruption.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Business Unit Name</Label>
                    <Input defaultValue="Billing & Revenue Management" className="bg-background border-border" />
                  </div>
                  <div className="space-y-2">
                    <Label>Plan Owner</Label>
                    <Input defaultValue="Thamer Alrasheed" className="bg-background border-border" />
                  </div>
                  <div className="space-y-2">
                    <Label>Criticality Level</Label>
                    <Select defaultValue="mission-critical">
                      <SelectTrigger className="bg-background border-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mission-critical">Mission Critical (Tier 1)</SelectItem>
                        <SelectItem value="business-critical">Business Critical (Tier 2)</SelectItem>
                        <SelectItem value="important">Important (Tier 3)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Last Revision Date</Label>
                    <Input type="date" defaultValue="2025-11-15" className="bg-background border-border" />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label>Plan Scope & Objectives</Label>
                    <Textarea 
                      className="bg-background border-border min-h-[100px]" 
                      defaultValue="This plan covers the recovery procedures for the main Billing Mediation servers (BMS-01 to BMS-04) and associated Oracle Databases. It ensures revenue stream continuity during catastrophic data center failure."
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* RECOVERY TEAM TAB */}
            <TabsContent value="team" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
              <Card className="bg-card border-border">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Operations Recovery Team</CardTitle>
                    <CardDescription>Personnel responsible for executing this plan.</CardDescription>
                  </div>
                  <Dialog open={showAddMember} onOpenChange={setShowAddMember}>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline" className="border-border"><Plus className="h-4 w-4 mr-2" /> Add Member</Button>
                    </DialogTrigger>
                    <DialogContent className="bg-card border-border text-foreground">
                      <DialogHeader>
                        <DialogTitle>Add Team Member</DialogTitle>
                        <DialogDescription>Assign a new role to the recovery team.</DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="space-y-2">
                          <Label>Role</Label>
                          <Select>
                            <SelectTrigger className="bg-background border-border">
                              <SelectValue placeholder="Select role" />
                            </SelectTrigger>
                            <SelectContent className="bg-card border-border text-foreground">
                              <SelectItem value="leader">Team Leader</SelectItem>
                              <SelectItem value="alt-leader">Alternate Leader</SelectItem>
                              <SelectItem value="member">Team Member</SelectItem>
                              <SelectItem value="support">Support Staff</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Name</Label>
                          <Input placeholder="Full Name" className="bg-background border-border" />
                        </div>
                        <div className="space-y-2">
                          <Label>Title</Label>
                          <Input placeholder="Job Title" className="bg-background border-border" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Phone</Label>
                            <Input placeholder="+965 ..." className="bg-background border-border" />
                          </div>
                          <div className="space-y-2">
                            <Label>Email</Label>
                            <Input placeholder="@inertia.com" className="bg-background border-border" />
                          </div>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setShowAddMember(false)} className="border-border hover:bg-muted/50 text-muted-foreground">Cancel</Button>
                        <Button onClick={() => setShowAddMember(false)} className="bg-primary text-primary-foreground">Add Member</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { role: "Team Leader", name: "Hamza Alshaya", title: "Head of Ops", phone: "+965 9999 1234", email: "h.alshaya@inertia.com" },
                    { role: "Alternate Leader", name: "Ahmed Abdelbary", title: "Senior Engineer", phone: "+965 9999 5678", email: "a.abdelbary@inertia.com" },
                    { role: "DBA Lead", name: "Sarah Al-Salem", title: "Database Admin", phone: "+965 6666 7890", email: "s.alsalem@inertia.com" },
                  ].map((member, i) => (
                    <div key={i} className="grid grid-cols-12 gap-4 items-center p-4 rounded-lg bg-background border border-border group hover:border-border/80 transition-colors">
                      <div className="col-span-3">
                        <Label className="text-xs text-muted-foreground uppercase">Role</Label>
                        <div className="font-medium text-primary">{member.role}</div>
                      </div>
                      <div className="col-span-3">
                        <Label className="text-xs text-muted-foreground uppercase">Name</Label>
                        <div>{member.name}</div>
                      </div>
                      <div className="col-span-3">
                        <Label className="text-xs text-muted-foreground uppercase">Contact</Label>
                        <div className="text-sm text-muted-foreground">{member.phone}</div>
                        <div className="text-sm text-muted-foreground">{member.email}</div>
                      </div>
                      <div className="col-span-3 text-right flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground" onClick={() => setShowAddMember(true)}><FileText className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-red-500"><Trash2 className="h-4 w-4" /></Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            {/* DRILLS TAB */}
            <TabsContent value="drills" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
              {showDrillForm ? (
                <Card className="bg-card border-border animate-in fade-in slide-in-from-bottom-4">
                   <CardHeader className="border-b border-border pb-4 mb-4">
                     <div className="flex justify-between items-center">
                       <div>
                         <CardTitle>Test and Exercise Scope</CardTitle>
                         <CardDescription>Define the parameters, objectives, and scope for the continuity exercise.</CardDescription>
                       </div>
                       <div className="flex gap-2">
                         <Button variant="outline" onClick={() => setShowDrillForm(false)}>Cancel</Button>
                         <Button>Save Draft</Button>
                         <Button className="bg-green-600 hover:bg-green-700">Publish Drill</Button>
                       </div>
                     </div>
                   </CardHeader>
                   <CardContent className="space-y-6">
                      {/* Unit Name Header */}
                      <div className="bg-muted/10 p-4 rounded border border-border">
                        <Label className="text-xs text-muted-foreground uppercase">Unit Name</Label>
                        <div className="font-medium text-lg">Digital Business Enablement</div>
                      </div>

                      {/* Topic & Objective */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label>Exercise Topic</Label>
                          <Input placeholder="e.g. Database Failover Simulation" className="bg-background border-border" />
                          <div className="pt-4">
                            <Label>Business Continuity Plan Being Exercised</Label>
                            <Input defaultValue="Billing & Mediation Recovery Plan v2.1" className="bg-background border-border mt-2" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Exercise Objective</Label>
                          <Textarea placeholder="Define the primary goals of this exercise..." className="bg-background border-border h-[120px]" />
                          <div className="text-xs text-right text-muted-foreground">2500 characters left</div>
                        </div>
                      </div>

                      {/* Location */}
                      <div className="space-y-2">
                        <Label>Exercise Location</Label>
                        <div className="flex gap-2">
                           <Input placeholder="No resources selected" className="bg-background border-border" readOnly />
                           <Button variant="outline" className="border-dashed border-border"><Plus className="h-4 w-4 mr-2" /> Add</Button>
                        </div>
                      </div>

                      {/* Dates & Times */}
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-background rounded border border-muted/20">
                        <div className="space-y-2">
                          <Label>Exercise Date</Label>
                          <div className="relative">
                            <Input type="date" className="bg-card border-border" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Start Time</Label>
                          <Input type="time" className="bg-card border-border" />
                        </div>
                        <div className="space-y-2">
                          <Label>End Time</Label>
                          <Input type="time" className="bg-card border-border" />
                        </div>
                        <div className="space-y-2">
                          <Label>Failover Duration</Label>
                          <Input placeholder="e.g. 4h 30m" className="bg-card border-border" />
                        </div>
                      </div>

                      {/* Detailed Text Areas Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label>Scope</Label>
                          <Textarea className="bg-background border-border h-24" />
                        </div>
                        <div className="space-y-2">
                          <Label>Failure Scenario</Label>
                          <Textarea className="bg-background border-border h-24" />
                        </div>
                        <div className="space-y-2">
                          <Label>Work-arounds to be followed</Label>
                          <Textarea className="bg-background border-border h-24" />
                        </div>
                        <div className="space-y-2">
                          <Label>Impact</Label>
                          <Textarea className="bg-background border-border h-24" />
                        </div>
                        <div className="space-y-2">
                          <Label>Activity Use Cases in Scope</Label>
                          <Textarea className="bg-background border-border h-24" />
                        </div>
                        <div className="space-y-2">
                          <Label>Roll-Back Plan</Label>
                          <Textarea className="bg-background border-border h-24" />
                        </div>
                        <div className="space-y-2">
                          <Label>Lessons Learned (Post-Drill)</Label>
                          <Textarea className="bg-background border-border h-24" />
                        </div>
                        <div className="space-y-2">
                          <Label>Advisory for Circulation</Label>
                          <Textarea className="bg-background border-border h-24" />
                        </div>
                      </div>

                      {/* Observers */}
                      <div className="space-y-2">
                        <Label>Observers</Label>
                        <div className="flex gap-2">
                           <Input placeholder="No resources selected" className="bg-background border-border" readOnly />
                           <Button variant="outline" className="border-dashed border-border"><Plus className="h-4 w-4 mr-2" /> Add</Button>
                        </div>
                      </div>

                      {/* Attachments Table */}
                      <div className="space-y-2">
                         <div className="flex justify-between items-center">
                           <Label>Attachments</Label>
                           <Button size="sm" className="bg-green-600 hover:bg-green-700 h-7 text-xs">Create New Item</Button>
                         </div>
                         <div className="border border-border rounded bg-background min-h-[100px] flex items-center justify-center text-sm text-muted-foreground">
                           No data available in table
                         </div>
                      </div>
                   </CardContent>
                </Card>
              ) : (
                <Card className="bg-card border-border">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle>Drill Schedule & Configuration</CardTitle>
                      <CardDescription>Plan and configure continuity drills for this specific business unit.</CardDescription>
                    </div>
                    <Button onClick={() => setShowDrillForm(true)} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                      <Plus className="h-4 w-4 mr-2" />
                      Schedule New Drill
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { name: "Annual Data Center Power Down", type: "Full Interruption", date: "Dec 15, 2025", status: "Scheduled" },
                        { name: "Ransomware Response Tabletop", type: "Tabletop", date: "Nov 01, 2025", status: "Completed" },
                      ].map((drill, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-background rounded border border-border hover:bg-muted/10 transition-colors cursor-pointer" onClick={() => setShowDrillForm(true)}>
                          <div className="flex items-center gap-4">
                            <div className="p-2 rounded bg-primary/10 text-primary">
                              <Activity className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium text-foreground">{drill.name}</h4>
                              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                <span>{drill.type}</span>
                                <span>•</span>
                                <span>{drill.date}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className={`text-xs px-2 py-1 rounded font-medium ${
                              drill.status === 'Completed' ? 'bg-green-500/10 text-green-500' : 'bg-blue-500/10 text-blue-500'
                            }`}>
                              {drill.status}
                            </span>
                            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">View Details</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* APPROVAL SUMMARY TAB */}
            <TabsContent value="approval" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Plan Approval Status</CardTitle>
                  <CardDescription>Track the approval workflow and sign-offs for this continuity plan.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Progress Stepper */}
                  <div className="relative">
                    <div className="absolute left-0 top-1/2 w-full h-1 bg-muted/20 -translate-y-1/2" />
                    <div className="relative flex justify-between">
                      <div className="flex flex-col items-center gap-2">
                         <div className="h-8 w-8 rounded-full bg-green-600 flex items-center justify-center text-foreground z-10 ring-4 ring-card">
                           <CheckCircle className="h-5 w-5" />
                         </div>
                         <div className="text-xs font-medium text-green-500">Draft Created</div>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                         <div className="h-8 w-8 rounded-full bg-green-600 flex items-center justify-center text-foreground z-10 ring-4 ring-card">
                           <CheckCircle className="h-5 w-5" />
                         </div>
                         <div className="text-xs font-medium text-green-500">Peer Review</div>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                         <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground z-10 ring-4 ring-card animate-pulse">
                           <Activity className="h-5 w-5" />
                         </div>
                         <div className="text-xs font-medium text-primary">Manager Approval</div>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                         <div className="h-8 w-8 rounded-full bg-muted/20 flex items-center justify-center text-muted-foreground z-10 ring-4 ring-card">
                           <Shield className="h-5 w-5" />
                         </div>
                         <div className="text-xs font-medium text-muted-foreground">BCM Committee</div>
                      </div>
                    </div>
                  </div>

                  {/* Approval History */}
                  <div className="space-y-4">
                    <h3 className="font-medium text-foreground">Approval History</h3>
                    <div className="border border-border rounded bg-background overflow-hidden">
                       <table className="w-full text-sm text-left">
                         <thead className="uppercase bg-muted/10 text-muted-foreground text-xs">
                           <tr>
                             <th className="p-4">Role</th>
                             <th className="p-4">Approver</th>
                             <th className="p-4">Date</th>
                             <th className="p-4">Status</th>
                             <th className="p-4">Comments</th>
                           </tr>
                         </thead>
                         <tbody className="divide-y divide-border">
                           <tr>
                             <td className="p-4 font-medium">Plan Owner</td>
                             <td className="p-4">Thamer Alrasheed</td>
                             <td className="p-4">Nov 12, 2025</td>
                             <td className="p-4"><span className="bg-green-500/10 text-green-500 px-2 py-1 rounded text-xs">Submitted</span></td>
                             <td className="p-4 text-muted-foreground">Initial draft ready for review.</td>
                           </tr>
                           <tr>
                             <td className="p-4 font-medium">Peer Reviewer</td>
                             <td className="p-4">Ahmed Abdelbary</td>
                             <td className="p-4">Nov 14, 2025</td>
                             <td className="p-4"><span className="bg-green-500/10 text-green-500 px-2 py-1 rounded text-xs">Approved</span></td>
                             <td className="p-4 text-muted-foreground">Looks good. Added missing vendor contacts.</td>
                           </tr>
                           <tr>
                             <td className="p-4 font-medium">Unit Manager</td>
                             <td className="p-4">Hamza Alshaya</td>
                             <td className="p-4">-</td>
                             <td className="p-4"><span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs">Pending</span></td>
                             <td className="p-4 text-muted-foreground">-</td>
                           </tr>
                         </tbody>
                       </table>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between p-4 bg-primary/5 border border-primary/20 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-full text-primary">
                         <Bell className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground">Pending Action</h4>
                        <p className="text-sm text-muted-foreground">This plan is currently waiting for Manager Approval.</p>
                      </div>
                    </div>
                    <Button className="bg-primary hover:bg-primary/90">Send Reminder</Button>
                  </div>

                </CardContent>
              </Card>
            </TabsContent>

            {/* BIA TAB */}
            <TabsContent value="bia" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Business Impact Analysis (BIA)</CardTitle>
                  <CardDescription>Assess criticality of business functions and dependencies.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-12 gap-6">
                    {/* BIA Sidebar Navigation */}
                    <div className="col-span-3 border-r border-border pr-6 space-y-2">
                       <Button 
                         variant={activeBiaSection === "processes" ? "default" : "ghost"} 
                         className="w-full justify-start text-left font-medium"
                         onClick={() => setActiveBiaSection("processes")}
                       >
                         <Activity className="h-4 w-4 mr-2" />
                         Critical Processes
                       </Button>
                       <Button 
                         variant={activeBiaSection === "impact" ? "default" : "ghost"} 
                         className="w-full justify-start text-left font-medium"
                         onClick={() => setActiveBiaSection("impact")}
                       >
                         <PieChart className="h-4 w-4 mr-2" />
                         Impact Analysis
                       </Button>
                       <Button 
                         variant={activeBiaSection === "dependencies" ? "default" : "ghost"} 
                         className="w-full justify-start text-left font-medium"
                         onClick={() => setActiveBiaSection("dependencies")}
                       >
                         <Layers className="h-4 w-4 mr-2" />
                         Dependencies
                       </Button>
                       <Button 
                         variant={activeBiaSection === "recovery" ? "default" : "ghost"} 
                         className="w-full justify-start text-left font-medium"
                         onClick={() => setActiveBiaSection("recovery")}
                       >
                         <Clock className="h-4 w-4 mr-2" />
                         Recovery Tasks
                       </Button>
                    </div>

                    {/* BIA Content Area */}
                    <div className="col-span-9 pl-2">
                      {activeBiaSection === "processes" && (
                        <div className="space-y-4 animate-in fade-in">
                          <div className="flex justify-between items-center mb-4">
                             <div>
                               <h3 className="text-lg font-medium">Business Processes</h3>
                               <p className="text-sm text-muted-foreground">Identify key processes and determine their criticality.</p>
                             </div>
                             <Dialog open={showAddProcess} onOpenChange={setShowAddProcess}>
                               <DialogTrigger asChild>
                                 <Button className="bg-green-600 hover:bg-green-700 h-8 text-xs">Create New Item</Button>
                               </DialogTrigger>
                               <DialogContent className="bg-card border-border text-foreground sm:max-w-[600px]">
                                 <DialogHeader>
                                   <DialogTitle>Add Business Process</DialogTitle>
                                   <DialogDescription>Define a new process and assess its initial criticality.</DialogDescription>
                                 </DialogHeader>
                                 <div className="grid gap-4 py-4">
                                   <div className="space-y-2">
                                     <Label>Process Name</Label>
                                     <Input placeholder="e.g. Monthly Billing Cycle" className="bg-background border-border" />
                                   </div>
                                   <div className="grid grid-cols-2 gap-4">
                                     <div className="space-y-2">
                                       <Label>Business Unit</Label>
                                       <Input defaultValue="Billing & Revenue Management" readOnly className="bg-background border-border opacity-50" />
                                     </div>
                                     <div className="space-y-2">
                                       <Label>Criticality</Label>
                                       <Select>
                                         <SelectTrigger className="bg-background border-border">
                                           <SelectValue placeholder="Select Level" />
                                         </SelectTrigger>
                                         <SelectContent className="bg-card border-border text-foreground">
                                           <SelectItem value="p1">P1 - Mission Critical</SelectItem>
                                           <SelectItem value="p2">P2 - Business Critical</SelectItem>
                                           <SelectItem value="p3">P3 - Important</SelectItem>
                                           <SelectItem value="p4">P4 - Routine</SelectItem>
                                         </SelectContent>
                                       </Select>
                                     </div>
                                   </div>
                                   <div className="space-y-2">
                                     <Label>Process Description</Label>
                                     <Textarea placeholder="Describe the process activities..." className="bg-background border-border h-24" />
                                   </div>
                                 </div>
                                 <DialogFooter>
                                   <Button variant="outline" onClick={() => setShowAddProcess(false)} className="border-border hover:bg-muted/10 text-muted-foreground">Cancel</Button>
                                   <Button onClick={() => setShowAddProcess(false)} className="bg-green-600 hover:bg-green-700 text-foreground">Save Process</Button>
                                 </DialogFooter>
                               </DialogContent>
                             </Dialog>
                          </div>
                          
                             <table className="w-full text-sm text-left border border-border rounded-lg overflow-hidden">
                               <thead className="text-xs text-muted-foreground uppercase bg-muted/10">
                                 <tr>
                                   <th className="px-4 py-3 w-20">Actions</th>
                                   <th className="px-4 py-3">Process Name</th>
                                   <th className="px-4 py-3">Unit Name</th>
                                   <th className="px-4 py-3 w-32">Process Criticality</th>
                                 </tr>
                               </thead>
                               <tbody className="divide-y divide-border">
                                 {[
                                   "Contracting", "Project Handover", "Project Management", "Request For Proposal (RFP)", "Research/Study", "RFP Evaluation"
                                 ].map((proc, i) => (
                                   <tr key={i} className="hover:bg-muted/10 transition-colors group">
                                     <td className="px-4 py-3">
                                       <Button size="sm" onClick={() => setShowAddProcess(true)} className="h-6 bg-pink-600 hover:bg-pink-700 text-xs px-2"><FileText className="h-3 w-3 mr-1"/> Edit</Button>
                                     </td>
                                     <td className="px-4 py-3 font-medium">{proc}</td>
                                     <td className="px-4 py-3 text-muted-foreground">Digital Business Enablement</td>
                                     <td className="px-4 py-3">P3</td>
                                   </tr>
                                 ))}
                               </tbody>
                             </table>
                             <div className="mt-4">
                               <Button variant="ghost" size="sm" onClick={() => setShowAddProcess(true)} className="text-blue-400 hover:text-blue-300 text-xs">+ Quick Create Record</Button>
                             </div>
                        </div>
                      )}

                      {activeBiaSection === "impact" && (
                        <div className="space-y-6 animate-in fade-in">
                           <div className="mb-4">
                             <h3 className="text-lg font-medium">Impact Analysis</h3>
                             <p className="text-sm text-muted-foreground">Evaluate financial and operational impact over time.</p>
                           </div>

                           <Card className="bg-muted/5 border-border">
                              <CardHeader className="pb-2">
                                 <CardTitle className="text-xs text-muted-foreground uppercase tracking-wider">Threshold Configuration</CardTitle>
                              </CardHeader>
                              <CardContent>
                                 <div className="grid grid-cols-4 gap-4">
                                    <div className="space-y-1">
                                       <Label className="text-xs">MAO Threshold Level</Label>
                                       <div className="bg-background border border-border p-2 rounded text-sm">More than 1 Week</div>
                                    </div>
                                    <div className="space-y-1">
                                       <Label className="text-xs">RTO Threshold Level</Label>
                                       <div className="bg-background border border-border p-2 rounded text-sm">More than 1 Week</div>
                                    </div>
                                    <div className="space-y-1">
                                       <Label className="text-xs">Process Criticality</Label>
                                       <div className="bg-background border border-border p-2 rounded text-sm">P3</div>
                                    </div>
                                    <div className="space-y-1">
                                       <Label className="text-xs">RPO</Label>
                                       <div className="bg-background border border-border p-2 rounded text-sm h-9"></div>
                                    </div>
                                 </div>
                              </CardContent>
                           </Card>

                           {/* Impact Matrix Header/Legend */}
                           <div className="grid grid-cols-1 bg-emerald-700/20 border border-emerald-700/50 rounded overflow-hidden">
                              {[
                                { label: "Less than KD 10,000", desc: "Insignificant business impact that whilst inconvenient can be managed easily", color: "bg-green-600" },
                                { label: "Less than KD 50,000", desc: "Minor impact that will require some additional resource and management time", color: "bg-lime-500" },
                                { label: "Less than KD 200,000", desc: "Moderate impact that will consume additional management time, resource and cost", color: "bg-amber-500" },
                                { label: "Greater than KD 2 Million", desc: "The viability of the business will be in doubt and the future uncertain", color: "bg-red-600" }
                              ].map((item, i) => (
                                <div key={i} className="flex border-b border-emerald-700/30 last:border-0">
                                   <div className={`${item.color} w-40 p-2 text-[10px] font-bold text-foreground flex items-center`}>{item.label}</div>
                                   <div className="p-2 text-[10px] flex items-center bg-muted/10 flex-1">{item.desc}</div>
                                </div>
                              ))}
                           </div>

                           {/* Impact Rows */}
                           {[
                             "Financial - Loss of Revenue",
                             "Financial - Penalties / Claims",
                             "Financial - Productivity loss",
                             "Financial - Competitive advantage"
                           ].map((category, i) => (
                             <div key={i} className="space-y-2">
                                <h4 className="text-sm font-bold text-blue-400">{category}</h4>
                                <div className="grid grid-cols-6 gap-1">
                                   {["Upto 2 Hrs", "Upto 4 Hrs", "Upto 12 Hrs", "Upto 24 Hrs", "Upto 48 Hrs", "More than 1 Week"].map((time, j) => (
                                     <div key={j} className="space-y-1">
                                        <div className="text-[10px] text-muted-foreground">{time}</div>
                                        <div className={`h-8 rounded flex items-center px-2 text-xs font-bold text-foreground cursor-pointer hover:opacity-80 transition-opacity ${
                                           j === 5 ? (i === 0 ? "bg-amber-500" : i === 3 ? "bg-yellow-400 text-black" : "bg-green-600") : "bg-green-600"
                                        }`}>
                                           {j === 5 && i === 3 ? "2" : j === 5 && i === 0 ? "3" : "1"}
                                        </div>
                                     </div>
                                   ))}
                                </div>
                             </div>
                           ))}
                        </div>
                      )}

                      {activeBiaSection === "dependencies" && (
                        <div className="space-y-8 animate-in fade-in">
                           <div className="mb-4">
                             <h3 className="text-lg font-medium">Dependencies</h3>
                             <p className="text-sm text-muted-foreground">Map internal and external dependencies required for recovery.</p>
                           </div>

                           {/* Internal Dependencies */}
                           <div className="space-y-2">
                              <div className="flex justify-between items-center border-b border-border pb-2">
                                 <h3 className="font-medium text-sm">Internal Dependencies</h3>
                                 <Button size="sm" className="bg-green-600 hover:bg-green-700 h-7 text-xs">Create New Item</Button>
                              </div>
                              <div className="border border-border rounded bg-card overflow-hidden">
                                 <table className="w-full text-xs text-left">
                                   <thead className="uppercase bg-muted/10 text-muted-foreground">
                                     <tr>
                                       <th className="p-3 w-24">Actions</th>
                                       <th className="p-3">Dependency Type</th>
                                       <th className="p-3">Division</th>
                                       <th className="p-3">Department</th>
                                       <th className="p-3">Unit</th>
                                       <th className="p-3 w-48">Justification</th>
                                     </tr>
                                   </thead>
                                   <tbody>
                                     <tr className="bg-muted/10 border-b border-border">
                                       <td className="p-3 flex gap-1">
                                         <Button size="sm" className="h-6 w-12 text-[10px] bg-pink-600">Save</Button>
                                         <Button size="sm" variant="outline" className="h-6 w-12 text-[10px]">Draft</Button>
                                       </td>
                                       <td className="p-3">
                                         <Select defaultValue="depend_on">
                                           <SelectTrigger className="h-7 text-xs bg-background border-border"><SelectValue /></SelectTrigger>
                                           <SelectContent><SelectItem value="depend_on">We depend on</SelectItem></SelectContent>
                                         </Select>
                                       </td>
                                       <td className="p-3"><div className="p-1 bg-background border border-border rounded text-muted-foreground">No resources selected</div></td>
                                       <td className="p-3"><div className="p-1 bg-background border border-border rounded text-muted-foreground">No resources selected</div></td>
                                       <td className="p-3"><div className="p-1 bg-background border border-border rounded text-muted-foreground">No resources selected</div></td>
                                       <td className="p-3"><Textarea className="h-16 bg-background border-border text-xs" /></td>
                                     </tr>
                                   </tbody>
                                 </table>
                                 <div className="p-2">
                                   <Button variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300 text-xs">+ Quick Create Record</Button>
                                 </div>
                              </div>
                           </div>

                           {/* External Dependencies */}
                           <div className="space-y-2">
                              <div className="flex justify-between items-center border-b border-border pb-2">
                                 <h3 className="font-medium text-sm">External Dependencies</h3>
                                 <Button size="sm" className="bg-green-600 hover:bg-green-700 h-7 text-xs">Create New Item</Button>
                              </div>
                              <div className="border border-border rounded bg-card overflow-hidden">
                                 <table className="w-full text-xs text-left">
                                   <thead className="uppercase bg-muted/10 text-muted-foreground">
                                     <tr>
                                       <th className="p-3 w-24">Actions</th>
                                       <th className="p-3">Organization Type</th>
                                       <th className="p-3">Person/Company</th>
                                       <th className="p-3">For what?</th>
                                       <th className="p-3">RTO</th>
                                       <th className="p-3 w-48">Justification</th>
                                     </tr>
                                   </thead>
                                   <tbody>
                                     <tr className="bg-muted/10 border-b border-border">
                                       <td className="p-3 flex gap-1">
                                         <Button size="sm" className="h-6 w-12 text-[10px] bg-pink-600">Save</Button>
                                         <Button size="sm" variant="outline" className="h-6 w-12 text-[10px]">Draft</Button>
                                       </td>
                                       <td className="p-3">
                                         <Select defaultValue="cust">
                                           <SelectTrigger className="h-7 text-xs bg-background border-border"><SelectValue /></SelectTrigger>
                                           <SelectContent><SelectItem value="cust">Customer / Client</SelectItem></SelectContent>
                                         </Select>
                                       </td>
                                       <td className="p-3"><Input className="h-7 text-xs bg-background border-border" /></td>
                                       <td className="p-3"><Input className="h-7 text-xs bg-background border-border" /></td>
                                       <td className="p-3"><Input className="h-7 text-xs bg-background border-border" /></td>
                                       <td className="p-3"><Textarea className="h-16 bg-background border-border text-xs" /></td>
                                     </tr>
                                   </tbody>
                                 </table>
                              </div>
                           </div>
                        </div>
                      )}

                      {activeBiaSection === "recovery" && (
                        <div className="animate-in fade-in space-y-4">
                          <div className="flex justify-between items-center mb-4">
                             <div>
                               <h3 className="text-lg font-medium">Recovery Tasks</h3>
                               <p className="text-sm text-muted-foreground">Detailed steps for recovering business functions.</p>
                             </div>
                             <Button className="bg-green-600 hover:bg-green-700 h-8 text-xs">Create New Item</Button>
                          </div>
                             <table className="w-full text-xs text-left border border-border rounded-lg overflow-hidden">
                               <thead className="uppercase bg-muted/10 text-muted-foreground">
                                 <tr>
                                   <th className="p-3 w-24">Actions</th>
                                   <th className="p-3 w-32">Process Name</th>
                                   <th className="p-3 w-32">Trigger</th>
                                   <th className="p-3">Description of Recovery Task</th>
                                   <th className="p-3 w-32">Role</th>
                                   <th className="p-3 w-24">Timing</th>
                                   <th className="p-3 w-24">Duration</th>
                                 </tr>
                               </thead>
                               <tbody>
                                 <tr className="bg-muted/10">
                                   <td className="p-3 flex gap-1">
                                     <Button size="sm" className="h-6 w-12 text-[10px] bg-pink-600">Save</Button>
                                     <Button size="sm" variant="outline" className="h-6 w-12 text-[10px]">Draft</Button>
                                   </td>
                                   <td className="p-3"><div className="bg-muted/10 p-1 rounded">Contracting</div></td>
                                   <td className="p-3">
                                     <Select>
                                       <SelectTrigger className="h-7 text-xs bg-background border-border"><SelectValue /></SelectTrigger>
                                       <SelectContent><SelectItem value="1">Immediately</SelectItem></SelectContent>
                                     </Select>
                                   </td>
                                   <td className="p-3 relative">
                                     <span className="text-red-500 absolute top-2 left-1 text-xs">*</span>
                                     <Textarea className="h-20 bg-background border-border text-xs ml-2" />
                                   </td>
                                   <td className="p-3">
                                     <Select>
                                       <SelectTrigger className="h-7 text-xs bg-background border-border"><SelectValue /></SelectTrigger>
                                       <SelectContent><SelectItem value="1">Team Lead</SelectItem></SelectContent>
                                     </Select>
                                   </td>
                                   <td className="p-3"><Input className="h-7 text-xs bg-background border-border" /></td>
                                   <td className="p-3"><Input className="h-7 text-xs bg-background border-border" /></td>
                                 </tr>
                               </tbody>
                             </table>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* CONTACTS TAB */}
            <TabsContent value="contacts" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
              <div className="flex justify-between items-center mb-2">
                <div>
                  <h3 className="text-lg font-medium text-foreground">Contact Directory</h3>
                  <p className="text-sm text-muted-foreground">A consolidated list of internal and external contacts required for immediate escalation.</p>
                </div>
                <Dialog open={showAddContact} onOpenChange={setShowAddContact}>
                  <DialogTrigger asChild>
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Contact
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-card border-border text-foreground sm:max-w-[600px]">
                    <DialogHeader>
                      <DialogTitle>Add New Contact</DialogTitle>
                      <DialogDescription className="text-muted-foreground">
                        Add a critical contact for emergency communication.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-6 py-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 space-y-2">
                          <Label htmlFor="c-name">Full Name / Service Name</Label>
                          <Input 
                            id="c-name" 
                            placeholder="e.g. Mohammad Al-Kandari" 
                            className="bg-background border-border"
                            value={newContact.name}
                            onChange={(e) => setNewContact({...newContact, name: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="c-role">Role / Title</Label>
                          <Input 
                            id="c-role" 
                            placeholder="e.g. Senior Engineer" 
                            className="bg-background border-border"
                            value={newContact.role}
                            onChange={(e) => setNewContact({...newContact, role: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="c-org">Organization / Dept</Label>
                          <Input 
                            id="c-org" 
                            placeholder="e.g. IT Operations" 
                            className="bg-background border-border"
                            value={newContact.org}
                            onChange={(e) => setNewContact({...newContact, org: e.target.value})}
                          />
                        </div>
                        <div className="col-span-2 space-y-2">
                          <Label className="text-primary font-bold flex items-center gap-2">
                            <Phone className="h-4 w-4" />
                            Contact Numbers
                          </Label>
                          <div className="grid grid-cols-2 gap-4">
                            <Input 
                              placeholder="Primary Phone" 
                              className="bg-background border-border"
                              value={newContact.phone}
                              onChange={(e) => setNewContact({...newContact, phone: e.target.value})}
                            />
                            <Input 
                              placeholder="Extension (Optional)" 
                              className="bg-background border-border"
                              value={newContact.ext}
                              onChange={(e) => setNewContact({...newContact, ext: e.target.value})}
                            />
                          </div>
                        </div>
                         <div className="col-span-2 space-y-2">
                          <Label htmlFor="c-email">Email Address</Label>
                          <Input 
                            id="c-email" 
                            placeholder="email@example.com" 
                            className="bg-background border-border"
                            value={newContact.email}
                            onChange={(e) => setNewContact({...newContact, email: e.target.value})}
                          />
                        </div>
                        <div className="col-span-2 space-y-2">
                          <Label htmlFor="c-notes">Notes</Label>
                          <Textarea 
                            id="c-notes" 
                            placeholder="Additional availability info or contract details..." 
                            className="bg-background border-border"
                            value={newContact.notes}
                            onChange={(e) => setNewContact({...newContact, notes: e.target.value})}
                          />
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setShowAddContact(false)} className="border-border text-muted-foreground hover:text-foreground hover:bg-muted/10">Cancel</Button>
                      <Button onClick={handleAddContact} className="bg-primary text-primary-foreground">Save Contact</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              <Card className="bg-card border-border">
                <CardContent className="p-0">
                  <div className="divide-y divide-border">
                    {contacts.map((contact) => (
                      <div key={contact.id} className="p-4 hover:bg-muted/10 transition-colors group">
                        <div className="flex justify-between items-start">
                          <div className="flex gap-4">
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                              <User className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-bold text-foreground text-lg">{contact.name}</h4>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <span className="bg-muted/10 px-2 py-0.5 rounded text-xs text-muted-foreground">{contact.org}</span>
                                <span>•</span>
                                <span>{contact.role}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                             <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-400 hover:text-red-300" onClick={() => setContacts(contacts.filter(c => c.id !== contact.id))}><Trash2 className="h-4 w-4" /></Button>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 pl-14">
                           <div className="flex items-center gap-3 text-sm text-muted-foreground">
                             <Phone className="h-4 w-4 text-muted-foreground" />
                             <span className="font-mono">{contact.phone}</span>
                             {contact.ext && <span className="text-xs text-muted-foreground bg-muted/10 px-1 rounded">Ext: {contact.ext}</span>}
                           </div>
                           <div className="flex items-center gap-3 text-sm text-muted-foreground">
                             <Mail className="h-4 w-4 text-muted-foreground" />
                             <span>{contact.email || "N/A"}</span>
                           </div>
                           <div className="text-sm text-muted-foreground italic border-l-2 border-border pl-3">
                             {contact.notes || "No additional notes."}
                           </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* VITAL RECORDS TAB */}
            <TabsContent value="records" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
              <div className="flex justify-between items-center mb-2">
                <div>
                  <h3 className="text-lg font-medium text-foreground">Vital Records Inventory</h3>
                  <p className="text-sm text-muted-foreground">Manage critical data assets, locations, and recovery formats.</p>
                </div>
                <Dialog open={showAddRecord} onOpenChange={setShowAddRecord}>
                  <DialogTrigger asChild>
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Record
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-card border-border text-foreground sm:max-w-[600px]">
                    <DialogHeader>
                      <DialogTitle>Add Vital Record</DialogTitle>
                      <DialogDescription className="text-muted-foreground">
                        Define a new critical record required for business continuity.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-6 py-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 space-y-2">
                          <Label htmlFor="name">Record Name / Description</Label>
                          <Input 
                            id="name" 
                            placeholder="e.g. Customer Master Database Backup" 
                            className="bg-background border-border"
                            value={newRecord.name}
                            onChange={(e) => setNewRecord({...newRecord, name: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="type">Media Type</Label>
                          <Select 
                            value={newRecord.type} 
                            onValueChange={(val) => setNewRecord({...newRecord, type: val})}
                          >
                            <SelectTrigger className="bg-background border-border">
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent className="bg-card border-border text-foreground">
                              <SelectItem value="digital">Digital / Cloud</SelectItem>
                              <SelectItem value="tape">Physical Tape</SelectItem>
                              <SelectItem value="paper">Paper / Hard Copy</SelectItem>
                              <SelectItem value="hdd">External HDD/SSD</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="retention">Retention Period</Label>
                          <Input 
                            id="retention" 
                            placeholder="e.g. 7 Years" 
                            className="bg-background border-border"
                            value={newRecord.retention}
                            onChange={(e) => setNewRecord({...newRecord, retention: e.target.value})}
                          />
                        </div>
                        <div className="col-span-2 space-y-2">
                          <Label className="text-primary font-bold flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            Primary Location
                          </Label>
                          <div className="grid grid-cols-2 gap-4">
                            <Input 
                              placeholder="Building / Site" 
                              className="bg-background border-border"
                              value={newRecord.primaryLoc}
                              onChange={(e) => setNewRecord({...newRecord, primaryLoc: e.target.value})}
                            />
                            {/* Added Room/Rack to primaryLoc logic for simplicity in mock, or could split. 
                                For now, let's just use one field or update logic. 
                                I'll keep it simple and just use the first input to update the 'primaryLoc' state string 
                            */}
                            <Input placeholder="Room / Server / Rack ID" className="bg-background border-border" />
                          </div>
                        </div>
                        <div className="col-span-2 space-y-2">
                          <Label className="text-amber-500 font-bold flex items-center gap-2">
                            <FolderLock className="h-4 w-4" />
                            Off-site / Backup Location
                          </Label>
                          <div className="grid grid-cols-2 gap-4">
                            <Input 
                              placeholder="Off-site Facility" 
                              className="bg-background border-border"
                              value={newRecord.backupLoc}
                              onChange={(e) => setNewRecord({...newRecord, backupLoc: e.target.value})}
                            />
                            <Input placeholder="Access Code / Safe ID" className="bg-background border-border" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setShowAddRecord(false)} className="border-border text-muted-foreground hover:text-foreground hover:bg-muted/10">Cancel</Button>
                      <Button onClick={handleAddRecord} className="bg-primary text-primary-foreground">Save Record</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              <Card className="bg-card border-border">
                <CardContent className="p-0">
                   <div className="divide-y divide-border">
                     {records.map((record) => (
                       <div key={record.id} className="p-4 hover:bg-muted/10 transition-colors group">
                         <div className="flex justify-between items-start mb-2">
                           <div className="flex items-center gap-3">
                              <div className={`p-2 rounded border ${
                                record.type === 'digital' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 
                                record.type === 'hdd' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' : 
                                'bg-amber-500/10 text-amber-400 border-amber-500/20'
                              }`}>
                                {record.type === 'digital' ? <FileText className="h-5 w-5" /> : 
                                 record.type === 'hdd' ? <HardDrive className="h-5 w-5" /> : <Paperclip className="h-5 w-5" />}
                              </div>
                              <div>
                                <h4 className="font-medium text-foreground">{record.name}</h4>
                                <p className="text-xs text-muted-foreground">Updated: {record.updated}</p>
                              </div>
                           </div>
                           <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                             <Button variant="ghost" size="sm" className="h-8 w-8 p-0"><Paperclip className="h-4 w-4" /></Button>
                             <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-400 hover:text-red-300" onClick={() => setRecords(records.filter(r => r.id !== record.id))}><Trash2 className="h-4 w-4" /></Button>
                           </div>
                         </div>
                         
                         <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
                           <div className="space-y-1">
                             <div className="text-xs text-muted-foreground uppercase flex items-center gap-1">
                               <MapPin className="h-3 w-3" /> Primary Location
                             </div>
                             <div className="text-muted-foreground">{record.primaryLoc}</div>
                           </div>
                           <div className="space-y-1">
                             <div className="text-xs text-muted-foreground uppercase flex items-center gap-1">
                               <FolderLock className="h-3 w-3" /> Off-site Backup
                             </div>
                             <div className="text-muted-foreground">{record.backupLoc}</div>
                           </div>
                         </div>
                       </div>
                     ))}
                   </div>
                </CardContent>
                <CardFooter className="bg-background border-t border-border p-2">
                  <Button variant="ghost" className="w-full text-xs text-muted-foreground hover:text-primary">View Archived Records</Button>
                </CardFooter>
              </Card>
            </TabsContent>
            
            {/* ATTACHMENTS TAB */}
             <TabsContent value="attachments" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
              <Card className="bg-card border-border">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Supporting Documents</CardTitle>
                    <CardDescription>Upload network diagrams, call trees, or vendor SLAs.</CardDescription>
                  </div>
                  <Dialog open={showAddAttachment} onOpenChange={setShowAddAttachment}>
                    <DialogTrigger asChild>
                      <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Document
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-card border-border text-foreground">
                      <DialogHeader>
                        <DialogTitle>Upload Document</DialogTitle>
                        <DialogDescription>Attach a relevant file to this plan.</DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="space-y-2">
                          <Label>Document Name</Label>
                          <Input placeholder="e.g. Network Topology Diagram" className="bg-background border-border" />
                        </div>
                        <div className="space-y-2">
                          <Label>Category</Label>
                          <Select>
                            <SelectTrigger className="bg-background border-border">
                              <SelectValue placeholder="Select Category" />
                            </SelectTrigger>
                            <SelectContent className="bg-card border-border text-foreground">
                              <SelectItem value="technical">Technical Diagram</SelectItem>
                              <SelectItem value="policy">Policy/Procedure</SelectItem>
                              <SelectItem value="contact">Contact List</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                           <Label>File</Label>
                           <Input type="file" className="bg-background border-border cursor-pointer" />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setShowAddAttachment(false)} className="border-border hover:bg-muted/10 text-muted-foreground">Cancel</Button>
                        <Button onClick={() => setShowAddAttachment(false)} className="bg-primary text-primary-foreground">Upload</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent>
                   <div 
                     onClick={() => setShowAddAttachment(true)}
                     className="border-2 border-dashed border-border rounded-lg p-10 flex flex-col items-center justify-center text-muted-foreground hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer"
                   >
                      <Paperclip className="h-10 w-10 mb-4" />
                      <p className="text-sm font-medium">Drag and drop files here, or click to browse</p>
                      <p className="text-xs mt-2">PDF, DOCX, XLSX up to 10MB</p>
                   </div>
                   
                   <div className="mt-6 space-y-2">
                     <div className="flex items-center justify-between p-3 bg-background rounded border border-border">
                        <div className="flex items-center gap-3">
                           <FileText className="h-5 w-5 text-blue-400" />
                           <span className="text-sm">Network_Topology_v2.pdf</span>
                        </div>
                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-red-500">Remove</Button>
                     </div>
                   </div>
                </CardContent>
              </Card>
             </TabsContent>

            {/* APPROVAL TAB */}
            <TabsContent value="approval" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Plan Approval Status</CardTitle>
                  <CardDescription>Track the approval workflow and sign-offs for this continuity plan.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Approval Workflow Visualization */}
                  <div className="relative flex justify-between items-center px-8 py-6">
                    {/* Connecting Line */}
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-border -z-10 transform -translate-y-1/2"></div>
                    <div className="absolute top-1/2 left-0 w-1/2 h-0.5 bg-green-500/20 -z-10 transform -translate-y-1/2"></div>

                    {/* Step 1: Draft Created */}
                    <div className="flex flex-col items-center gap-2 bg-card px-2 z-10">
                      <div className="h-10 w-10 rounded-full bg-green-500/10 border-2 border-green-500 flex items-center justify-center text-green-500 shadow-[0_0_15px_-3px_var(--color-green-500)]">
                        <CheckCircle className="h-5 w-5" />
                      </div>
                      <span className="text-sm font-medium text-green-500">Draft Created</span>
                    </div>

                    {/* Step 2: Peer Review */}
                    <div className="flex flex-col items-center gap-2 bg-card px-2 z-10">
                      <div className="h-10 w-10 rounded-full bg-green-500/10 border-2 border-green-500 flex items-center justify-center text-green-500 shadow-[0_0_15px_-3px_var(--color-green-500)]">
                        <CheckCircle className="h-5 w-5" />
                      </div>
                      <span className="text-sm font-medium text-green-500">Peer Review</span>
                    </div>

                    {/* Step 3: Manager Approval */}
                    <div className="flex flex-col items-center gap-2 bg-card px-2 z-10">
                      <div className="relative">
                        <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping"></div>
                        <div className="h-10 w-10 rounded-full bg-primary border-2 border-primary flex items-center justify-center text-primary-foreground shadow-[0_0_15px_-3px_var(--color-primary)] relative z-10">
                          <Activity className="h-5 w-5" />
                        </div>
                      </div>
                      <span className="text-sm font-medium text-primary">Manager Approval</span>
                    </div>

                    {/* Step 4: BCM Committee */}
                    <div className="flex flex-col items-center gap-2 bg-card px-2 z-10">
                      <div className="h-10 w-10 rounded-full bg-muted border-2 border-border flex items-center justify-center text-muted-foreground">
                        <Shield className="h-5 w-5" />
                      </div>
                      <span className="text-sm font-medium text-muted-foreground">BCM Committee</span>
                    </div>
                  </div>

                  {/* Approval History Table */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Approval History</h3>
                    <div className="border border-border rounded-lg overflow-hidden">
                      <table className="w-full text-sm text-left">
                        <thead className="bg-muted/30 text-xs uppercase text-muted-foreground font-medium">
                          <tr>
                            <th className="px-6 py-3">Role</th>
                            <th className="px-6 py-3">Approver</th>
                            <th className="px-6 py-3">Date</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3">Comments</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          <tr>
                            <td className="px-6 py-4 font-medium">Plan Owner</td>
                            <td className="px-6 py-4">Thamer Alrasheed</td>
                            <td className="px-6 py-4">Nov 12, 2025</td>
                            <td className="px-6 py-4">
                              <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-500/10 text-green-500">
                                Submitted
                              </span>
                            </td>
                            <td className="px-6 py-4 text-muted-foreground">Initial draft ready for review.</td>
                          </tr>
                          <tr>
                            <td className="px-6 py-4 font-medium">Peer Reviewer</td>
                            <td className="px-6 py-4">Ahmed Abdelbary</td>
                            <td className="px-6 py-4">Nov 14, 2025</td>
                            <td className="px-6 py-4">
                              <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-500/10 text-green-500">
                                Approved
                              </span>
                            </td>
                            <td className="px-6 py-4 text-muted-foreground">Looks good. Added missing vendor contacts.</td>
                          </tr>
                          <tr>
                            <td className="px-6 py-4 font-medium">Unit Manager</td>
                            <td className="px-6 py-4">Hamza Alshaya</td>
                            <td className="px-6 py-4">-</td>
                            <td className="px-6 py-4">
                              <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-primary/10 text-primary">
                                Pending
                              </span>
                            </td>
                            <td className="px-6 py-4 text-muted-foreground">-</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Pending Action Banner */}
                  <div className="flex items-center justify-between p-4 bg-muted/20 border border-border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Bell className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-medium">Pending Action</h4>
                        <p className="text-sm text-muted-foreground">This plan is currently waiting for Manager Approval.</p>
                      </div>
                    </div>
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Send Reminder</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

          </Tabs>
        </div>
      </main>
      <AIChat context={activeTab} />
    </div>
  );
}
