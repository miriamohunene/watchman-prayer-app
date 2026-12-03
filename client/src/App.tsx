// WatchMan Sunrise Revival: the app shell stays light and calm so the colorful prayer canvas remains the focal point.
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import { useAuth } from "./_core/hooks/useAuth";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import AccountAccess from "./pages/AccountAccess";
import Home from "./pages/Home";
import Legal from "./pages/Legal";
import Testimonies from "./pages/Testimonies";

function AccountGate() {
  const { isAuthenticated, loading, refresh } = useAuth();

  if (loading) {
    return <main className="account-loading" aria-live="polite">Preparing your WatchMan account…</main>;
  }

  return isAuthenticated ? <Home /> : <AccountAccess onAuthenticated={() => { void refresh(); }} />;
}

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path="/" component={AccountGate} />
      <Route path="/privacy"><Legal kind="privacy" /></Route>
      <Route path="/terms"><Legal kind="terms" /></Route>
      <Route path="/testimonies" component={Testimonies} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
