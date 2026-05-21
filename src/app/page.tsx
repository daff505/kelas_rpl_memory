import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Teacher from '@/components/Teacher';
import Students from '@/components/Students';
import Moments from '@/components/Moments';
import Footer from '@/components/Footer';
import websiteData from '@/data/websiteData.json';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero data={websiteData.hero} />
      <Teacher data={websiteData.teacher} />
      <Students students={websiteData.students} />
      <Moments images={websiteData.moments} />
      <Footer />
    </main>
  );
}
