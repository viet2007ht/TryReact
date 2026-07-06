import { useState, useEffect, lazy, Suspense } from 'react'
import './App.css'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import { getSubdomain } from './utils/subdomainUtils'
import SubdomainSelector from './components/subdomain/SubdomainSelector'

// Lazily load components so they are compiled into separate network chunks
const LandingPage = lazy(() => import('./components/subdomain/LandingPage'))
const AdminDashboard = lazy(() => import('./components/subdomain/AdminDashboard'))
const AppDashboard = lazy(() => import('./components/subdomain/AppDashboard'))

// Secure loading spinner component
const WorkspaceLoader = () => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1, minHeight: '50vh', gap: '16px' }}>
    <svg width="38" height="38" viewBox="0 0 38 38" xmlns="http://www.w3.org/2000/svg" stroke="var(--accent)">
      <g fill="none" fillRule="evenodd">
        <g transform="translate(1 1)" strokeWidth="2">
          <circle strokeOpacity=".2" cx="18" cy="18" r="18" />
          <path d="M36 18c0-9.94-8.06-18-18-18">
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 18 18"
              to="360 18 18"
              dur="1s"
              repeatCount="indefinite"
            />
          </path>
        </g>
      </g>
    </svg>
    <div style={{ fontSize: '14px', color: 'var(--text)', fontWeight: 500 }}>
      Loading Secure Workspace...
    </div>
  </div>
)

function App() {
  const [subdomain, setSubdomain] = useState<string | null>(null)

  useEffect(() => {
    setSubdomain(getSubdomain())
  }, [])

  const renderContent = () => {
    switch (subdomain) {
      case 'admin':
        return <AdminDashboard />
      case 'app':
        return <AppDashboard />
      default:
        return <LandingPage />
    }
  }

  return (
    <>
      <Navbar />
      <main style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', width: '100%', paddingTop: '96px' }}>
        <Suspense fallback={<WorkspaceLoader />}>
          {renderContent()}
        </Suspense>
      </main>
      <SubdomainSelector />
      <div className="ticks"></div>
      <section id="spacer"></section>
      <Footer />
    </>
  )
}

export default App


