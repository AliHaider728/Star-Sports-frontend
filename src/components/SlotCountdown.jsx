import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const sportsData = [
  { id: 1, name: "Cricket", icon: "🏏", startTime: "11:00", endTime: "14:00" },
  { id: 2, name: "Badminton", icon: "🏸", startTime: "16:00", endTime: "19:00" },
  { id: 3, name: "Football", icon: "⚽", startTime: "21:00", endTime: "00:00" },
];

const streamLinks = {
  Cricket: "https://www.youtube.com",
  Badminton: "https://www.youtube.com",
  Football: "https://www.youtube.com"
};

const AnimatedHeading = () => {
  const text = "PLAYING SLOTS";
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!isDeleting && displayText.length < text.length) {
        setDisplayText(text.slice(0, displayText.length + 1));
      } else if (isDeleting && displayText.length > 0) {
        setDisplayText(text.slice(0, displayText.length - 1));
      } else if (displayText.length === text.length) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (displayText.length === 0 && isDeleting) {
        setIsDeleting(false);
      }
    }, isDeleting ? 80 : 150);
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting]);

  return (
    <div className="flex justify-center items-center h-24">
      <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-gray-900">
        {displayText.split("").map((char, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={["S","L","O","T"].includes(char) ? "text-orange-400" : ""}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
        <motion.span 
          animate={{ opacity: [0, 1, 0] }} 
          transition={{ repeat: Infinity, duration: 0.8 }} 
          className="inline-block w-1.5 h-10 md:h-16 bg-orange-400 ml-1" 
        />
      </h1>
    </div>
  );
};

const CountdownCard = ({ sport }) => {
  const [timeLeft, setTimeLeft] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const [startH, startM] = sport.startTime.split(":");
      let target = new Date();
      target.setHours(parseInt(startH), parseInt(startM), 0);

      if (now > target) {
        const [endH, endM] = sport.endTime === "00:00" ? ["24", "00"] : sport.endTime.split(":");
        let endTarget = new Date();
        endTarget.setHours(parseInt(endH), parseInt(endM), 0);
        
        if (now < endTarget) {
          setStatus("LIVE NOW");
          setTimeLeft("Match in Progress");
          return;
        }
        target.setDate(target.getDate() + 1);
      }

      setStatus("UPCOMING");
      const diff = target - now;
      const h = Math.floor((diff / 3600000) % 24);
      const m = Math.floor((diff / 60000) % 60);
      const s = Math.floor((diff / 1000) % 60);
      const format = (num) => String(num).padStart(2, '0');
      setTimeLeft(`${format(h)}h : ${format(m)}m : ${format(s)}s`);
    }, 1000);
    return () => clearInterval(timer);
  }, [sport]);

  return (
    <motion.div 
      whileHover={{ y: -10 }} 
      className="bg-white p-8 pt-12 rounded-[3rem] shadow-2xl flex flex-col items-center w-full relative z-10 border border-gray-100 overflow-hidden"
    >
      <div className="absolute top-0 right-0 px-6 py-2 rounded-bl-3xl font-black text-[10px] tracking-widest text-white bg-orange-400 shadow-md">
        {sport.startTime} - {sport.endTime === "00:00" ? "12:00 AM" : sport.endTime + " PM"}
      </div>

      <div className="w-20 h-20 flex items-center justify-center rounded-[2rem] bg-black text-white mb-6 text-4xl shadow-lg border border-orange-300">
        {sport.icon}
      </div>

      <h3 className="text-2xl font-black text-orange-400 tracking-tight uppercase">{sport.name}</h3>
      
      <div className="mt-6 bg-gray-50/80 w-full py-6 rounded-[2.5rem] text-center border border-gray-100 shadow-inner">

        <div className={`text-[11px] font-black px-4 py-1 rounded-full mb-3 inline-block uppercase tracking-widest ${
          status === "LIVE NOW" ? "bg-red-500 text-white animate-pulse" : "bg-black text-white"
        }`}>
          {status}
        </div>
        <div className="text-2xl font-mono font-black text-gray-800 tracking-widest">{timeLeft}</div>
      </div>

      <AnimatePresence mode="wait">
        {status === "LIVE NOW" && (
          <motion.a
            key={`${sport.name}-live`}
            href={streamLinks[sport.name]}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="mt-6 w-full py-4 bg-black border-2 border-black text-white rounded-2xl font-black text-center flex items-center justify-center gap-3 hover:bg-orange-400 hover:text-black transition-all duration-300 shadow-xl z-50 cursor-pointer relative group"
          >
            <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping group-hover:bg-black" />
            <span>WATCH LIVE NOW</span>
          </motion.a>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const SportsDashboard = () => {
  return (
    <div className="min-h-screen bg-[#f8fafc] py-20 px-6 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-24">
          <AnimatedHeading />
          <p className="text-gray-400 font-bold uppercase tracking-[0.5em] text-xs mt-6 italic">Stay ahead of the game</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {sportsData.map((sport) => (
            <CountdownCard key={sport.id} sport={sport} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SportsDashboard;
