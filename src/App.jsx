import { useLenis } from './hooks/useLenis';

import Navbar          from './Components/Navbar/Navbar';
import Hero            from './Components/Hero/Hero';
import Manifesto       from './Components/Manifesto/Manifesto';
import FeaturedProducts from './Components/FeaturedProducts/FeaturedProducts';
import CamoNet         from './Components/CamoNet/CamoNet';
import SizeSelector    from './Components/SizeSelector/SizeSelector';
import PersianMats     from './Components/PersianMats/PersianMats';
import Accessories     from './Components/Accessories/Accessories';
import Customizer      from './Components/Customizer/Customizer';
import JourneyMap      from './Components/JourneyMap/JourneyMap';
import Features        from './Components/Features/Features';
import Reviews         from './Components/Reviews/Reviews';
import InstagramFeed   from './Components/InstagramFeed/InstagramFeed';
import FAQ             from './Components/FAQ/FAQ';
import FinalCTA        from './Components/FinalCTA/FinalCTA';
import Footer          from './Components/Footer/Footer';

import './App.css';

function App() {
  useLenis();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Manifesto />
        <FeaturedProducts />
        <CamoNet />
        <SizeSelector />
        <PersianMats />
        <Accessories />
        <Customizer />
        <JourneyMap />
        <Features />
        <Reviews />
        <InstagramFeed />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

export default App;
