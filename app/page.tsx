import Hero from '@/components/sections/Hero'
import StatsStrip from '@/components/sections/StatsStrip'
import BoardResults from '@/components/sections/BoardResults'
import WelcomeWorld from '@/components/sections/WelcomeWorld'
import WhyChooseBento from '@/components/sections/WhyChooseBento'
import CampusLifeJourney from '@/components/sections/CampusLifeJourney'
import AcademicPrograms from '@/components/sections/AcademicPrograms'
import LifeTabbedGallery from '@/components/sections/LifeTabbedGallery'
import AchievementsStrip from '@/components/sections/AchievementsStrip'
import EventsShowcase from '@/components/sections/EventsShowcase'
import ComplianceDisclosureList from '@/components/sections/ComplianceDisclosureList'
import ChairmanDesk from '@/components/sections/ChairmanDesk'
import MissionVisionCards from '@/components/sections/MissionVisionCards'
import LatestNews from '@/components/sections/LatestNews'
import ContactPreview from '@/components/sections/ContactPreview'

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* 1. Hero viewport section */}
      <Hero />
      
      {/* 2. Stats count-up banner */}
      <StatsStrip />

      {/* CBSE Class X Board Results Banner */}
      <BoardResults />
      
      {/* 3. Welcome to Frobels World overview */}
      <WelcomeWorld />
      
      {/* 4. Why parents choose bento showcases */}
      <WhyChooseBento />
      
      {/* 5. A day at school horizontal timeline */}
      <CampusLifeJourney />
      
      {/* 6. Grade-wise academic pathways & pricing */}
      <AcademicPrograms />
      
      {/* 7. Facilities tabbed media frames */}
      <LifeTabbedGallery />
      
      {/* 8. Institutional milestone counters */}
      <AchievementsStrip />
      
      {/* 9. Sports meets & cultural day events */}
      <EventsShowcase />
      
      {/* 10. Public CBSE compliance directives */}
      <ComplianceDisclosureList />
      
      {/* 11. Founders quote and desk desk */}
      <ChairmanDesk />
      
      {/* 12. Philosophy cards (Mission/Vision) */}
      <MissionVisionCards />
      
      {/* 13. News notifications & bulletins */}
      <LatestNews />
      
      {/* 14. Location mapping previews */}
      <ContactPreview />
    </div>
  );
}
