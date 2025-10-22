import { motion } from "framer-motion";
import logoImage from "@assets/waffleLogo_1759324186478.jpeg";

export default function Hero() {
  return (
    <section className="hero-gradient min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-block p-5 bg-white rounded-3xl shadow-2xl mb-8"
        >
          <img 
            src={logoImage} 
            alt="Wobble Waffle Logo" 
            className="w-48 h-48 mx-auto object-contain rounded-2xl"
          />
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-7xl font-display font-bold text-foreground mb-4"
        >
          Wobble Waffle
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-2xl md:text-3xl font-heading text-secondary mb-6"
        >
          Artisan Waffles Made Fresh, Just for You
        </motion.p>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8"
        >
          Delicious, freshly-made waffles at your events, farmer's markets, schools, and special occasions. 
          Experience the perfect wobble in every bite!
        </motion.p>
        
        <motion.a
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          href="#menu"
          className="inline-block bg-secondary text-secondary-foreground px-8 py-4 rounded-full text-lg font-heading font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-lg hover:shadow-xl"
          data-testid="button-view-menu"
        >
          View Our Menu
        </motion.a>
      </div>
    </section>
  );
}
