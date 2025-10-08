import Hero from '@/components/sections/Hero';
import ServicesOverview from '@/components/sections/ServicesOverview';
import Stats from '@/components/sections/Stats';
import WhyChoose from '@/components/sections/WhyChoose';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <ServicesOverview />
      <Stats />
      <WhyChoose />
    </main>
  );
}
