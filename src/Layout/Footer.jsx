import React from "react";
import { motion } from "framer-motion";
import {
    Mail,
    Phone,
    MapPin,
    Instagram,
    Facebook,
    Linkedin,
    Twitter,
    User,
    MessageCircle
} from "lucide-react";

const socialLinks = [
    { Icon: Instagram, href: "https://www.instagram.com", color: "hover:text-pink-500", name: "Instagram" },
    { Icon: MessageCircle, href: "https://www.whatsapp.com", color: "hover:text-green-500", name: "WhatsApp" },
    { Icon: Facebook, href: "https://www.facebook.com", color: "hover:text-blue-600", name: "Facebook" },
    { Icon: Linkedin, href: "https://www.linkedin.com", color: "hover:text-blue-700", name: "LinkedIn" },
    { Icon: Twitter, href: "https://www.twitter.com", color: "hover:text-sky-400", name: "Twitter" },
];

export default function ProfessionalFooter() {
    return (
        <footer className="bg-black text-white py-16 px-6 border-t border-white/10 font-sans">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <div className="space-y-8">
                    <div>
                        <h3 className="text-3xl font-black italic tracking-tighter text-orange-400 mb-2 uppercase">
                            Sports Experience
                        </h3>
                        <p className="text-gray-500 text-sm max-w-sm font-medium">
                            Connecting athletes with premium sports slots in Gujranwala.
                        </p>
                    </div>

                    <div className="space-y-5">
                        <div className="flex items-center gap-4 text-gray-300">
                            <div className="p-2.5 bg-white/5 rounded-xl border border-white/5">
                                <User size={22} className="text-orange-400" />
                            </div>
                            <div>
                                <p className="text-[10px] uppercase text-gray-500 font-black tracking-widest">CEO / Founder</p>
                                <p className="text-base font-bold italic tracking-tight">Kinza Bilal</p>
                            </div>
                        </div>

                        <a href="tel:+923146629301" className="flex items-center gap-4 text-gray-300 hover:text-orange-400 transition-all group font-bold">
                            <div className="p-2.5 bg-white/5 rounded-xl border border-white/5 group-hover:scale-110 transition-transform">
                                <Phone size={22} className="text-orange-400" />
                            </div>
                            +92 314 6629301
                        </a>

                        <a href="mailto:kinzabilal.9t@gmail.com" className="flex items-center gap-4 text-gray-300 hover:text-orange-400 transition-all group font-bold">
                            <div className="p-2.5 bg-white/5 rounded-xl border border-white/5 group-hover:scale-110 transition-transform">
                                <Mail size={22} className="text-orange-400" />
                            </div>
                            kinzabilal.9t@gmail.com
                        </a>

                        <div className="flex items-center gap-4 text-gray-300">
                            <div className="p-2.5 bg-white/5 rounded-xl border border-white/5">
                                <MapPin size={22} className="text-orange-400" />
                            </div>
                            <span className="text-sm font-bold italic">Star Sport Club, Gujranwala</span>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-4 pt-6 border-t border-white/5">
                        {socialLinks.map((social, index) => (
                            <motion.a
                                key={index}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ y: -8, scale: 1.1 }}
                                className={`p-3.5 bg-white/5 rounded-2xl border border-white/10 transition-all duration-300 ${social.color} shadow-lg`}
                            >
                                <social.Icon size={24} />
                            </motion.a>
                        ))}
                    </div>
                </div>
                <div className="w-full h-[400px] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl relative group">
                    <iframe
                        title="Jinnah Stadium Gujranwala"
                        src="https://www.google.com/maps?q=Jinnah+Stadium+Gujranwala&output=embed"
                        className="absolute inset-0 w-full h-full grayscale opacity-70 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                    />
                    <div className="absolute inset-0 pointer-events-none border-[15px] border-black/30 rounded-[2.5rem]" />
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 text-center">
                <p className="text-gray-300 text-[10px] tracking-[0.5em] uppercase font-black">
                    © 2026 Sports Experience • Founded by Kinza Bilal
                </p>
            </div>
        </footer>
    );
}
