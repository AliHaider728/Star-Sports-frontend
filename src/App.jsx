import { Routes, Route, Outlet } from "react-router-dom"; 
import Nav from "./Layout/Nav";
import Footer from './Layout/Footer';
import Home from "./Pages/Home";
import Services from './Pages/Services';
import Booking from "./Pages/SportsBooking"; 
import Contact from './Pages/Contact';
import Registration from './components/Registration';
import Login from './components/Login';
import './app.css';
import About from "./Pages/About";
import AdminDashboard from "./Pages/AdminDashboard";
import Whatsapp from "./components/Whatsapp";
import './index.css';
function App() {

  const LayoutWithNavAndFooter = () => {
    return (
      <>
        <Nav />
        <Outlet />
        <Footer />
        <Whatsapp />
      </>
    );
  };
  
  return (
    <>
      <Routes>
        <Route element={<LayoutWithNavAndFooter />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/about" element={<About />} />
        </Route>

        <Route path="/contact" element={<Contact />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/login" element={<Login />} />

        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </>
  );
}

export default App;