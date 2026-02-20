import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "How do I book a cricket slot?",
    answer:
      "You can book a cricket slot by selecting the available time from the booking page and completing the payment. Instant confirmation is provided after booking.",
  },
  {
    question: "Can I reschedule my football booking?",
    answer:
      "Yes, football bookings can be rescheduled up to 2 hours before your slot time, depending on availability.",
  },
  {
    question: "Is badminton equipment included in the booking?",
    answer:
      "Basic badminton equipment is available on request. You may also bring your own equipment.",
  },
  {
    question: "What payment methods are accepted?",
    answer:
      "We accept debit cards, credit cards, JazzCash, and EasyPaisa for all sports bookings.",
  },
  {
    question: "Can I cancel my slot after booking?",
    answer:
      "Cancellations are allowed within 30 minutes of booking. Refund policies may apply.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div
      className="min-h-screen text-white flex items-center justify-center p-8"
      style={{
        background: `linear-gradient(
          to bottom,
          #000000  20%,      /* top */
          #000000 20%,     /* middle */
          #000000 100%     /* bottom */
        ) `,
      }}
    >
      <div className="w-full max-w-3xl">
        <h2 className="text-4xl font-bold text-orange-400 mb-8 text-center">
          Sports Booking FAQs
        </h2>

        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border border-orange-400 rounded-xl mb-4 overflow-hidden"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full text-left p-5 bg-black hover:bg-zinc-900 transition flex justify-between items-center"
            >
              <span className="font-semibold">{faq.question}</span>
              <span className="text-orange-400 text-xl">
                {activeIndex === index ? "-" : "+"}
              </span>
            </button>

            <AnimatePresence>
              {activeIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="bg-zinc-900 px-5"
                >
                  <p className="py-4 text-gray-300">{faq.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
