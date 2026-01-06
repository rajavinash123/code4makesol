

// export default Home
import React from 'react'
import Hero from '../component/home/Hero';  
import TrustSignals from '../component/home/TrustSignals';
import Services from '../component/home/service';
import WhyChooseUs from '../component/home/WhyChooseUs';
import { Price } from '../component/home/Pricing';
import Testimonials from '../component/home/Testimonials';
import YouTubeSection  from '../component/home/YouTubeSection';
import ContactCTA from '../component/home/ContactCTA';
import {Footer} from '../component/home/Footer';



const Home = () => {
  return (
    <div>
      
   
      <Hero />
      <TrustSignals/>
      <Services/>
      <WhyChooseUs/>
      <Price/>
      <Testimonials/>
      <YouTubeSection/>
     <ContactCTA/>
      <Footer/>
      
    </div>
  )
}

export default Home