import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Router, Route, Switch } from 'wouter'
import { Toaster } from '@/components/ui/toaster'

// Pages
import Dashboard from '@/pages/dashboard'
import Analytics from '@/pages/analytics'
import Scanner from '@/pages/scanner'
import Bookmakers from '@/pages/bookmakers'
import Learning from '@/pages/learning'
import Plans from '@/pages/plans'
import Affiliate from '@/pages/affiliate'
import Matcher from '@/pages/matcher'
import Landing from '@/pages/landing'
import Portfolio from '@/pages/portfolio'
import BetExecutor from '@/pages/bet-executor'
import WhiteLabel from '@/pages/white-label'
import Integrations from '@/pages/integrations'
import LiveOpportunities from '@/pages/live-opportunities'
import MLPredictions from '@/pages/ml-predictions'
import NotFound from '@/pages/not-found'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
})

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Switch>
          <Route path="/" component={Landing} />
          <Route path="/dashboard" component={Dashboard} />
          <Route path="/analytics" component={Analytics} />
          <Route path="/scanner" component={Scanner} />
          <Route path="/bookmakers" component={Bookmakers} />
          <Route path="/learning" component={Learning} />
          <Route path="/plans" component={Plans} />
          <Route path="/affiliate" component={Affiliate} />
          <Route path="/matcher" component={Matcher} />
          <Route path="/portfolio" component={Portfolio} />
          <Route path="/bet-executor" component={BetExecutor} />
          <Route path="/white-label" component={WhiteLabel} />
          <Route path="/integrations" component={Integrations} />
          <Route path="/opportunities" component={LiveOpportunities} />
          <Route path="/predictions" component={MLPredictions} />
          
          <Route component={NotFound} />
        </Switch>
      </Router>
      <Toaster />
    </QueryClientProvider>
  )
}