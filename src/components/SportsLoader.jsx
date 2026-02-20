import { motion } from "framer-motion";
import { Activity } from "lucide-react";

export default function SportsLoader() {
  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-[200]">
      <motion.div
        className="relative w-40 h-40"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
      >
        {[0, 120, 240].map((angle, i) => (
          <motion.div
            key={i}
            className="absolute text-orange-400"
            style={{
              left: "50%",
              top: "50%",
              transform: `rotate(${angle}deg) translate(60px) rotate(-${angle}deg)`
            }}
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
          >
            <Activity size={36} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
