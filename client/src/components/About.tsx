import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import waffleImage from "@assets/waffles_1759324186487.jpeg";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="about" className="py-20 px-4 bg-background scroll-mt-20" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl text-center mb-16 text-foreground font-heading font-bold"
        >
          Our Story
        </motion.h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img 
              src={waffleImage} 
              alt="Fresh waffles with toppings" 
              className="rounded-2xl shadow-2xl w-full h-auto object-cover"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-3xl font-heading font-bold text-secondary mb-6">
              Welcome to Wobble Waffle!
            </h3>
            <p className="text-lg text-muted-foreground mb-4">
              We bring the joy of freshly-made, artisan waffles directly to you! Whether it's a bustling farmer's market, 
              a school event, or a corporate gathering, our mobile waffle cart serves up warm, delicious waffles made with love and care.
            </p>
            <p className="text-lg text-muted-foreground mb-4">
              Each waffle is crafted on-site, ensuring you get the freshest, most delightful experience. 
              From classic favorites to creative combinations, we offer a variety of options to satisfy every craving.
            </p>
            <p className="text-lg text-muted-foreground">
              <strong className="text-secondary">Our Promise:</strong> Quality ingredients, authentic recipes, and a commitment 
              to making every event a little more special with our wobbling good waffles!
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
