import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Details from "./pages/Details";
import Forecast from "./pages/Forecast";
import About from "./pages/About";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details/:city" element={<Details />} />
        <Route path="/forecast" element={<Forecast />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;
