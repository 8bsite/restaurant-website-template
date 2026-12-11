import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import About from '@/components/sections/About';
import Moments from '@/components/sections/Moments';
import Day from '@/components/sections/Day';
import Carte from '@/components/sections/Carte';
import Market from '@/components/sections/Market';
import Bar from '@/components/sections/Bar';
import Terrace from '@/components/sections/Terrace';
import Reviews from '@/components/sections/Reviews';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <About />
        <Moments />
        <Day />
        <Carte />
        <Market />
        <Bar />
        <Terrace />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
