// pages/ContactPage.jsx
import React, { useState } from "react";
import { FiInstagram, FiTwitter, FiMail, FiMapPin, FiMessageCircle } from "react-icons/fi";
import { FaFacebookF } from "react-icons/fa";

const Contact = () => {

    
const faqs = [
  {
    q: "How do I mint my first NFT?",
    a: "Connect your wallet, click 'Create', upload your artwork, set a price or auction, and hit Mint. It takes under 2 minutes.",
  },
  {
    q: "What wallets are supported?",
    a: "We support MetaMask, WalletConnect, Coinbase Wallet, and Phantom. More coming soon.",
  },
  {
    q: "What are the platform fees?",
    a: "NFTme charges a 2.5% fee on each sale. Creators keep 97.5% — plus royalties on every future resale.",
  },
];

const socials = [
  { icon: <FiInstagram size={18} />, label: "Instagram", handle: "@nftme.official" },
  { icon: <FaFacebookF size={16} />, label: "Facebook",  handle: "NFTme" },
  { icon: <FiTwitter size={18} />,   label: "Twitter",   handle: "@nftme" },
];


  const [open, setOpen] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div
      className="min-h-screen font-sans text-white relative overflow-hidden"
      
    >
      {/* ── Glow blobs ── */}
      <div className="absolute top-0 right-0 w-60 h-60 md:w-96 md:h-96 bg-purple-700/40 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-72 h-72 md:w-[450px] md:h-[400px] bg-purple-500/25 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-40 h-40 bg-pink-600/15 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16">

        {/* ── HERO ── */}
        <section className="pt-16 sm:pt-20 md:pt-28 pb-14 md:pb-20 text-center">
          <span className="inline-block text-purple-400 text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            Get In Touch
          </span>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-5"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            We'd Love To{" "}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Hear
            </span>{" "}
            From You
          </h1>
          <p className="text-white/50 text-sm sm:text-base md:text-lg max-w-lg mx-auto leading-relaxed">
            Whether you have a question, a partnership idea, or just want to say hello — our team is always ready to connect.
          </p>
        </section>

        {/* ── MAIN GRID: Form + Info ── */}
        <section className="grid md:grid-cols-5 gap-8 md:gap-10 pb-20 md:pb-28">

          {/* ── Contact Form (3 cols) ── */}
          <div
            className="md:col-span-3 rounded-2xl p-6 sm:p-8"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full py-10 text-center gap-4">
                <div className="w-16 h-16 rounded-full flex items-center justify-center bg-purple-500/20 border border-purple-500/30">
                  <FiMessageCircle size={28} className="text-purple-400" />
                </div>
                <h3 className="text-xl font-bold" style={{ fontFamily: "'Syne', sans-serif" }}>Message Sent!</h3>
                <p className="text-white/50 text-sm max-w-xs">Thanks for reaching out. We'll get back to you within 24 hours.</p>
                <button
                  onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                  className="mt-2 text-purple-400 text-sm underline underline-offset-4 hover:text-purple-300 transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-xl sm:text-2xl font-bold mb-6" style={{ fontFamily: "'Syne', sans-serif" }}>
                  Send A Message
                </h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-white/50 text-xs font-medium uppercase tracking-wider">Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Your name"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 outline-none focus:border-purple-500 transition-colors"
                        style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-white/50 text-xs font-medium uppercase tracking-wider">Email</label>
                      <input
                        type="email"
                        required
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 outline-none focus:border-purple-500 transition-colors"
                        style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-white/50 text-xs font-medium uppercase tracking-wider">Subject</label>
                    <input
                      type="text"
                      required
                      placeholder="What's this about?"
                      value={form.subject}
                      onChange={e => setForm({ ...form, subject: e.target.value })}
                      className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 outline-none focus:border-purple-500 transition-colors"
                      style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-white/50 text-xs font-medium uppercase tracking-wider">Message</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell us everything..."
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 outline-none focus:border-purple-500 transition-colors resize-none"
                      style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-3 rounded-xl text-sm hover:opacity-90 transition-opacity mt-1"
                  >
                    Send Message →
                  </button>
                </form>
              </>
            )}
          </div>

          {/* ── Info Panel (2 cols) ── */}
          <div className="md:col-span-2 flex flex-col gap-5">

            {/* Contact details */}
            {[
              { icon: <FiMail size={18} />, label: "Email Us", value: "hello@nftme.io" },
              { icon: <FiMapPin size={18} />, label: "Our Location", value: "Tokyo, Japan" },
              { icon: <FiMessageCircle size={18} />, label: "Response Time", value: "Within 24 hours" },
            ].map(({ icon, label, value }) => (
              <div
                key={label}
                className="rounded-2xl p-5 flex items-center gap-4"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <div className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-purple-400"
                  style={{ background: "rgba(160,80,255,0.15)", border: "1px solid rgba(160,80,255,0.2)" }}
                >
                  {icon}
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider mb-0.5">{label}</p>
                  <p className="text-white font-semibold text-sm">{value}</p>
                </div>
              </div>
            ))}

            {/* Socials */}
            <div
              className="rounded-2xl p-5"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <p className="text-white/40 text-xs uppercase tracking-wider mb-4">Follow Us</p>
              <div className="flex flex-col gap-3">
                {socials.map(({ icon, label, handle }) => (
                  <div key={label} className="flex items-center gap-3 cursor-pointer group">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-purple-400 group-hover:bg-purple-500/20 transition-colors"
                      style={{ border: "1px solid rgba(255,255,255,0.12)" }}
                    >
                      {icon}
                    </div>
                    <div>
                      <p className="text-white/40 text-[10px] uppercase tracking-wider">{label}</p>
                      <p className="text-white text-sm font-medium group-hover:text-purple-400 transition-colors">{handle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="pb-20 md:pb-28">
          <div className="text-center mb-10">
            <span className="text-purple-400 text-xs font-semibold tracking-[0.18em] uppercase">FAQ</span>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-extrabold mt-3"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Common Questions
            </h2>
          </div>
          <div className="flex flex-col gap-3 max-w-2xl mx-auto">
            {faqs.map(({ q, a }, i) => (
              <div
                key={i}
                className="rounded-2xl overflow-hidden cursor-pointer"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                onClick={() => setOpen(open === i ? null : i)}
              >
                <div className="flex justify-between items-center px-5 sm:px-6 py-4 sm:py-5">
                  <p className="text-sm sm:text-base font-semibold pr-4" style={{ fontFamily: "'Syne', sans-serif" }}>{q}</p>
                  <span className="text-purple-400 text-lg flex-shrink-0">{open === i ? "−" : "+"}</span>
                </div>
                {open === i && (
                  <div className="px-5 sm:px-6 pb-4 sm:pb-5">
                    <p className="text-white/50 text-sm leading-relaxed">{a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default Contact;