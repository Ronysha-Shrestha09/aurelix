import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";

const links = [
  { name: "Home", href: "#home" },
  { name: "Collection", href: "#collection" },
  { name: "About", href: "#story" },
  { name: "Contact", href: "#contact" },
];

// TODO: replace with Aurelix's real profile URLs
const socials = [
  { name: "Instagram", href: "https://www.instagram.com/", Icon: FaInstagram },
  { name: "Facebook", href: "https://www.facebook.com/", Icon: FaFacebookF },
  { name: "LinkedIn", href: "https://www.linkedin.com/", Icon: FaLinkedinIn },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#D4AF37]/10 mt-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 py-16">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <a href="#home" className="font-serif text-3xl font-bold">
              AURELIX
            </a>
            <p className="text-gray-400 mt-4 leading-7">
              Timeless craftsmanship. Modern luxury.
              Designed for those who value every second.
            </p>
          </div>

          {/* Links */}
          <nav aria-label="Footer">
            <h3 className="font-semibold text-xl mb-4">Quick Links</h3>
            <ul className="space-y-3 text-gray-400">
              {links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-[#D4AF37] transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div>
            <h3 className="font-semibold text-xl mb-4">Follow Us</h3>
            <div className="flex gap-4 text-[#D4AF37] text-2xl">
              {socials.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="inline-block hover:scale-110 hover:text-white transition duration-300"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[#D4AF37]/10 mt-10 pt-6 text-center text-gray-500">
          © {new Date().getFullYear()} AURELIX. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
