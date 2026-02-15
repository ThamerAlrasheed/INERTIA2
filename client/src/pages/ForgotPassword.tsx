import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { KeyRound, ArrowLeft, Mail } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState } from "react";

export default function ForgotPassword() {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // UC-4: Password reset request
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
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
            <KeyRound className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="text-2xl font-display tracking-wide">RECOVER ACCESS</CardTitle>
          <CardDescription>Reset your secure credentials</CardDescription>
        </CardHeader>
        
        {!isSubmitted ? (
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Corporate Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="email" type="email" placeholder="user@inertia.com" required className="bg-background/50 border-input/50 pl-10" />
                </div>
                <p className="text-xs text-muted-foreground">We'll send a secure reset link to your registered email.</p>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" disabled={isLoading}>
                {isLoading ? "Sending Link..." : "Send Reset Link"}
              </Button>
              <Link href="/login">
                <a className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors">
                  <ArrowLeft className="h-3 w-3" />
                  Return to Login
                </a>
              </Link>
            </CardFooter>
          </form>
        ) : (
          <CardContent className="space-y-6 py-6">
            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4 text-center">
              <h3 className="text-green-500 font-medium mb-2">Check your email</h3>
              <p className="text-sm text-muted-foreground">We've sent a password reset link to your email address. Please check your inbox and spam folder.</p>
            </div>
            <Button className="w-full" variant="outline" onClick={() => setLocation("/login")}>
              Return to Login
            </Button>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
