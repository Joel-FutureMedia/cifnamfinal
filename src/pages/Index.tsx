import Layout from '@/components/layout/Layout';
import HeroSlider from '@/components/home/HeroSlider';
import AboutSection from '@/components/home/AboutSection';
import MembershipCTA from '@/components/home/MembershipCTA';
import TrainingEvents from '@/components/home/TrainingEvents';
import ContractorSection from '@/components/home/ContractorSection';

const Index = () => {
  return (
    <Layout>
      <HeroSlider />
      <AboutSection />
      <MembershipCTA />
      <TrainingEvents />
      <ContractorSection />
    </Layout>
  );
};

export default Index;
