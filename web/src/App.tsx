import { lazy, Suspense } from 'react'
import Cursor from './components/Cursor'
import LoadingScreen from './components/LoadingScreen'
import ScrollProgress from './components/ScrollProgress'
import Particles from './components/Particles'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatementSection from './components/StatementSection'
import SystemShowcase from './components/SystemShowcase'
import Experience from './components/Experience'
import Education from './components/Education'
import ProjectGallery from './components/ProjectGallery'
import StackSection from './components/StackSection'
import ContactSection from './components/ContactSection'
import WhatIBuild from './components/WhatIBuild'
import EngineeringPrinciples from './components/EngineeringPrinciples'
import CurrentFocus from './components/CurrentFocus'
import NowPage from './components/NowPage'
import WritingPage from './components/WritingPage'
import CaseStudyPage from './components/CaseStudyPage'
import ResearchSection from './components/ResearchSection'
import { useHashRoute } from './lib/router'

const HeroCanvas = lazy(() => import('./components/HeroCanvas'))

function Home() {
  return (
    <>
      <Hero />
      <WhatIBuild />
      <StatementSection />
      <EngineeringPrinciples />
      <SystemShowcase />
      <ResearchSection />
      <Experience />
      <Education />
      <ProjectGallery />
      <StackSection />
      <CurrentFocus />
      <ContactSection />
    </>
  )
}

export default function App() {
  const route = useHashRoute()

  const renderRoute = () => {
    if (route.startsWith('now')) return <NowPage />
    if (route.startsWith('writing')) return <WritingPage />
    if (route.startsWith('case-study/')) {
      const id = route.replace('case-study/', '').split('/')[0]
      return <CaseStudyPage id={id} />
    }
    return <Home />
  }

  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <Particles />
      <Cursor />
      <Navbar />
      <Suspense fallback={null}>
        <div
          aria-hidden="true"
          className="fixed inset-0 md:left-[232px] z-0 pointer-events-none"
        >
          <HeroCanvas />
        </div>
      </Suspense>
      <div className="md:pl-[232px] relative z-[1]">{renderRoute()}</div>
    </>
  )
}
