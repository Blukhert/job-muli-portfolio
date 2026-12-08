import { AnimatePresence, motion } from 'motion/react'
import { useRoute } from './router'
import { Footer, Nav } from './components/Layout'
import { Cursor } from './components/ui'
import Home from './pages/Home'
import Work from './pages/Work'
import Case from './pages/Case'
import About from './pages/About'
import Contact from './pages/Contact'

export default function App() {
  const path = useRoute()
  const page = path.startsWith('/work/') ? <Case id={path.split('/')[2]} />
    : path === '/work' ? <Work /> : path === '/about' ? <About /> : path === '/contact' ? <Contact /> : <Home />
  return (
    <div className="min-h-screen overflow-x-clip bg-obsidian text-ivory">
      <Cursor />
      <Nav path={path} />
      <AnimatePresence mode="wait">
        <motion.main key={path} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
          {page}
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  )
}
