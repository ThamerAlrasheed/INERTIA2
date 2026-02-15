import { Sidebar } from "@/components/layout/Sidebar";
import { AIChat } from "@/components/layout/AIChat";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bell, Lock, User, Shield, Monitor, Smartphone, Mail, Key } from "lucide-react";

export default function Settings() {
  return (
    <div className="flex h-screen bg-[#0f1115] text-gray-100 font-sans overflow-hidden">
      <div className="scanline" />
      <Sidebar />
      <main className="flex-1 overflow-y-auto relative">
        <div className="p-8 max-w-5xl mx-auto space-y-8">
          <div className="border-b border-white/10 pb-6">
            <h1 className="text-3xl font-display font-bold text-white mb-2">Settings</h1>
            <p className="text-gray-400">Manage your account preferences, notifications, and security settings.</p>
          </div>

          <Tabs defaultValue="profile" className="space-y-6">
            <TabsList className="bg-[#16181d] border border-white/10 p-1 h-auto flex-wrap justify-start w-full">
              <TabsTrigger value="profile" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-gray-400 flex gap-2 items-center">
                <User className="h-4 w-4" /> Profile
              </TabsTrigger>
              <TabsTrigger value="notifications" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-gray-400 flex gap-2 items-center">
                <Bell className="h-4 w-4" /> Notifications
              </TabsTrigger>
              <TabsTrigger value="security" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-gray-400 flex gap-2 items-center">
                <Shield className="h-4 w-4" /> Security
              </TabsTrigger>
              <TabsTrigger value="appearance" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-gray-400 flex gap-2 items-center">
                <Monitor className="h-4 w-4" /> Appearance
              </TabsTrigger>
            </TabsList>

            {/* PROFILE TAB */}
            <TabsContent value="profile" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
              <Card className="bg-[#16181d] border-white/10">
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>Update your personal details and contact information.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center gap-6">
                    <Avatar className="h-20 w-20 border-2 border-primary/20">
                      <AvatarImage src="https://github.com/shadcn.png" />
                      <AvatarFallback>TA</AvatarFallback>
                    </Avatar>
                    <div className="space-y-2">
                      <Button variant="outline" className="border-white/10 hover:bg-white/5">Change Avatar</Button>
                      <p className="text-xs text-gray-500">JPG, GIF or PNG. Max size of 800K</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>First Name</Label>
                      <Input defaultValue="Thamer" className="bg-[#0f1115] border-white/10" />
                    </div>
                    <div className="space-y-2">
                      <Label>Last Name</Label>
                      <Input defaultValue="Alrasheed" className="bg-[#0f1115] border-white/10" />
                    </div>
                    <div className="space-y-2">
                      <Label>Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                        <Input defaultValue="t.alrasheed@zain.com" className="bg-[#0f1115] border-white/10 pl-9" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Phone Number</Label>
                      <div className="relative">
                        <Smartphone className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                        <Input defaultValue="+965 9999 8888" className="bg-[#0f1115] border-white/10 pl-9" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Department</Label>
                      <Input defaultValue="Billing & Revenue Management" className="bg-[#0f1115] border-white/10" disabled />
                    </div>
                    <div className="space-y-2">
                      <Label>Role</Label>
                      <Input defaultValue="Plan Owner / BCP Manager" className="bg-[#0f1115] border-white/10" disabled />
                    </div>
                  </div>
                  
                  <div className="pt-4 flex justify-end">
                    <Button className="bg-primary hover:bg-primary/90">Save Changes</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* NOTIFICATIONS TAB */}
            <TabsContent value="notifications" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
              <Card className="bg-[#16181d] border-white/10">
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                  <CardDescription>Choose how you want to be notified about BCP updates and alerts.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-sm font-medium text-gray-300 uppercase tracking-wider">Drills & Simulations</h3>
                    <div className="flex items-center justify-between p-4 bg-[#0f1115] rounded border border-white/5">
                      <div className="space-y-0.5">
                        <Label className="text-base">Upcoming Drill Alerts</Label>
                        <p className="text-sm text-gray-500">Receive notifications 24h before a scheduled drill.</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-[#0f1115] rounded border border-white/5">
                      <div className="space-y-0.5">
                        <Label className="text-base">Drill Results & Reports</Label>
                        <p className="text-sm text-gray-500">Get emailed when AI completes a drill analysis.</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-sm font-medium text-gray-300 uppercase tracking-wider">Plan Updates</h3>
                    <div className="flex items-center justify-between p-4 bg-[#0f1115] rounded border border-white/5">
                      <div className="space-y-0.5">
                        <Label className="text-base">Plan Approval Status</Label>
                        <p className="text-sm text-gray-500">Notify me when my plans are approved or rejected.</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-[#0f1115] rounded border border-white/5">
                      <div className="space-y-0.5">
                        <Label className="text-base">Review Reminders</Label>
                        <p className="text-sm text-gray-500">Quarterly reminders to review and update vital records.</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* SECURITY TAB */}
            <TabsContent value="security" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
              <Card className="bg-[#16181d] border-white/10">
                <CardHeader>
                  <CardTitle>Security Settings</CardTitle>
                  <CardDescription>Manage your password and 2-factor authentication.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                   <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>Current Password</Label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                          <Input type="password" placeholder="••••••••" className="bg-[#0f1115] border-white/10 pl-9" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>New Password</Label>
                        <div className="relative">
                          <Key className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                          <Input type="password" placeholder="••••••••" className="bg-[#0f1115] border-white/10 pl-9" />
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <Button variant="outline" className="border-white/10 hover:bg-white/5">Update Password</Button>
                      </div>
                   </div>

                   <div className="border-t border-white/10 pt-6">
                      <div className="flex items-center justify-between">
                         <div>
                           <h3 className="text-lg font-medium">Two-Factor Authentication</h3>
                           <p className="text-sm text-gray-500">Add an extra layer of security to your account.</p>
                         </div>
                         <Button className="bg-green-600 hover:bg-green-700">Enable 2FA</Button>
                      </div>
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
