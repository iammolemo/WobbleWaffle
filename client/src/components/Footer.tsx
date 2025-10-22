import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-3xl font-display font-bold mb-4 text-white">Wobble Waffle</h3>
            <p className="text-gray-300 mb-4">
              Bringing fresh, artisan waffles to your doorstep. Made with love, served with a smile.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-heading font-bold mb-4 text-white">Contact Us</h4>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center" data-testid="contact-email">
                <FaEnvelope className="mr-3 text-primary" />
                <a href="mailto:wobblewaffles@outlook.com" className="hover:text-primary transition-colors">
                  wobblewaffles@outlook.com
                </a>
              </li>
              <li className="flex items-center" data-testid="contact-phone">
                <FaPhone className="mr-3 text-primary" />
                <a href="tel:+27733681722" className="hover:text-primary transition-colors">
                  +27 73 368 1722
                </a>
              </li>
              <li className="flex items-center" data-testid="contact-location">
                <FaMapMarkerAlt className="mr-3 text-primary" />
                <span>South Africa</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-heading font-bold mb-4 text-white">Follow Us</h4>
            <p className="text-gray-300 mb-4">Stay updated with our latest creations and locations!</p>
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/wobble_wafflesss?igsh=eHJudzBkY2NsYmp5"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-primary rounded-full flex items-center justify-center hover:bg-secondary transition-colors duration-300"
                data-testid="link-instagram"
                aria-label="Follow us on Instagram"
              >
                <FaInstagram className="text-xl text-white" />
              </a>
              <a
                href="https://www.tiktok.com/@wobble_waffles?_t=ZM-90caaEw8RX1&_r=1"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-primary rounded-full flex items-center justify-center hover:bg-secondary transition-colors duration-300"
                data-testid="link-tiktok"
                aria-label="Follow us on TikTok"
              >
                <FaTiktok className="text-xl text-white" />
              </a>
              <a
                href="https://wa.me/27733681722"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-primary rounded-full flex items-center justify-center hover:bg-secondary transition-colors duration-300"
                data-testid="link-whatsapp"
                aria-label="Chat on WhatsApp"
              >
                <FaWhatsapp className="text-xl text-white" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Wobble Waffle. All rights reserved. Made with <span className="text-primary">❤</span> and waffles.</p>
        </div>
      </div>
    </footer>
  );
}
