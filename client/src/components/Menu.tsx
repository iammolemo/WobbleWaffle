import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import waffleImage from "@assets/waffles_1759324186487.jpeg";

const waffles = [
  {
    name: "Rainbow Drizzle",
    description: "Fluffy golden waffle stick drizzled with rich chocolate sauce, creamy white chocolate sauce, and smooth caramel sauce, then topped with colorful sprinkles. A sweet treat with three delicious sauces in every bite!",
    price: "R35",
    priceType: "Fully Loaded",
    image: waffleImage
  },
  {
    name: "Choc Chip Heaven",
    description: "Warm waffle stick dipped in rich chocolate sauce and dressed with creamy white chocolate sauce, topped with crunchy chocolate chips and a scoop of ice-cream. Choose your ice-cream topping: sweet mixed berries or warm apple cinnamon sauce on top!",
    price: "R45",
    priceType: "Fully Loaded",
    image: waffleImage
  },
  {
    name: "Oreo Dream",
    description: "Fresh waffle stick dipped in creamy white chocolate sauce, dressed with rich chocolate sauce and smooth caramel sauce, topped with crushed Oreos. Served with a scoop of ice-cream on the side, with your choice of sweet mixed berries or warm apple cinnamon sauce on top of the ice-cream!",
    price: "R55",
    priceType: "Fully Loaded",
    image: waffleImage
  }
];

const toppings = {
  sweet: [
    { name: "Fresh Strawberries", price: "R7" },
    { name: "Blueberries", price: "R7" },
    { name: "Banana Slices", price: "R7" },
    { name: "Whipped Cream", price: "R10" },
    { name: "Ice-Cream Scoop (with fruit sauce)", price: "R10" }
  ],
  sauces: [
    { name: "Chocolate Sauce", price: "R6" },
    { name: "White Chocolate Sauce", price: "R6" },
    { name: "Caramel Sauce", price: "R6" }
  ],
  extras: [
    { name: "Chocolate Chips", price: "R6" },
    { name: "Crushed Nuts", price: "R6" },
    { name: "Cinnamon Sugar", price: "R6" },
    { name: "Sprinkles", price: "R6" },
    { name: "Crushed Oreos", price: "R10" }
  ]
};

export default function Menu() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="menu" className="py-20 px-4 bg-accent scroll-mt-20" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl text-center mb-6 text-foreground font-heading font-bold"
        >
          Our Delicious Menu
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-lg text-muted-foreground mb-16 max-w-2xl mx-auto"
        >
          All waffles are made fresh to order with premium ingredients. Customize with your favorite toppings!
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {waffles.map((waffle, index) => (
            <motion.div
              key={waffle.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col"
              data-testid={`card-waffle-${index}`}
            >
              <div className="w-full h-64 bg-accent flex items-center justify-center">
                <img 
                  src={waffle.image} 
                  alt={waffle.name} 
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-heading font-bold text-foreground mb-3">{waffle.name}</h3>
                <p className="text-muted-foreground mb-4 flex-grow">{waffle.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-3xl font-bold text-secondary" data-testid={`text-price-${index}`}>{waffle.price}</span>
                  <span className="text-sm text-muted-foreground">{waffle.priceType}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-card rounded-2xl p-8 shadow-lg"
        >
          <h3 className="text-3xl font-heading font-bold text-center text-foreground mb-8">
            Customize Your Waffle
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-xl font-heading font-semibold text-secondary mb-4">Sauces & Spreads</h4>
              <ul className="space-y-2 text-muted-foreground">
                {toppings.sauces.map((topping, index) => (
                  <li key={topping.name} className="flex justify-between" data-testid={`topping-sauce-${index}`}>
                    <span>{topping.name}</span>
                    <span className="font-semibold text-foreground">{topping.price}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-heading font-semibold text-secondary mb-4">Sweet Toppings</h4>
              <ul className="space-y-2 text-muted-foreground">
                {toppings.sweet.map((topping, index) => (
                  <li key={topping.name} className="flex justify-between" data-testid={`topping-sweet-${index}`}>
                    <span>{topping.name}</span>
                    <span className="font-semibold text-foreground">{topping.price}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-heading font-semibold text-secondary mb-4">Extras & Crunch</h4>
              <ul className="space-y-2 text-muted-foreground">
                {toppings.extras.map((topping, index) => (
                  <li key={topping.name} className="flex justify-between" data-testid={`topping-extra-${index}`}>
                    <span>{topping.name}</span>
                    <span className="font-semibold text-foreground">{topping.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 p-6 bg-accent rounded-xl text-center">
            <p className="text-lg font-heading font-semibold text-foreground">
              🎉 Customize Any Waffle! Add your favorite toppings to create your perfect treat
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
