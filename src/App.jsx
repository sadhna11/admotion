import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Home/Hero";
import About from "./components/About/About";
import Services from "./components/Services/Services";
import Lead from "./components/Lead/Lead";
import Clients from "./components/Clients/Clients";
import CaseStudy from './components/CaseStudy/CaseStudy';
import WhyChooseUs from "./components/WhyChooseUs/WhyChooseUs";
import Contact from "./components/Contact/Contact";
import OfflineService from './components/Services/OfflineService';
import Testimonial from "./components/Testimonial/Testimonial";
import ContactForm from "./components/ContactForm/ContactForm";
import { ContactFormProvider } from "./context/ContactFormContext";

import ScrollToTop from './components/ScrollToTop';
function App() {
  return (
    <ContactFormProvider>
      <Router>
        <ScrollToTop />
        <Navbar />
        <ContactForm />

        <Routes>
          <Route
            path="/"
            element={
              <div className="scroll-smooth bg-background">
                <Hero />
                <div id="about"><About /></div>
                <div id="services"><Services /></div>
                <div id="lead"><Lead /></div>
                <div id="clients"><Clients /></div>
                <div id="casestudy"><CaseStudy /></div>
                 <div id="whychooseus"><WhyChooseUs /></div>
                 <div id="testimonial"><Testimonial /></div>
                  <div id="contact"><Contact /></div> 
                 
         
                
          
               
     
              </div>
            }
          />
          
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<div className="pt-20 sm:pt-24 md:pt-20 lg:pt-0"><About /></div>} />
          <Route path="/services" element={<OfflineService />} />
          <Route path="/whychooseus" element={<div className="pt-0 md:pt-24"><WhyChooseUs /></div>} />
          <Route path="/clients" element={<div className="pt-0 md:pt-24"><Clients /></div>} />

        </Routes>

        <Footer />
      </Router>
    </ContactFormProvider>
  );
}

export default App;
