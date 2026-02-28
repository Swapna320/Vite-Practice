import { Routes, Route } from "react-router-dom";
import Navbar from "../react-ts-project/src/components/Navbar";
import Footer from "../react-ts-project/src/components/Footer";
import Home from "../react-ts-project/src/pages/Home";
import Services from "../react-ts-project/src/pages/Services";
import Contact from "../react-ts-project/src/pages/Contact";

const App = (): JSX.Element => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
