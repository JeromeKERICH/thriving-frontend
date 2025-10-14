import React from "react";
import Navbar from "./layouts/Header";
import { Route, Routes, Router } from "react-router-dom";
import Home from "./pages/Home";
import Footer from "./layouts/Footer";
import ProgramsSection from "./pages/Programs";
import About from "./pages/About";
import ContactSection from "./pages/Contact";

import AssessmentPage from "./pages/Assessment";
import Events from "./pages/Events";



function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar/>
     
      <main className="flex-grow">
        <Routes>
        
          <Route path="/" element={<Home />} />
          <Route path="/programs" element={<ProgramsSection/>}/>
         <Route path="/about" element={<About/>} />
         <Route path="/contact" element={<ContactSection/>}/>
         
         <Route path="/assessment" element={<AssessmentPage/>}/>
         <Route path="/events" element={<Events/>}/>
         
          
        
        </Routes>
      </main>
      <Footer/>
    </div>
  );
}

export default App;
