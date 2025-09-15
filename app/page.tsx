
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import StudentSuccessStories from '@/components/StudentSuccessStories';
import AboutAliffStats from '@/components/AboutAliffStats';
import UniversityCarousel from '@/components/UniversityCarousel';
import ChoosePrograms from '@/components/ChoosePrograms';
import AliffMentors from '@/components/AliffMentors';
import BigIdeasCarousel from '@/components/BigIdeasCarousel';
import FreebiesSection from '@/components/FreebiesSection';
import PartnerSection from '@/components/PartnerSection';
import NewsletterSignup from '@/components/NewsletterSignup';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <StudentSuccessStories />
        <AboutAliffStats />
        <UniversityCarousel />
        <ChoosePrograms />
        <AliffMentors />
        <BigIdeasCarousel />
        <FreebiesSection />
        <PartnerSection />
        <NewsletterSignup />
        <Footer />
      </main>
    </>
  );
}
