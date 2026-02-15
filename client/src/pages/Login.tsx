import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Lock, ArrowRight } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState } from "react";

export default function Login() {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setLocation("/");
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
            <Lock className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="text-2xl font-display tracking-wide">SENTINEL ACCESS</CardTitle>
          <CardDescription>Enter your secure credentials to continue</CardDescription>
        </CardHeader>
        <form onSubmit={handleLogin}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Identity ID</Label>
              <Input id="email" type="email" placeholder="t.alrasheed@inertia.com" required className="bg-background/50 border-input/50" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Security Key</Label>
                <Link href="/forgot-password">
                  <a className="text-xs text-primary hover:underline">Forgot key?</a>
                </Link>
              </div>
              <Input id="password" type="password" required className="bg-background/50 border-input/50" />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_15px_-3px_var(--color-primary)]" disabled={isLoading}>
              {isLoading ? "Authenticating..." : "Establish Secure Connection"}
              {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
            </Button>
            <div className="text-center text-xs text-muted-foreground">
              Don't have clearance?{" "}
              <Link href="/register">
                <a className="text-primary hover:underline">Request Access</a>
              </Link>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
