import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import AcademicProgram from "./pages/AcademicProgram";
import FAQ from "./pages/FAQ";
import Testimonials from "./pages/Testimonials";
import ContactUs from "./pages/ContactUs";
import EnquireNow from "./pages/EnquireNow";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/academic-program" element={<AcademicProgram />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/enquire" element={<EnquireNow />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
