import React, { useState, useEffect } from "react";
import logo from '../assets/flogo.png';
import { motion, LayoutGroup, AnimatePresence } from "framer-motion";
import { Menu, X, LogOut, User } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Booking", href: "/booking" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [mobileHoveredIndex, setMobileHoveredIndex] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const [userState, setUserState] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const storedUser = localStorage.getItem("register");
    if (!storedUser || storedUser === "undefined" || storedUser === "null") {
      localStorage.removeItem("register");
      setUserState(null);
      return;
    }
    try {
      const parsed = JSON.parse(storedUser);
      setUserState(parsed);
    } catch {
      localStorage.removeItem("register");
      setUserState(null);
    }
  }, []);

  const handleLogout = () => {
    setProfileOpen(false);
    setLoading(true);
    setTimeout(() => {
      localStorage.removeItem("register");
      localStorage.removeItem("token");
      setUserState(null);
      setConfirmLogout(false);
      setLoading(false);
      navigate("/");
    }, 2000);
  };

  return (
    <>
      <div className="bg-black text-white p-3 sm:p-4 md:p-5 text-center text-sm sm:text-base md:text-lg font-semibold rounded-lg shadow-md">
        Timing: <span className="text-orange-400">9:00am - 12:00pm</span>
      </div>
      <nav className="relative flex justify-between items-center px-4 sm:px-6 md:px-10 py-3 bg-white/90 backdrop-blur-lg shadow-sm rounded-full mx-2 sm:mx-4 md:mx-6 border border-gray-100 z-50 mt-2">
        <div className="lg:hidden flex items-center gap-3">
          <button onClick={() => setIsOpen(true)} className="p-2 hover:bg-gray-100 rounded-full transition">
            <Menu size={28} className="text-gray-800" />
          </button>
          <img src={logo} alt="Logo" className="h-10 w-auto rounded sm:h-12 md:h-14" />
        </div>

        <div className="hidden lg:flex items-center">
          <img src={logo} alt="Company Logo" className="h-20 w-auto rounded object-contain" />
        </div>

        <div className="hidden lg:flex flex-1 justify-center">
          <LayoutGroup id="desktop-nav">
            <div className="flex items-center gap-1 p-1 bg-gray-50/50 rounded-full border border-gray-100 relative"
                 onMouseLeave={() => setHoveredIndex(null)}>
              {navItems.map((item, index) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onMouseEnter={() => setHoveredIndex(index)}
                    className="relative px-4 md:px-5 py-2 text-sm md:text-base font-semibold transition-colors duration-300 z-10"
                    style={{ color: isActive ? "#fff" : hoveredIndex === index ? "#fff" : "#4b5563" }}
                  >
                    {(isActive || hoveredIndex === index) && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-black rounded-full -z-10"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        <div className="hidden sm:flex items-center gap-3 relative">
          {userState ? (
            <>
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full cursor-pointer hover:bg-gray-800 transition"
              >
                <User size={18} />
                <span className="hidden md:inline text-sm font-medium">Profile</span>
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 top-14 w-64 bg-black text-white border border-white/10 rounded-2xl p-5 shadow-[0_10px_40px_rgba(0,0,0,0.5)] z-50"
                  >
                    <div className="flex flex-col items-center mb-4">
                        <div className="w-10 h-10 bg-orange-400 rounded-full flex items-center justify-center text-black font-bold mb-2">
                            {userState.fullName ? userState.fullName.charAt(0) : "U"}
                        </div>
                        <p className="font-bold text-orange-400 text-sm">{userState.fullName}</p>
                        <p className="text-gray-400 text-xs">{userState.email}</p>
                    </div>
                    
                    <div className="h-px bg-white/10 w-full mb-3"></div>

                    <button
                      onClick={() => setConfirmLogout(true)}
                      className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-red-600 hover:text-white text-gray-300 py-2 rounded-xl font-bold transition-all text-sm"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-5 py-2 text-sm font-bold rounded-full border border-gray-300 hover:bg-black hover:text-white transition-all"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="px-5 py-2 text-sm font-bold rounded-full bg-black text-white shadow-lg hover:bg-orange-400 hover:text-black transition-all"
              >
                Register
              </Link>
            </>
          )}
        </div>

        <AnimatePresence>
          {isOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
                className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] lg:hidden"
              />

              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed top-0 left-0 h-full w-[300px] bg-white z-[70] shadow-2xl lg:hidden p-6 flex flex-col"
              >
                <div className="flex justify-between items-center mb-8">
                  <img src={logo} alt="Logo" className="h-12 w-auto rounded" />
                  <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                    <X size={28} />
                  </button>
                </div>

                {userState && (
                    <div className="mb-6 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                        <p className="font-bold text-lg">{userState.fullName}</p>
                        <p className="text-sm text-gray-500 mb-3">{userState.email}</p>
                        <button 
                            onClick={() => {setIsOpen(false); setConfirmLogout(true);}}
                            className="text-red-500 font-bold text-sm flex items-center gap-2"
                        >
                            <LogOut size={16}/> Logout
                        </button>
                    </div>
                )}

                <LayoutGroup id="mobile-nav">
                  <div className="flex flex-col gap-2 relative" onMouseLeave={() => setMobileHoveredIndex(null)}>
                    {navItems.map((item, index) => {
                      const isActive = location.pathname === item.href;
                      return (
                        <Link
                          key={item.name}
                          to={item.href}
                          onClick={() => setIsOpen(false)}
                          onMouseEnter={() => setMobileHoveredIndex(index)}
                          className="relative p-4 text-xl font-bold transition-colors duration-300 z-10 block"
                          style={{ color: isActive ? "#fff" : mobileHoveredIndex === index ? "#fff" : "#1f2937" }}
                        >
                          {(isActive || mobileHoveredIndex === index) && (
                            <motion.span
                              layoutId="mobile-pill"
                              className="absolute inset-0 bg-black rounded-2xl -z-10"
                            />
                          )}
                          {item.name}
                        </Link>
                      );
                    })}
                  </div>
                </LayoutGroup>
                {!userState && (
                    <div className="mt-auto flex flex-col gap-3">
                        <Link to="/login" onClick={()=>setIsOpen(false)} className="w-full py-3 text-center border-2 border-black rounded-xl font-bold">Login</Link>
                        <Link to="/register" onClick={()=>setIsOpen(false)} className="w-full py-3 text-center bg-black text-white rounded-xl font-bold">Register</Link>
                    </div>
                )}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </nav>
      <AnimatePresence>
        {confirmLogout && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-[200]"
          >
            <motion.div 
                initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                className="bg-black border border-white/10 p-8 rounded-3xl text-center text-white max-w-sm w-full mx-4"
            >
              <h3 className="text-2xl font-bold mb-2">Logging Out?</h3>
              <p className="text-gray-400 mb-6">Are you sure you want to exit your account?</p>
              
              <div className="flex gap-4 justify-center">
                <button
                  onClick={handleLogout}
                  className="px-6 py-3 bg-orange-400 text-black rounded-xl font-bold hover:bg-orange-300 transition"
                >
                  Yes, Logout
                </button>
                <button
                  onClick={() => setConfirmLogout(false)}
                  className="px-6 py-3 border border-gray-600 rounded-xl font-bold hover:bg-white/10 transition"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black flex flex-col items-center justify-center z-[300]"
          >
            <motion.div 
                className="relative w-32 h-32"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 text-orange-400 text-4xl">⚽</div>
              <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 text-orange-400 text-4xl transform rotate-[120deg]">🏏</div>
              <div className="absolute bottom-0 left-0 -translate-x-1/4 translate-y-1/4 text-orange-400 text-4xl transform rotate-[240deg]">🏸</div>
            </motion.div>
            <p className="mt-8 text-orange-400 font-bold tracking-widest uppercase animate-pulse">Logging Out...</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
