import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { UserPlus, ArrowLeft } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState } from "react";

export default function Register() {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // UC-3: Sign up request sent to manager
    setTimeout(() => {
      alert("Access request sent to Business Continuity Manager for approval.");
      setLocation("/login");
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      <div className="scanline" />
      
      <Card className="w-full max-w-md border-primary/20 bg-card/50 backdrop-blur-sm shadow-2xl relative z-10">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
        
        <CardHeader className="space-y-1 text-center">
          <div className="mx-auto h-12 w-12 rounded bg-primary/10 flex items-center justify-center mb-4 border border-primary/20">
            <UserPlus className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="text-2xl font-display tracking-wide">REQUEST CLEARANCE</CardTitle>
          <CardDescription>Submit your profile for BCM approval</CardDescription>
        </CardHeader>
        <form onSubmit={handleRegister}>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" placeholder="Abdullah" required className="bg-background/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" placeholder="Al-Mutairi" required className="bg-background/50" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Corporate Email</Label>
              <Input id="email" type="email" placeholder="a.almutairi@inertia.com" required className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Department / Role</Label>
              <Input id="role" placeholder="e.g. Infrastructure Ops" required className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Set Password</Label>
              <Input id="password" type="password" required className="bg-background/50" />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" disabled={isLoading}>
              {isLoading ? "Submitting Request..." : "Submit Request"}
            </Button>
            <Link href="/login">
              <a className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors">
                <ArrowLeft className="h-3 w-3" />
                Return to Login
              </a>
            </Link>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
