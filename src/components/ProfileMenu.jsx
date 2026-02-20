import { motion, AnimatePresence } from "framer-motion";
import { User, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

export default function ProfileMenu() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800"
      >
        <User size={18} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute right-0 mt-3 w-64 bg-black border border-gray-800 rounded-2xl shadow-xl p-4 text-white"
          >
            <p className="font-bold text-">{user?.fullName}</p>
            <p className="text-sm text-gray-400">{user?.email}</p>

            <button
              onClick={() => setConfirm(true)}
              className="mt-4 w-full flex items-center justify-center gap-2 bg-orange-400 text-black py-2 rounded-xl font-bold"
            >
              Logout <LogOut size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {confirm && (
          <motion.div
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-[300]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="bg-black border border-gray-700 p-8 rounded-2xl text-center text-white">
              <p className="mb-4 font-bold">
                Are you sure you are logging out?
              </p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => {
                    logout();
                    window.location.href = "/";
                  }}
                  className="bg-orange-400 text-black px-6 py-2 rounded-xl font-bold"
                >
                  Yes
                </button>
                <button
                  onClick={() => setConfirm(false)}
                  className="border border-gray-600 px-6 py-2 rounded-xl"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
