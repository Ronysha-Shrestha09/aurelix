import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import "lenis/dist/lenis.css";
import { initSmoothScroll } from "./lib/scroll";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Featured from "./components/Featured";
import Features from "./components/Features";
import Parallax from "./components/Parallax";
import Story from "./components/Story";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import ContactModal from "./components/ContactModal";

// Loaded on-demand instead of bundled into the initial page load
const Watch3D = lazy(() => import("./components/Watch3D"));

function App() {
  const [contact, setContact] = useState({ open: false, subject: null });

  useEffect(() => initSmoothScroll(), []);

  const openContact = useCallback(
    (subject = null) => setContact({ open: true, subject }),
    []
  );
  const closeContact = useCallback(
    () => setContact((c) => ({ ...c, open: false })),
    []
  );

  return (
    // Respects the visitor's "reduce motion" OS setting
    <MotionConfig reducedMotion="user">
      <div className="bg-[#090909] min-h-screen text-white">
        <Navbar />
        <main>
          <Hero />
          <Suspense fallback={<div className="h-[32vh] sm:h-[46vh] md:h-[70vh] w-full bg-[#090909]" />}>
            <Watch3D />
          </Suspense>
          <Featured onEnquire={openContact} />
          <Features />
          <Parallax />
          <Story />
          <Testimonials />
          <CTA onContact={() => openContact()} />
        </main>
        <Footer />
      </div>

      <ContactModal
        open={contact.open}
        subject={contact.subject}
        onClose={closeContact}
      />
    </MotionConfig>
  );
}

export default App;
