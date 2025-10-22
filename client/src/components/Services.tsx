import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaStore, FaSchool, FaBuilding, FaBirthdayCake, FaBaby } from "react-icons/fa";

const services = [
  {
    icon: FaStore,
    title: "Markets",
    description: "Visit us at local markets for fresh, on-the-spot waffle creations every weekend.",
    color: "bg-primary"
  },
  {
    icon: FaSchool,
    title: "School Events",
    description: "Make your school events special with our delicious waffles. Perfect for fundraisers and celebrations.",
    color: "bg-secondary"
  },
  {
    icon: FaBuilding,
    title: "Corporate Events",
    description: "Treat your team or clients to artisan waffles at your next corporate gathering or team building event.",
    color: "bg-primary"
  },
  {
    icon: FaBirthdayCake,
    title: "Private Parties",
    description: "Add a special touch to your celebrations! We bring fresh waffles to birthdays, weddings, and all your special occasions.",
    color: "bg-secondary"
  },
  {
    icon: FaBaby,
    title: "Baby Showers",
    description: "Celebrate new beginnings with our delightful waffles. A sweet addition to your baby shower celebration!",
    color: "bg-primary"
  },
  {
    icon: FaBirthdayCake,
    title: "Kids Festivals/Events",
    description: "Make kids' festivals and events extra fun with our delicious waffles. Perfect for creating sweet memories!",
    color: "bg-secondary"
  }
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="services" className="py-20 px-4 bg-background scroll-mt-20" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl text-center mb-16 text-foreground font-heading font-bold"
        >
          Where You'll Find Us
        </motion.h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center bg-card p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                data-testid={`service-card-${index}`}
              >
                <div className={`w-20 h-20 ${service.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <Icon className="text-3xl text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-foreground mb-4">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-xl text-muted-foreground mb-6">
            Interested in having us at your event? Get in touch!
          </p>
          <a
            href="#contact"
            className="inline-block bg-secondary text-secondary-foreground px-8 py-4 rounded-full text-lg font-heading font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-lg hover:shadow-xl"
            data-testid="button-book-us"
          >
            Book Us Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}
