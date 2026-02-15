import { Sidebar } from "@/components/layout/Sidebar";
import { AIChat } from "@/components/layout/AIChat";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { AlertTriangle, ArrowRight, FileText, PieChart, Activity, Brain, CheckCircle, Clock, Plus, Edit2, Download } from "lucide-react";
import { Link } from "wouter";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Badge } from "@/components/ui/badge";

const data = [
  { name: 'Jan', score: 65 },
  { name: 'Feb', score: 72 },
  { name: 'Mar', score: 70 },
  { name: 'Apr', score: 85 },
  { name: 'May', score: 82 },
  { name: 'Jun', score: 94 },
];

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-background text-foreground font-sans overflow-hidden">
      <div className="scanline" />
      <Sidebar />
      <main className="flex-1 overflow-y-auto relative">
        <div className="p-8 max-w-7xl mx-auto space-y-8">
          
          {/* Welcome Header */}
          <div className="flex justify-between items-end border-b border-border pb-6">
            <div>
              <h1 className="text-3xl font-display font-bold text-foreground mb-2">My Dashboard</h1>
              <p className="text-muted-foreground">Welcome back, Thamer. Here is the status of your Business Continuity Plans.</p>
            </div>
            <div className="flex gap-3">
               <Link href="/plan/new">
                 <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_15px_-3px_var(--color-primary)]">
                   <Plus className="mr-2 h-4 w-4" />
                   Create New Plan
                 </Button>
               </Link>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* SLA Compliance */}
            <Card className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">SLA Compliance</CardTitle>
                <Activity className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground mb-2">94.2%</div>
                <Progress value={94} className="h-2 bg-muted/50 text-green-500" />
                <p className="text-xs text-muted-foreground mt-2">+2.1% from last month</p>
              </CardContent>
            </Card>

            {/* Completeness Score */}
            <Card className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Plan Completeness</CardTitle>
                <PieChart className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground mb-2">78%</div>
                <Progress value={78} className="h-2 bg-muted/50" />
                <p className="text-xs text-muted-foreground mt-2">Missing: Vital Records, Contact List</p>
              </CardContent>
            </Card>

            {/* AI Issues */}
            <Card className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">AI Identified Issues</CardTitle>
                <AlertTriangle className="h-4 w-4 text-amber-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground mb-2">3 Critical</div>
                <div className="space-y-2 mt-3">
                  <div className="flex items-center gap-2 text-xs text-amber-400 bg-amber-500/10 p-2 rounded border border-amber-500/20">
                    <AlertTriangle className="h-3 w-3" />
                    <span>RTO exceeds industry standard</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-red-400 bg-red-500/10 p-2 rounded border border-red-500/20">
                    <AlertTriangle className="h-3 w-3" />
                    <span>Missing vendor contact for Cloud Ops</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Drill Validations Table */}
          <Card className="bg-card border-border overflow-hidden">
            <CardHeader className="bg-primary/5 border-b border-border pb-4">
              <div className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-primary" />
                <CardTitle>AI Drill Readiness Validation</CardTitle>
              </div>
              <CardDescription>Predictive analysis of drill scenarios based on current plan configuration.</CardDescription>
            </CardHeader>
            <div className="p-0">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground uppercase bg-muted/20">
                  <tr>
                    <th className="px-6 py-3">Drill Scenario</th>
                    <th className="px-6 py-3">Linked Plan</th>
                    <th className="px-6 py-3">AI Prediction</th>
                    <th className="px-6 py-3">Estimated RTO</th>
                    <th className="px-6 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {[
                    { name: "Data Center Power Failure", plan: "Billing & Mediation", prediction: "85% Success Rate", rto: "3h 45m", status: "warning" },
                    { name: "Cyberattack (Ransomware)", plan: "VAS Operations", prediction: "92% Success Rate", rto: "2h 15m", status: "success" },
                    { name: "Fiber Cut (North Ring)", plan: "Core Network", prediction: "45% Success Rate", rto: "8h 30m", status: "critical" },
                    { name: "Oracle DB Failover", plan: "Billing & Mediation", prediction: "98% Success Rate", rto: "0h 45m", status: "success" },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-muted/10 transition-colors">
                      <td className="px-6 py-4 font-medium text-foreground">{row.name}</td>
                      <td className="px-6 py-4 text-muted-foreground">{row.plan}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-full bg-muted/20 rounded-full h-1.5 w-16">
                            <div className={`h-1.5 rounded-full ${
                              row.status === 'success' ? 'bg-green-500' : row.status === 'warning' ? 'bg-amber-500' : 'bg-red-500'
                            }`} style={{ width: row.prediction.split('%')[0] + '%' }} />
                          </div>
                          <span className={`text-xs font-bold ${
                              row.status === 'success' ? 'text-green-500' : row.status === 'warning' ? 'text-amber-500' : 'text-red-500'
                          }`}>{row.prediction}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                         <div className="flex items-center gap-1 text-muted-foreground">
                           <Clock className="h-3 w-3" />
                           {row.rto}
                         </div>
                      </td>
                      <td className="px-6 py-4">
                        {row.status === 'success' ? (
                          <Badge variant="outline" className="border-green-500/20 text-green-500 bg-green-500/10">Ready</Badge>
                        ) : row.status === 'warning' ? (
                          <Badge variant="outline" className="border-amber-500/20 text-amber-500 bg-amber-500/10">Needs Review</Badge>
                        ) : (
                          <Badge variant="outline" className="border-red-500/20 text-red-500 bg-red-500/10">Critical Gaps</Badge>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Graph Section */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>System Resilience Trend</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} horizontal={false} opacity={0} />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" tick={{ fill: 'hsl(var(--muted-foreground))' }} axisLine={{ stroke: 'hsl(var(--muted-foreground))', opacity: 0.2 }} tickLine={{ stroke: 'hsl(var(--muted-foreground))', opacity: 0.2 }} />
                  <YAxis stroke="hsl(var(--muted-foreground))" tick={{ fill: 'hsl(var(--muted-foreground))' }} axisLine={{ stroke: 'hsl(var(--muted-foreground))', opacity: 0.2 }} tickLine={{ stroke: 'hsl(var(--muted-foreground))', opacity: 0.2 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))' }}
                    itemStyle={{ color: 'hsl(var(--foreground))' }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#2563eb" fillOpacity={1} fill="url(#colorScore)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Plans Pending Completion */}
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="p-4 border-b border-border flex justify-between items-center">
              <div className="flex items-center gap-2">
                <h3 className="font-medium text-foreground">Plans Pending Completion</h3>
                <Badge variant="secondary" className="text-xs bg-amber-500/10 text-amber-500 border-amber-500/20">Action Required</Badge>
              </div>
            </div>
            <div className="divide-y divide-border">
              {[
                { name: "Customer Care Call Center", status: "Draft", completion: 35, lastEdit: "3 days ago", missing: "Contact List, BIA" },
                { name: "Retail Shop Operations", status: "Draft", completion: 15, lastEdit: "Last week", missing: "Recovery Team" },
              ].map((plan, i) => (
                <div key={i} className="p-4 flex items-center justify-between hover:bg-muted/10 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded bg-amber-500/10 text-amber-500">
                      <AlertTriangle className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-foreground">{plan.name}</h4>
                      <p className="text-xs text-muted-foreground">Missing: <span className="text-amber-500">{plan.missing}</span></p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="w-32 hidden md:block">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Completion</span>
                        <span className="text-foreground">{plan.completion}%</span>
                      </div>
                      <Progress value={plan.completion} className="h-1.5 bg-muted/50" />
                    </div>
                    <span className="text-xs px-2 py-1 rounded font-medium bg-muted/20 text-muted-foreground">
                      {plan.status}
                    </span>
                    <div className="flex items-center gap-1">
                      <Link href="/plan/billing">
                        <Button variant="ghost" size="sm" className="h-8 text-primary hover:text-primary/80 gap-2 font-medium">
                          <ArrowRight className="h-3.5 w-3.5" />
                          <span className="text-xs">Continue</span>
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Plans Table */}
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="p-4 border-b border-border flex justify-between items-center">
              <h3 className="font-medium text-foreground">Active Continuity Plans</h3>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">View All</Button>
            </div>
            <div className="divide-y divide-border">
              {[
                { name: "Billing & Mediation Systems", status: "Draft", completion: 78, lastEdit: "2 hours ago" },
                { name: "VAS Operations Recovery", status: "Review", completion: 92, lastEdit: "Yesterday" },
                { name: "Charging Gateway Failover", status: "Approved", completion: 100, lastEdit: "Oct 24, 2025" },
              ].map((plan, i) => (
                <div key={i} className="p-4 flex items-center justify-between hover:bg-muted/10 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded bg-primary/10 text-primary">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-foreground">{plan.name}</h4>
                      <p className="text-xs text-muted-foreground">Last edited: {plan.lastEdit}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="w-32 hidden md:block">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Completion</span>
                        <span className="text-foreground">{plan.completion}%</span>
                      </div>
                      <Progress value={plan.completion} className="h-1.5 bg-muted/50" />
                    </div>
                    <span className={`text-xs px-2 py-1 rounded font-medium ${
                      plan.status === 'Approved' ? 'bg-green-500/10 text-green-500' :
                      plan.status === 'Review' ? 'bg-blue-500/10 text-blue-500' :
                      'bg-muted/20 text-muted-foreground'
                    }`}>
                      {plan.status}
                    </span>
                    <div className="flex items-center gap-1">
                      <Link href="/plan/billing">
                        <Button variant="ghost" size="sm" className="h-8 text-muted-foreground hover:text-primary gap-2">
                          <Edit2 className="h-3.5 w-3.5" />
                          <span className="text-xs">Edit</span>
                        </Button>
                      </Link>
                      <Button variant="ghost" size="sm" className="h-8 text-muted-foreground hover:text-primary gap-2">
                        <Download className="h-3.5 w-3.5" />
                        <span className="text-xs">Report</span>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <AIChat />
    </div>
  );
}
