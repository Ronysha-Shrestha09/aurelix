import { useRef, useState } from "react";
import Watch1 from "../assets/images/watch1.jpg";
import Watch2 from "../assets/images/watch2.jpg";
import Watch3 from "../assets/images/watch3.jpg";

import { motion } from "framer-motion";
import { containerVariants, fadeUp } from "../animations/variants";
import Modal from "./Modal";

const watches = [
  {
    id: 1,
    name: "Heritage Collection",
    description: "Classic elegance with Swiss precision.",
    details:
      "A tribute to traditional watchmaking, the Heritage pairs a polished case with a clean, legible dial for everyday refinement.",
    price: "$2,499",
    image: Watch1,
    specs: [
      ["Movement", "Swiss automatic"],
      ["Case", "40 mm stainless steel"],
      ["Water resistance", "100 m"],
      ["Power reserve", "42 hours"],
    ],
  },
  {
    id: 2,
    name: "Midnight Edition",
    description: "Bold design for modern professionals.",
    details:
      "A deep, dark dial and understated case make the Midnight Edition equally at home in the boardroom and after hours.",
    price: "$3,199",
    image: Watch2,
    specs: [
      ["Movement", "Swiss automatic"],
      ["Case", "42 mm black PVD steel"],
      ["Water resistance", "200 m"],
      ["Power reserve", "70 hours"],
    ],
  },
  {
    id: 3,
    name: "Royal Gold",
    description: "Luxury craftsmanship in every detail.",
    details:
      "Our flagship timepiece, finished by hand in warm gold tones for those who want their watch to make a statement.",
    price: "$4,299",
    image: Watch3,
    specs: [
      ["Movement", "Swiss automatic chronometer"],
      ["Case", "41 mm gold-plated steel"],
      ["Water resistance", "100 m"],
      ["Power reserve", "80 hours"],
    ],
  },
];

export default function Featured({ onEnquire }) {
  const [selected, setSelected] = useState(null);
  // Remember the last watch so the panel keeps its content while animating closed
  const lastShown = useRef(null);
  if (selected) lastShown.current = selected;
  const shown = selected ?? lastShown.current;

  const enquire = () => {
    const name = selected.name;
    setSelected(null);
    onEnquire?.(name);
  };

  return (
    <motion.section
      id="collection"
      className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 py-24"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      <motion.div variants={fadeUp} className="text-center mb-16">
        <p className="text-[#D4AF37] uppercase tracking-[6px] mb-3">
          Collection
        </p>

        <h2 className="font-serif text-4xl sm:text-5xl font-bold">
          Featured Collection
        </h2>

        <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
          Explore our signature timepieces designed with precision,
          elegance, and timeless craftsmanship.
        </p>
      </motion.div>

      <motion.div
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
      >
        {watches.map((watch) => (
          <motion.div key={watch.id} variants={fadeUp}>
            <motion.article
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="group h-full flex flex-col bg-[#111111] rounded-3xl p-8 border border-[#D4AF37]/10 hover:border-[#D4AF37]/50 hover:shadow-[0_0_30px_rgba(212,175,55,0.12)] transition-[border-color,box-shadow] duration-300"
            >
              <button
                onClick={() => setSelected(watch)}
                aria-label={`View details for ${watch.name}`}
                className="block overflow-hidden rounded-2xl"
              >
                <img
                  src={watch.image}
                  alt={watch.name}
                  loading="lazy"
                  className="w-full h-64 object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </button>

              <h3 className="font-serif text-2xl mt-8">{watch.name}</h3>

              <p className="text-gray-400 mt-3 text-sm leading-6">
                {watch.description}
              </p>

              <p className="text-[#D4AF37] text-xl mt-3">{watch.price}</p>

              <motion.button
                onClick={() => setSelected(watch)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-6 self-start border border-[#D4AF37] px-5 py-2 rounded-full hover:bg-[#D4AF37] hover:text-black transition-colors duration-300"
              >
                View Details
              </motion.button>
            </motion.article>
          </motion.div>
        ))}
      </motion.div>

      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        labelledBy="watch-title"
      >
        {shown && (
          <div className="grid md:grid-cols-2">
            <img
              src={shown.image}
              alt={shown.name}
              className="w-full h-64 md:h-full object-cover"
            />
            <div className="p-8 sm:p-10">
              <p className="text-[#D4AF37] uppercase tracking-[6px] text-sm mb-3">
                Aurelix
              </p>
              <h2 id="watch-title" className="font-serif text-3xl sm:text-4xl font-bold">
                {shown.name}
              </h2>
              <p className="text-[#D4AF37] text-2xl mt-3">{shown.price}</p>
              <p className="text-gray-400 mt-5 leading-7">{shown.details}</p>

              <dl className="mt-6 divide-y divide-[#D4AF37]/10 border-y border-[#D4AF37]/10">
                {shown.specs.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 py-3 text-sm">
                    <dt className="text-gray-500">{label}</dt>
                    <dd className="text-right">{value}</dd>
                  </div>
                ))}
              </dl>

              <button
                onClick={enquire}
                className="mt-8 w-full bg-[#D4AF37] text-black py-4 rounded-full font-semibold hover:brightness-110 active:scale-[0.98] transition"
              >
                Enquire About This Watch
              </button>
            </div>
          </div>
        )}
      </Modal>
    </motion.section>
  );
}
