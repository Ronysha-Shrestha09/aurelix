import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { lockScroll } from "../lib/scroll";

const navItems = [
  { name: "Collection", href: "#collection" },
  { name: "Story", href: "#story" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  // Solid background once the page is scrolled
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Highlight the nav link for the section currently in view
  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Mobile menu: freeze the page behind it, close on Escape or when widening to desktop
  useEffect(() => {
    if (!menuOpen) return;
    lockScroll(true);

    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onResize = () => mq.matches && setMenuOpen(false);

    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 w-full z-50 transition-[background-color,border-color,box-shadow] duration-500 border-b ${
        solid
          ? "bg-black/80 backdrop-blur-xl border-[#D4AF37]/20 shadow-lg"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#home"
          onClick={() => setMenuOpen(false)}
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-bold tracking-[0.35em] text-[#D4AF37]"
        >
          AURELIX
        </motion.a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-5 lg:gap-10 text-sm uppercase tracking-widest">
          {navItems.map((item) => {
            const isActive = active === item.href;
            return (
              <li key={item.name} className="relative group">
                <a
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`inline-block transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:text-[#D4AF37] ${
                    isActive ? "text-[#D4AF37]" : ""
                  }`}
                >
                  {item.name}
                </a>
                <span
                  className={`absolute left-0 -bottom-1 h-[2px] bg-[#D4AF37] transition-all duration-300 group-hover:w-full ${
                    isActive ? "w-full" : "w-0"
                  }`}
                />
              </li>
            );
          })}
        </ul>

        {/* Desktop Explore Button */}
        <motion.a
          href="#collection"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.96 }}
          className="hidden md:block ml-4 lg:ml-8 shrink-0 whitespace-nowrap px-5 py-2 border border-[#D4AF37] rounded-full hover:bg-[#D4AF37] hover:text-black transition-colors duration-300"
        >
          Explore
        </motion.a>

        {/* Mobile Menu Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          className="md:hidden"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-black/95 backdrop-blur-lg border-t border-[#D4AF37]/20"
          >
            <div className="flex flex-col items-center py-6 space-y-6">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`uppercase tracking-widest hover:text-[#D4AF37] transition-colors ${
                    active === item.href ? "text-[#D4AF37]" : ""
                  }`}
                >
                  {item.name}
                </a>
              ))}

              <a
                href="#collection"
                onClick={() => setMenuOpen(false)}
                className="border border-[#D4AF37] px-5 py-2 rounded-full hover:bg-[#D4AF37] hover:text-black transition-colors"
              >
                Explore
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default Navbar;
