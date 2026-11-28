import Footer from "./components/Footer.jsx"
import Hero from "./components/Hero.jsx"
import Nav from "./components/Nav.jsx"
import Download from "./components/Download.jsx";
import { Routes, Route } from "react-router-dom";
import AboutMe from "./components/About.jsx";
import Services from "./components/Services.jsx";
import ContactUs from "./components/Contact.jsx";
import SelfEnumeration from "./components/SelfEnumeration.jsx";
import DownloadCards2 from "./components/Download2.jsx";

const App = () => {
  return (
    
    <>

      <div className="hidden md:flex min-h-screen items-center justify-center bg-black text-white text-center p-6">
        <div>
          <h1 className="text-3xl font-bold mb-3">
            Mobile Only Website
          </h1>
          <p className="text-gray-400">
            Please open this website on your mobile phone
            for the best experience.
          </p>
          <p className="text-gray-400 text-xs text-center">
  Developed by{" "}
  <a
    href="https://thefzan06.vercel.app/"
    target="_blank"
    rel="noopener noreferrer"
    className="text-yellow-400 font-semibold hover:text-white transition"
  >
    Syed Faizan
  </a>
</p>
        </div>
      </div>

      {/* Actual Website */}
      <div className="md:hidden">
        <Nav/>
    <Routes>
      <Route path="/" element={<Hero/>}/>
      <Route path="/download" element={<Download/>}/>
      <Route path="/download2" element={<DownloadCards2/>}/>
      <Route path="/about" element={<AboutMe/>}/>
      <Route path="/services" element={<Services/>}/>
      <Route path="/contact" element={<ContactUs/>}/>
      <Route path="/SelfEnumeration" element={<SelfEnumeration/>}/>
    </Routes>
      <Footer/>
      </div>
    {/* <Nav/>
    <Routes>
      <Route path="/" element={<Hero/>}/>
      <Route path="/download" element={<Download/>}/>
      <Route path="/download2" element={<DownloadCards2/>}/>
      <Route path="/about" element={<AboutMe/>}/>
      <Route path="/services" element={<Services/>}/>
      <Route path="/contact" element={<ContactUs/>}/>
      <Route path="/SelfEnumeration" element={<SelfEnumeration/>}/>
    </Routes>
      <Footer/> */}
    </>
  )
}

export default App