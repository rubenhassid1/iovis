import { useState, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navigation from './components/Navigation'
import Home from './screens/Home'
import ArtistProfile from './screens/ArtistProfile'
import Checkout from './screens/Checkout'
import MyBookings from './screens/MyBookings'
import DashboardLayout from './screens/dashboard/DashboardLayout'
import Overview from './screens/dashboard/Overview'
import Bookings from './screens/dashboard/Bookings'
import Earnings from './screens/dashboard/Earnings'
import CalendarView from './screens/dashboard/CalendarView'
import Messages from './screens/dashboard/Messages'
import ProfileEditor from './screens/dashboard/ProfileEditor'

export default function App() {
  const [screen, setScreen] = useState('home')
  const [selectedArtist, setSelectedArtist] = useState(null)
  const [checkoutData, setCheckoutData] = useState(null)
  const [dashboardTab, setDashboardTab] = useState('overview')

  const handleNavigate = useCallback((target) => {
    if (target === 'dashboard') {
      setScreen('dashboard')
      setSelectedArtist(null)
      setCheckoutData(null)
      return
    }
    setScreen(target)
    setSelectedArtist(null)
    setCheckoutData(null)
  }, [])

  const handleArtistClick = useCallback((artist) => {
    setSelectedArtist(artist)
    setScreen('artist')
  }, [])

  const handleBook = useCallback((artist, show) => {
    setCheckoutData({ artist, show })
    setScreen('checkout')
  }, [])

  const handleCheckoutComplete = useCallback(() => {
    setTimeout(() => {
      setScreen('bookings')
      setCheckoutData(null)
      setSelectedArtist(null)
    }, 500)
  }, [])

  const handleBackFromArtist = useCallback(() => {
    setSelectedArtist(null)
    setScreen('home')
  }, [])

  const handleBackFromCheckout = useCallback(() => {
    if (selectedArtist) {
      setCheckoutData(null)
      setScreen('artist')
    } else {
      setCheckoutData(null)
      setScreen('home')
    }
  }, [selectedArtist])

  const isDashboard = screen === 'dashboard'

  const renderDashboardContent = () => {
    switch (dashboardTab) {
      case 'overview': return <Overview onTabChange={setDashboardTab} />
      case 'bookings': return <Bookings />
      case 'earnings': return <Earnings />
      case 'calendar': return <CalendarView />
      case 'messages': return <Messages />
      case 'profile': return <ProfileEditor />
      default: return <Overview onTabChange={setDashboardTab} />
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation onNavigate={handleNavigate} currentScreen={isDashboard ? `dashboard-${dashboardTab}` : screen} />

      {isDashboard ? (
        <DashboardLayout activeTab={dashboardTab} onTabChange={setDashboardTab}>
          {renderDashboardContent()}
        </DashboardLayout>
      ) : (
        <div className="flex-1">
          {screen === 'home' && (
            <Home onArtistClick={handleArtistClick} />
          )}

          {screen === 'bookings' && (
            <MyBookings onArtistClick={handleArtistClick} />
          )}

          <AnimatePresence>
            {screen === 'artist' && selectedArtist && (
              <ArtistProfile
                key="artist-profile"
                artist={selectedArtist}
                onBack={handleBackFromArtist}
                onBook={handleBook}
              />
            )}
          </AnimatePresence>

          <AnimatePresence>
            {screen === 'checkout' && checkoutData && (
              <Checkout
                key="checkout"
                artist={checkoutData.artist}
                show={checkoutData.show}
                onBack={handleBackFromCheckout}
                onComplete={handleCheckoutComplete}
              />
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
