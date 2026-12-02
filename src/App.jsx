import LanguageMenu from './components/LanguageMenu'
import MusicPlayer from './components/MusicPlayer'
import HeroSection from './sections/HeroSection'
import GreetingSection from './sections/GreetingSection'
import CalendarSection from './sections/CalendarSection'
import CountdownSection from './sections/CountdownSection'
import EventDetailsSection from './sections/EventDetailsSection'
import RsvpSection from './sections/RsvpSection'
import FooterSection from './sections/FooterSection'

export default function App() {
  return (
    <>
      <LanguageMenu />
      <main>
        <HeroSection />
        <GreetingSection />
        <CalendarSection />
        <CountdownSection />
        <EventDetailsSection />
        <RsvpSection />
      </main>
      <FooterSection />
      <MusicPlayer />
    </>
  )
}
