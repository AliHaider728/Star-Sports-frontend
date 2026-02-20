import { useState } from "react";
import { motion } from "framer-motion";
import img1 from "../assets/ct-1.jpg";
import img2 from "../assets/ft-2.jpg";
import img3 from "../assets/bd-1.jpg";
import img4 from "../assets/football.jpeg";
import img5 from "../assets/cricket.jpeg";
import img6 from "../assets/bad-1.jpg";
import vedio1 from "../assets/bg.mp4"

const slides = [
  { id: 1, title: "CRICKET", img: img1 },
  { id: 2, title: "FOOTBALL", img: img2 },
  { id: 3, title: "BADMINTON", img: img3 },
  { id: 4, title: "FOOTBALL", img: img4 },
  { id: 5, title: "CRICKET", img: img5 },
  { id: 6, title: "BADMINTON", img: img6 },
];

const infiniteSlides = [...slides, ...slides, ...slides];

export default function SmoothUltraSlider() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center">
      <div className="absolute inset-0">
        <video
          src={vedio1} 
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[0.5px]" />
      </div>

      <div className="relative z-10 w-full overflow-hidden">
        <motion.div
          className="flex gap-5 whitespace-nowrap px-2"
          animate={{
            x: isPaused ? undefined : ["0%", "-33.33%"],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 15, 
              ease: "linear",
            },
          }}
          onHoverStart={() => setIsPaused(true)}
          onHoverEnd={() => setIsPaused(false)}
        >
          {infiniteSlides.map((slide, index) => (
            <div
              key={index}
              className="group relative min-w-[170px] h-[250px] rounded-2xl overflow-hidden border border-white/20 cursor-pointer shadow-2xl"
            >
              <motion.img
                src={slide.img}
                alt={slide.title}
                whileHover={{ scale: 1.2 }} 
                transition={{ 
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1] 
                }} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
                <p className="text-white font-black italic tracking-tighter text-base uppercase">
                  {slide.title}
                </p>
                <div className="h-1 w-0 group-hover:w-full bg-orange-500 transition-all duration-500" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,_transparent_40%,_black_120%)]" />
    </div>
  );
}