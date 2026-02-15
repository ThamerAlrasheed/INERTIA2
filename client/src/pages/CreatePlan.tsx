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

export default function CreatePlan() {
  const [activeTab, setActiveTab] = useState("overview");
  const [showAddRecord, setShowAddRecord] = useState(false);
  const [showAddContact, setShowAddContact] = useState(false);
  const [showAddMember, setShowAddMember] = useState(false);
  const [showAddProcess, setShowAddProcess] = useState(false);
  const [showAddAttachment, setShowAddAttachment] = useState(false);
  const [showDrillForm, setShowDrillForm] = useState(false);
  const [activeBiaSection, setActiveBiaSection] = useState("processes");

  const [contacts, setContacts] = useState<any[]>([]);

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

  const [records, setRecords] = useState<any[]>([]);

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
              <span className="text-foreground">New Plan</span>
            </div>
            <h1 className="text-2xl font-display font-bold text-foreground">Create New Recovery Plan</h1>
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
              Create Plan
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
                    <Input placeholder="e.g. Finance Operations" className="bg-background border-border" />
                  </div>
                  <div className="space-y-2">
                    <Label>Plan Owner</Label>
                    <Input placeholder="Full Name" className="bg-background border-border" />
                  </div>
                  <div className="space-y-2">
                    <Label>Criticality Level</Label>
                    <Select>
                      <SelectTrigger className="bg-background border-border">
                        <SelectValue placeholder="Select level" />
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
                    <Input type="date" className="bg-background border-border" />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label>Plan Scope & Objectives</Label>
                    <Textarea 
                      className="bg-background border-border min-h-[100px]" 
                      placeholder="Describe the scope and primary objectives of this continuity plan..."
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
                  {contacts.length === 0 ? (
                    <div className="border border-dashed border-border rounded-lg p-8 text-center text-muted-foreground">
                      No team members added yet. Click "Add Member" to start building the recovery team.
                    </div>
                  ) : (
                     contacts.map((member, i) => (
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
                  ))
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* CONTACTS TAB */}
            <TabsContent value="contacts" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
              <Card className="bg-card border-border">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Emergency Contact Directory</CardTitle>
                    <CardDescription>External vendors, emergency services, and key stakeholders.</CardDescription>
                  </div>
                  <Dialog open={showAddContact} onOpenChange={setShowAddContact}>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline" className="border-border"><Plus className="h-4 w-4 mr-2" /> Add Contact</Button>
                    </DialogTrigger>
                    <DialogContent className="bg-card border-border text-foreground">
                      <DialogHeader>
                        <DialogTitle>Add New Contact</DialogTitle>
                        <DialogDescription>Add a critical contact to the directory.</DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Name</Label>
                            <Input 
                              placeholder="Contact Name" 
                              className="bg-background border-border"
                              value={newContact.name}
                              onChange={(e) => setNewContact({...newContact, name: e.target.value})}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Role/Service</Label>
                            <Input 
                              placeholder="e.g. ISP Support" 
                              className="bg-background border-border"
                              value={newContact.role}
                              onChange={(e) => setNewContact({...newContact, role: e.target.value})}
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Organization</Label>
                          <Input 
                            placeholder="Company Name" 
                            className="bg-background border-border"
                            value={newContact.org}
                            onChange={(e) => setNewContact({...newContact, org: e.target.value})}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Phone</Label>
                            <Input 
                              placeholder="+965..." 
                              className="bg-background border-border"
                              value={newContact.phone}
                              onChange={(e) => setNewContact({...newContact, phone: e.target.value})}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Email</Label>
                            <Input 
                              placeholder="email@domain.com" 
                              className="bg-background border-border"
                              value={newContact.email}
                              onChange={(e) => setNewContact({...newContact, email: e.target.value})}
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Notes/SLA</Label>
                          <Textarea 
                            placeholder="Contract details or SLA terms..." 
                            className="bg-background border-border"
                            value={newContact.notes}
                            onChange={(e) => setNewContact({...newContact, notes: e.target.value})}
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setShowAddContact(false)} className="border-border hover:bg-muted/50 text-muted-foreground">Cancel</Button>
                        <Button onClick={handleAddContact} className="bg-primary text-primary-foreground">Save Contact</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent>
                  <div className="border border-dashed border-border rounded-lg p-8 text-center text-muted-foreground">
                    No contacts added yet.
                  </div>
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
                            <Input placeholder="Plan Name" className="bg-background border-border mt-2" />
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
                    <div className="border border-dashed border-border rounded-lg p-8 text-center text-muted-foreground">
                      No drills scheduled.
                    </div>
                  </CardContent>
                </Card>
              )}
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
                      <div className="border border-dashed border-border rounded-lg p-12 text-center text-muted-foreground bg-muted/5 flex flex-col items-center justify-center h-full min-h-[300px]">
                        <div className="p-4 bg-muted/10 rounded-full mb-4">
                          {activeBiaSection === "processes" && <Activity className="h-8 w-8 opacity-50" />}
                          {activeBiaSection === "impact" && <PieChart className="h-8 w-8 opacity-50" />}
                          {activeBiaSection === "dependencies" && <Layers className="h-8 w-8 opacity-50" />}
                          {activeBiaSection === "recovery" && <Clock className="h-8 w-8 opacity-50" />}
                        </div>
                        <h3 className="text-lg font-medium text-foreground mb-2">
                          {activeBiaSection === "processes" && "Define Business Processes"}
                          {activeBiaSection === "impact" && "Impact Assessment"}
                          {activeBiaSection === "dependencies" && "Map Dependencies"}
                          {activeBiaSection === "recovery" && "Recovery Strategies"}
                        </h3>
                        <p className="max-w-md mx-auto mb-6">
                          {activeBiaSection === "processes" && "List all critical business functions and assign initial priority levels."}
                          {activeBiaSection === "impact" && "Evaluate the financial and operational impact of downtime over time."}
                          {activeBiaSection === "dependencies" && "Identify internal and external resources required for operation."}
                          {activeBiaSection === "recovery" && "Outline specific tasks and timelines for restoring services."}
                        </p>
                        <Button variant="outline" className="border-border">
                          <Plus className="h-4 w-4 mr-2" />
                          Start {activeBiaSection === "processes" ? "Assessment" : activeBiaSection}
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* RECORDS TAB */}
            <TabsContent value="records" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
              <Card className="bg-card border-border">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Vital Records Management</CardTitle>
                    <CardDescription>Critical data, documents, and records required for recovery.</CardDescription>
                  </div>
                  <Dialog open={showAddRecord} onOpenChange={setShowAddRecord}>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline" className="border-border"><Plus className="h-4 w-4 mr-2" /> Add Record</Button>
                    </DialogTrigger>
                    <DialogContent className="bg-card border-border text-foreground">
                      <DialogHeader>
                        <DialogTitle>Add Vital Record</DialogTitle>
                        <DialogDescription>Register a new critical record or dataset.</DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="space-y-2">
                          <Label>Record Name</Label>
                          <Input 
                            placeholder="e.g. Customer Database Backup" 
                            className="bg-background border-border"
                            value={newRecord.name}
                            onChange={(e) => setNewRecord({...newRecord, name: e.target.value})}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Type</Label>
                            <Select 
                              value={newRecord.type}
                              onValueChange={(val) => setNewRecord({...newRecord, type: val})}
                            >
                              <SelectTrigger className="bg-background border-border">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="bg-card border-border text-foreground">
                                <SelectItem value="digital">Digital / Cloud</SelectItem>
                                <SelectItem value="physical">Physical / Paper</SelectItem>
                                <SelectItem value="hdd">External Drive / Tape</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label>Retention Policy</Label>
                            <Input 
                              placeholder="e.g. 7 Years" 
                              className="bg-background border-border"
                              value={newRecord.retention}
                              onChange={(e) => setNewRecord({...newRecord, retention: e.target.value})}
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Primary Location</Label>
                          <div className="relative">
                            <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input 
                              className="pl-9 bg-background border-border" 
                              placeholder="Server / Cabinet location"
                              value={newRecord.primaryLoc}
                              onChange={(e) => setNewRecord({...newRecord, primaryLoc: e.target.value})}
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Backup Location</Label>
                          <div className="relative">
                            <Shield className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input 
                              className="pl-9 bg-background border-border" 
                              placeholder="Off-site / Cloud location"
                              value={newRecord.backupLoc}
                              onChange={(e) => setNewRecord({...newRecord, backupLoc: e.target.value})}
                            />
                          </div>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setShowAddRecord(false)} className="border-border hover:bg-muted/50 text-muted-foreground">Cancel</Button>
                        <Button onClick={handleAddRecord} className="bg-primary text-primary-foreground">Add Record</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent>
                  <div className="border border-dashed border-border rounded-lg p-8 text-center text-muted-foreground">
                    No vital records listed.
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* ATTACHMENTS TAB */}
            <TabsContent value="attachments" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
              <Card className="bg-card border-border">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Attachments & Appendices</CardTitle>
                    <CardDescription>Supplementary documents, diagrams, and call trees.</CardDescription>
                  </div>
                  <Button size="sm" variant="outline" className="border-border"><Paperclip className="h-4 w-4 mr-2" /> Upload File</Button>
                </CardHeader>
                <CardContent>
                   <div className="border border-dashed border-border rounded-lg p-12 flex flex-col items-center justify-center text-muted-foreground hover:bg-muted/5 transition-colors cursor-pointer">
                      <FolderLock className="h-12 w-12 mb-4 opacity-50" />
                      <p className="font-medium">Drag and drop files here</p>
                      <p className="text-sm">or click to browse your computer</p>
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
                    
                    {/* Step 1: Draft Created */}
                    <div className="flex flex-col items-center gap-2 bg-card px-2 z-10">
                      <div className="relative">
                        <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping"></div>
                        <div className="h-10 w-10 rounded-full bg-primary border-2 border-primary flex items-center justify-center text-primary-foreground shadow-[0_0_15px_-3px_var(--color-primary)] relative z-10">
                          <CheckCircle className="h-5 w-5" />
                        </div>
                      </div>
                      <span className="text-sm font-medium text-primary">Drafting</span>
                    </div>

                    {/* Step 2: Peer Review */}
                    <div className="flex flex-col items-center gap-2 bg-card px-2 z-10">
                      <div className="h-10 w-10 rounded-full bg-muted border-2 border-border flex items-center justify-center text-muted-foreground">
                        <CheckCircle className="h-5 w-5" />
                      </div>
                      <span className="text-sm font-medium text-muted-foreground">Peer Review</span>
                    </div>

                    {/* Step 3: Manager Approval */}
                    <div className="flex flex-col items-center gap-2 bg-card px-2 z-10">
                      <div className="h-10 w-10 rounded-full bg-muted border-2 border-border flex items-center justify-center text-muted-foreground">
                        <Activity className="h-5 w-5" />
                      </div>
                      <span className="text-sm font-medium text-muted-foreground">Manager Approval</span>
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
                            <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">
                              No approval history available. Complete the plan to submit for review.
                            </td>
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
                        <h4 className="font-medium">Plan In Progress</h4>
                        <p className="text-sm text-muted-foreground">Please complete all required sections before submitting.</p>
                      </div>
                    </div>
                    <Button disabled className="bg-muted text-muted-foreground">Submit for Review</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

          </Tabs>
        </div>
      </main>
      <AIChat />
    </div>
  );
}