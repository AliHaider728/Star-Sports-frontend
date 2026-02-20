import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Phone, Mail, MapPin, User, MessageSquare, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Contact() {
  const navigate = useNavigate();
  const [step, setStep] = useState("brand"); 
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isAuth, setIsAuth] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    topic: "",
    message: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const auth = localStorage.getItem("register"); 
    if (!auth || auth === "undefined") {
      navigate("/login");
    } else {
      setIsAuth(true); 
      
      const timer1 = setTimeout(() => setStep("welcome"), 2000);
      const timer2 = setTimeout(() => setStep("opening"), 4000);
      return () => { clearTimeout(timer1); clearTimeout(timer2); };
    }
  }, [navigate]);

  const textOnlyRegex = /^[A-Za-z\s]+$/;
  const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    let error = "";
    if (["name", "subject", "topic", "message"].includes(name) && value && !textOnlyRegex.test(value)) {
      error = "Only alphabets allowed";
    }
    setErrors({ ...errors, [name]: error });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!form.name || !textOnlyRegex.test(form.name)) newErrors.name = "Valid name required";
    if (!form.email || !emailRegex.test(form.email)) newErrors.email = "Valid email required";
    if (!form.subject) newErrors.subject = "Subject is required";
    if (!form.message) newErrors.message = "Message is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setSubmitted(true);
        setForm({ name: "", email: "", subject: "", topic: "", message: "" });
        setTimeout(() => setSubmitted(false), 4000);
      }, 1500);
    }
  };

  if (!isAuth) return <div className="bg-black min-h-screen" />;

  return (
    <div className="relative min-h-screen w-full bg-black overflow-hidden font-sans">
      <AnimatePresence>
        {step === "brand" && (
          <motion.div className="fixed inset-0 z-[110] flex items-center justify-center bg-black" exit={{ opacity: 0 }}>
             <motion.h1 className="text-4xl md:text-7xl font-black text-white tracking-[0.3em] italic uppercase text-center">
              {"STAR SPORT CLUB".split("").map((char, i) => (
                <motion.span key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>{char}</motion.span>
              ))}
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {(step === "welcome" || step === "opening") && (
          <div className="fixed inset-0 z-[100] flex flex-col pointer-events-none">
            <motion.div animate={step === "opening" ? { y: "-100%" } : { y: 0 }} transition={{ duration: 1.2, ease: [0.7, 0, 0.3, 1] }} className="relative flex-1 bg-black flex items-end justify-center">
              <h2 className="text-7xl md:text-[12rem] font-black text-white leading-none mb-[-0.55em]">WELCOME</h2>
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-orange-400 shadow-[0_0_15px_#fb923c]" />
            </motion.div>
            <motion.div animate={step === "opening" ? { y: "100%" } : { y: 0 }} transition={{ duration: 1.2, ease: [0.7, 0, 0.3, 1] }} className="relative flex-1 bg-black flex items-start justify-center">
              <h2 className="text-7xl md:text-[12rem] font-black text-white leading-none mt-[-0.55em]">WELCOME</h2>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="relative w-full h-screen flex items-center justify-center p-4">
        <div className="absolute inset-0 z-0">
          <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-50">
            <source src="https://assets.mixkit.co/videos/preview/mixkit-playing-cricket-in-a-stadium-20221-large.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
        </div>

        <AnimatePresence>
          {step === "opening" && (
            <motion.div
              initial={{ scaleX: 0, scaleY: 0.01, opacity: 0 }}
              animate={{ scaleX: 1, scaleY: 1, opacity: 1 }}
              transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 bg-black/80 backdrop-blur-3xl rounded-[3rem] border border-white/10 overflow-hidden"
            >
              <div className="p-8 md:p-12 bg-orange-400 text-black flex flex-col justify-center">
                <h3 className="text-5xl font-black italic uppercase leading-none mb-6">Star <br/> Sport.</h3>
                <div className="space-y-4">
                   <div className="flex items-center gap-4 font-bold"><Phone size={20}/> +92 300 1234567</div>
                   <div className="flex items-center gap-4 font-bold"><Mail size={20}/> club@starsport.com</div>
                </div>
              </div>
              <div className="p-8 md:p-12 relative">
                <AnimatePresence>
                  {submitted && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-black z-20 flex flex-col items-center justify-center text-orange-400">
                      <CheckCircle2 size={60} />
                      <h2 className="text-2xl font-bold mt-4">SUBMITTED!</h2>
                    </motion.div>
                  )}
                </AnimatePresence>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input name="name" label="Name" value={form.name} onChange={handleChange} error={errors.name} icon={User} />
                    <Input name="email" label="Email" value={form.email} onChange={handleChange} error={errors.email} icon={Mail} />
                  </div>
                  <Input name="subject" label="Subject" value={form.subject} onChange={handleChange} error={errors.subject} icon={MessageSquare} />        
                  <div className="space-y-1">
                    <textarea 
                      name="message" 
                      placeholder="Message" 
                      rows="3" 
                      value={form.message} 
                      onChange={handleChange}
                      className={`w-full bg-white/5 border p-3 rounded-xl text-white outline-none focus:border-orange-400 ${errors.message ? 'border-red-500' : 'border-white/10'}`}
                    />
                    {errors.message && <p className="text-red-500 text-[10px] uppercase font-bold">{errors.message}</p>}
                  </div>
                  <button type="submit" disabled={loading} className="w-full py-4 bg-orange-400 text-black font-black uppercase rounded-xl hover:bg-orange-300 transition-all">
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Input({ label, name, value, onChange, error, icon: Icon }) {
  return (
    <div className="space-y-1">
      <div className="relative">
        <Icon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          name={name}
          placeholder={label}
          value={value}
          onChange={onChange}
          className={`w-full bg-white/5 border p-3 pl-10 rounded-xl text-white outline-none focus:border-orange-400 ${error ? 'border-red-500' : 'border-white/10'}`}
        />
      </div>
      {error && <p className="text-red-500 text-[10px] uppercase font-bold">{error}</p>}
    </div>
  );
}