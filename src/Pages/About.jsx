import React from "react";
import { motion } from "framer-motion";
import { Shield, Users, Trophy, Target, ArrowRight, Heart, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const scaleUp = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { duration: 0.6 } },
};

const About = () => {
  return (
    <div className="bg-black min-h-screen text-white overflow-hidden font-sans">
      <div className="relative h-[60vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1575361204480-aadea25e6e68?q=80&w=2071&auto=format&fit=crop"
            alt="Stadium Hero"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/60 to-black"></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-4 max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 uppercase tracking-tighter mb-4">
            Our Legacy
          </h1>
          <p className="text-lg md:text-xl text-orange-400 font-medium tracking-wide">
            History • Passion • Excellence
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 space-y-24">
        
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-orange-400 border-l-4 border-white pl-4 uppercase">
              The History
            </h2>
            <p className="text-gray-300 leading-relaxed text-lg text-justify">
              <span className="text-white font-bold">Star Sport Club</span> in Islamabad stands as a monument to sportsmanship. Built in the <span className="text-orange-400">1970s</span> by the China State Construction Engineering Corporation, it was named in honor of <span className="text-white">Muhammad Ali Jinnah</span>.
            </p>
            <p className="text-gray-400 leading-relaxed text-justify">
              It gained prominence during the <span className="text-white">1984 Asian Table Tennis Championship</span> and later hosted major events like the Quaid-e-Azam International Tournament (1986) and the South Asian Games (1989 & 2004). With a capacity of <span className="text-orange-400 font-bold">48,000 spectators</span>, it is a hub for football, athletics, and national celebrations.
            </p>
          </div>
          <motion.div variants={scaleUp} className="relative group">
            <div className="absolute -inset-2 bg-orange-400 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
            <img
              src="https://images.unsplash.com/photo-1522770179533-24471fcdba45?q=80&w=2000&auto=format&fit=crop"
              alt="Jinnah Stadium Historic View"
              className="relative w-full h-80 object-cover rounded-3xl shadow-2xl border border-white/10 grayscale group-hover:grayscale-0 transition duration-500"
            />
          </motion.div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Core <span className="text-orange-400">Values</span></h2>
            <div className="h-1 w-24 bg-orange-400 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div variants={fadeInUp} className="bg-zinc-900/50 p-8 rounded-2xl border border-white/5 hover:border-orange-400/50 hover:bg-zinc-900 transition-all duration-300 group">
              <div className="w-14 h-14 bg-orange-400/10 rounded-full flex items-center justify-center text-orange-400 mb-6 group-hover:scale-110 transition">
                <Trophy size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Respect the Game</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                All players and spectators should maintain sportsmanship and respect the spirit of the game. We believe in fair play and mutual respect on and off the field.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-zinc-900/50 p-8 rounded-2xl border border-white/5 hover:border-orange-400/50 hover:bg-zinc-900 transition-all duration-300 group">
              <div className="w-14 h-14 bg-orange-400/10 rounded-full flex items-center justify-center text-orange-400 mb-6 group-hover:scale-110 transition">
                <Shield size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Safety First</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Ensuring the safety of all attendees, players, and staff is paramount. We follow strict guidelines for crowd control and emergency protocols to keep everyone secure.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-zinc-900/50 p-8 rounded-2xl border border-white/5 hover:border-orange-400/50 hover:bg-zinc-900 transition-all duration-300 group">
              <div className="w-14 h-14 bg-orange-400/10 rounded-full flex items-center justify-center text-orange-400 mb-6 group-hover:scale-110 transition">
                <Users size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Behavior Standards</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                We promote a positive environment. All spectators and participants must follow our code of conduct, ensuring a respectful atmosphere for families and fans.
              </p>
            </motion.div>
          </div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="relative bg-gradient-to-r from-zinc-900 to-black rounded-[3rem] p-8 md:p-16 border border-white/10 overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div>
                <div className="flex items-center gap-2 mb-4 text-orange-400">
                    <Target size={20} />
                    <span className="font-bold uppercase tracking-widest text-sm">Vision 2030</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Future <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-white">Success</span></h2>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                    Star Sport Club serves as a beacon of potential. Over the next decade, we aim to become a <span className="text-orange-400">premier hub for international sports</span>.
                </p>
                <p className="text-gray-400 text-sm mb-8">
                    With planned infrastructure developments and community engagement, we anticipate major advancements within the next 5 to 10 years, attracting global tournaments and upgrading facilities to world-class standards.
                </p>
            </div>
            
            <div className="relative h-64 md:h-80 w-full rounded-2xl overflow-hidden">
                <img 
                    src="https://images.unsplash.com/photo-1470219556762-1771e7f9427d?q=80&w=2000&auto=format&fit=crop" 
                    alt="Future Vision Stadium Lights"
                    className="w-full h-full object-cover hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <p className="text-white font-bold text-2xl border-2 border-white/50 px-6 py-2 rounded-full backdrop-blur-sm">
                        Upcoming Era
                    </p>
                </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center pb-10"
        >
          <motion.div variants={fadeInUp} className="mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Dedicated <span className="text-orange-400">Team</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Behind every successful game is a team that cares. We are here to guide you.
            </p>
          </motion.div>

          <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8 md:p-12 relative overflow-hidden">
             <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-orange-400/20 rounded-full blur-3xl"></div>
             
             <div className="flex flex-col md:flex-row items-center gap-8 justify-center">
                <div className="w-24 h-24 bg-orange-400 rounded-full flex items-center justify-center text-black shadow-[0_0_20px_rgba(251,146,60,0.4)]">
                    <Heart size={40} fill="black" />
                </div>
                <div className="text-left max-w-xl">
                    <p className="text-xl md:text-2xl font-light italic text-white mb-4">
                        "Our team is dedicated to guiding everyone with care, ensuring smooth bookings and providing ample opportunities to play. We engage with everyone in a positive and supportive manner."
                    </p>
                    <p className="text-orange-400 font-bold uppercase text-sm tracking-wider">— Management Team</p>
                </div>
             </div>

             <motion.div variants={scaleUp} className="mt-10">
                <Link to="/booking" className="inline-flex items-center gap-2 bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-orange-400 transition-all duration-300 transform hover:-translate-y-1">
                    Book a Slot Now <ArrowRight size={20} />
                </Link>
             </motion.div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default About;