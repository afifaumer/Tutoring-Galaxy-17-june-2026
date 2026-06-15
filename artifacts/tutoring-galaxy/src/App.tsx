import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Layout from "@/components/layout/Layout";
import Home from "@/pages/Home";
import Tutors from "@/pages/Tutors";
import TutorProfile from "@/pages/TutorProfile";
import Assessment from "@/pages/Assessment";
import Leaderboard from "@/pages/Leaderboard";
import RegionPage from "@/pages/RegionPage";
import Contact from "@/pages/Contact";
import About from "@/pages/About";
import GrowingStars from "@/pages/GrowingStars";
import ParentDashboard from "@/pages/ParentDashboard";
import AdminPanel from "@/pages/AdminPanel";
import SubjectPage from "@/pages/SubjectPage";
import Pricing from "@/pages/Pricing";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfService from "@/pages/TermsOfService";
import { BookingProvider } from "@/contexts/BookingContext";
import { CountryProvider } from "@/contexts/CountryContext";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/tutors" component={Tutors} />
        <Route path="/tutors/:slug" component={TutorProfile} />
        <Route path="/assessment" component={Assessment} />
        <Route path="/leaderboard" component={Leaderboard} />
        <Route path="/regions/:region" component={RegionPage} />
        <Route path="/contact" component={Contact} />
        <Route path="/about" component={About} />
        <Route path="/growing-stars" component={GrowingStars} />
        <Route path="/dashboard" component={ParentDashboard} />
        <Route path="/admin" component={AdminPanel} />
        <Route path="/subjects/:subject" component={SubjectPage} />
        <Route path="/pricing" component={Pricing} />
        <Route path="/privacy" component={PrivacyPolicy} />
        <Route path="/terms" component={TermsOfService} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <CountryProvider>
            <BookingProvider>
              <Router />
            </BookingProvider>
          </CountryProvider>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
