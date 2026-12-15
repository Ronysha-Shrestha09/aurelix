import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import Modal from "./Modal";

const empty = { name: "", email: "", message: "" };

export default function ContactModal({ open, onClose, subject }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const close = () => {
    onClose();
    // Reset after the exit animation finishes
    setTimeout(() => {
      setForm(empty);
      setErrors({});
      setSent(false);
    }, 300);
  };

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((errs) => ({ ...errs, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Please enter a valid email.";
    if (form.message.trim().length < 10) next.message = "Tell us a little more (10+ characters).";
    setErrors(next);
    if (Object.keys(next).length) return;

    // TODO: send to a backend or email service. For now we only confirm locally.
    setSent(true);
  };

  const field =
    "w-full bg-black/40 border rounded-xl px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors focus:border-[#D4AF37]";

  return (
    <Modal open={open} onClose={close} labelledBy="contact-title">
      <div className="p-8 sm:p-10">
        {sent ? (
          <div className="text-center py-10">
            <CheckCircle2 size={56} className="mx-auto text-[#D4AF37]" />
            <h2 id="contact-title" className="font-serif text-3xl font-bold mt-6">
              Thank you, {form.name.split(" ")[0]}
            </h2>
            <p className="text-gray-400 mt-4 leading-7">
              Your enquiry has been received. A member of our team will be in touch shortly.
            </p>
            <button
              onClick={close}
              className="mt-8 bg-[#D4AF37] text-black px-7 py-3 rounded-full font-semibold hover:brightness-110 transition"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <p className="text-[#D4AF37] uppercase tracking-[6px] text-sm mb-3">Contact</p>
            <h2 id="contact-title" className="font-serif text-3xl sm:text-4xl font-bold">
              {subject ? `Enquire about ${subject}` : "Get in touch"}
            </h2>

            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
              <div>
                <input
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={update("name")}
                  className={`${field} ${errors.name ? "border-red-500/70" : "border-[#D4AF37]/20"}`}
                />
                {errors.name && <p className="text-red-400 text-sm mt-2">{errors.name}</p>}
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email address"
                  value={form.email}
                  onChange={update("email")}
                  className={`${field} ${errors.email ? "border-red-500/70" : "border-[#D4AF37]/20"}`}
                />
                {errors.email && <p className="text-red-400 text-sm mt-2">{errors.email}</p>}
              </div>
              <div>
                <textarea
                  rows={4}
                  placeholder={subject ? `I'd like to know more about the ${subject}…` : "How can we help?"}
                  value={form.message}
                  onChange={update("message")}
                  className={`${field} resize-none ${errors.message ? "border-red-500/70" : "border-[#D4AF37]/20"}`}
                />
                {errors.message && <p className="text-red-400 text-sm mt-2">{errors.message}</p>}
              </div>
              <button
                type="submit"
                className="w-full bg-[#D4AF37] text-black py-4 rounded-full font-semibold hover:brightness-110 active:scale-[0.98] transition"
              >
                Send Enquiry
              </button>
            </form>
          </>
        )}
      </div>
    </Modal>
  );
}
