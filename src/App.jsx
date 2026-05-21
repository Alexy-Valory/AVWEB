import HyroxNavbar from './components/hyrox/HyroxNavbar'
import HyroxHero from './components/hyrox/HyroxHero'
import HyroxFormat from './components/hyrox/HyroxFormat'
import WodGenerator from './components/hyrox/WodGenerator'
import FreeProgramme from './components/hyrox/FreeProgramme'
import Competitions from './components/hyrox/Competitions'
import SiteVision from './components/hyrox/SiteVision'
import HyroxFooter from './components/hyrox/HyroxFooter'

export default function App() {
  return (
    <div className="overflow-x-hidden">
      <HyroxNavbar />
      <main>
        <HyroxHero />
        <HyroxFormat />
        <WodGenerator />
        <FreeProgramme />
        <Competitions />
        <SiteVision />
      </main>
      <HyroxFooter />
    </div>
  )
}
