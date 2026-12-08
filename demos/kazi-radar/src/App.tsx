import { Footer, Header } from '@/components/SiteChrome'
import { useHashRoute } from '@/lib/navigation'
import About from '@/pages/about'
import Account from '@/pages/account'
import Category from '@/pages/category'
import Dashboard from '@/pages/dashboard'
import Home from '@/pages/home'
import NotFound from '@/pages/notfound'
import Opportunities from '@/pages/opportunities'
import Opportunity from '@/pages/opportunity'
import Resources from '@/pages/resources'
import Submit from '@/pages/submit'
import Telegram from '@/pages/telegram'

function Page() {
  const { path, query } = useHashRoute()
  const seg = path.split('/').filter(Boolean)
  if (seg.length === 0) return <Home />
  if (seg[0] === 'opportunities' && seg.length === 1) return <Opportunities query={query} />
  if (seg[0] === 'opportunities') return <Opportunity slug={seg[1]} />
  if (seg[0] === 'categories' && seg[1]) return <Category slug={seg[1]} />
  if (seg[0] === 'resources') return <Resources />
  if (seg[0] === 'about') return <About />
  if (seg[0] === 'submit') return <Submit />
  if (seg[0] === 'account') return <Account />
  if (seg[0] === 'dashboard') return <Dashboard />
  if (seg[0] === 'telegram') return <Telegram />
  return <NotFound />
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#f8f7f3] text-slate-900 antialiased">
      <Header />
      <Page />
      <Footer />
    </div>
  )
}
