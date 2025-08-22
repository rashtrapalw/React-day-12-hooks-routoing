import { Routes, Route, Link } from "react-router-dom";
import Home from "./Home.jsx";
import Contact from "./Contact.jsx";
import Services from "./Services.jsx";
import Navbar from "./Navbar.jsx";

const App = () => {
  return (
    <div>
      {/* <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/services">Services</Link> |{" "}
        <Link to="/contact">Contact</Link>
      </nav> */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/about" element={<About />} /> */}
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
      </Routes>
    </div>
  );
};

export default App;
