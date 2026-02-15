import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Dashboard from "@/pages/Dashboard";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import ForgotPassword from "@/pages/ForgotPassword";
import Plans from "@/pages/Plans";
import BCPPlan from "@/pages/BCPPlan";
import CreatePlan from "@/pages/CreatePlan";
import Drills from "@/pages/Drills";
import Admin from "@/pages/Admin";
import Help from "@/pages/Help";
import Settings from "@/pages/Settings";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/forgot-password" component={ForgotPassword} />
      
      {/* Authenticated Routes (Mocked) */}
      <Route path="/" component={Dashboard} />
      <Route path="/plans" component={Plans} />
      <Route path="/plan/billing" component={BCPPlan} />
      <Route path="/plan/new" component={CreatePlan} />
      <Route path="/drills" component={Drills} />
      <Route path="/admin" component={Admin} />
      <Route path="/help" component={Help} />
      <Route path="/settings" component={Settings} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

import { ThemeProvider } from "@/components/theme-provider";

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
