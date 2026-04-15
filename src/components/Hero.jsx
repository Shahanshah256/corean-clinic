import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-pink-100 via-white to-pink-50 py-24 text-center overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl font-bold mb-4">Reveal Your Glass Skin ✨</h1>
        <p className="text-gray-600 mb-8">Advanced Korean Skin Treatments</p>

        <div className="flex justify-center gap-4">
          <button className="bg-pink-500 text-white px-6 py-3 rounded-full shadow-lg hover:scale-105 transition">
            Book Now
          </button>

          <a href="https://wa.me/919999999999" className="glass-btn">
            WhatsApp
          </a>

          <a href="tel:+919999999999" className="glass-btn">
            Call
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
