// pages/AboutPage.jsx
import React from "react";

const About = () => {
    
const team = [
  { name: "Kartik Bansal", role: "Founder & CEO", avatar: "https://i.pravatar.cc/150?img=11" },
  { name: "Ferhat Deniz",  role: "Lead Artist",   avatar: "https://th.bing.com/th/id/OIP.E6_B34HHbwOKShlREvIS5wHaLG?w=204&h=306&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
  { name: "Polina K.",     role: "UX Designer",   avatar: "https://i.pravatar.cc/150?img=13" },
  { name: "Javier Miranda",role: "Blockchain Dev", avatar: "https://th.bing.com/th/id/OIP.p4g7MLBiJfn7PkAHLojJNQHaLH?w=204&h=306&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
];

const stats = [
  { value: "32k+", label: "Artworks Listed" },
  { value: "20k+", label: "Active Auctions" },
  { value: "10k+", label: "Global Artists"  },
  { value: "99%",  label: "Happy Collectors"},
];

const values = [
  {
    icon: "✦",
    title: "Creator First",
    desc: "We built every feature with artists in mind — from royalty splits to one-click minting.",
  },
  {
    icon: "◈",
    title: "True Ownership",
    desc: "Blockchain-verified provenance means your digital art is truly, provably yours.",
  },
  {
    icon: "⬡",
    title: "Open Community",
    desc: "No gatekeepers. Any artist, anywhere, can list, auction, and earn on NFTme.",
  },
];

  return (
    <div
      className="min-h-screen font-sans text-white relative"
    >
        <div className="absolute left-0 top-0 w-[200px] h-[200px] md:w-[300px] md:h-[300px] bg-purple-600/50 blur-[140px] rounded-full" />
      <div className="absolute top-0 right-0 w-120 h-60 md:w-96 md:h-96 bg-purple-700/40 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-40 right-0 w-96 h-102 md:w-[500px] md:h-[400px] bg-purple-500/30 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-40 h-40 md:w-72 md:h-72 bg-pink-600/20 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16">

        <section className="pt-16 sm:pt-20 md:pt-28 pb-16 md:pb-24 text-center">
          <span className="inline-block text-purple-400 text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            About NFTme
          </span>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            The Future of <br />
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Digital Art
            </span>{" "}
            Is Here
          </h1>
          <p className="text-white/50 text-sm sm:text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            NFTme is a next-generation marketplace where creators and collectors
            discover, trade, and own rare digital artworks — powered by blockchain
            and built for the community.
          </p>
        </section>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pb-20 md:pb-28">
          {stats.map(({ value, label }) => (
            <div
              key={label}
              className="rounded-2xl p-5 sm:p-6 text-center"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <p
                className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                {value}
              </p>
              <p className="text-white/50 text-xs sm:text-sm mt-1">{label}</p>
            </div>
          ))}
        </section>

        <section className="grid md:grid-cols-2 gap-10 md:gap-16 items-center pb-20 md:pb-28">
          <div className="relative h-72 sm:h-80 md:h-96">
            <img
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80"
              alt="NFT art"
              className="absolute left-0 top-0 w-[58%] h-[75%] object-cover rounded-2xl border border-white/10"
            />
            <img
              src="https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=400&q=80"
              alt="digital art"
              className="absolute right-0 bottom-0 w-[48%] h-[65%] object-cover rounded-2xl border border-white/10"
            />
            <div
              className="absolute left-[30%] top-[38%] px-3 py-1.5 rounded-full text-xs font-semibold text-purple-200"
              style={{ background: "rgba(100,40,200,0.7)", backdropFilter: "blur(8px)", border: "1px solid rgba(160,100,255,0.3)" }}
            >
              Est. 2022
            </div>
          </div>

          <div>
            <span className="text-purple-400 text-xs font-semibold tracking-[0.18em] uppercase">Our Story</span>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-extrabold mt-3 mb-5 leading-snug"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Built By Artists, <br /> For Artists
            </h2>
            <p className="text-white/50 text-sm sm:text-base leading-relaxed mb-4">
              NFTme was born in 2022 out of frustration — traditional platforms were
              taking too much, paying too little, and leaving creators powerless. We
              flipped the model.
            </p>
            <p className="text-white/50 text-sm sm:text-base leading-relaxed">
              Today, thousands of artists from 60+ countries mint, auction, and earn
              on our platform. Every sale goes directly to the creator with
              transparent, on-chain royalties forever.
            </p>
          </div>
        </section>

        <section className="pb-20 md:pb-28">
          <div className="text-center mb-10 md:mb-14">
            <span className="text-purple-400 text-xs font-semibold tracking-[0.18em] uppercase">What We Stand For</span>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-extrabold mt-3"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Our Values
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
            {values.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl p-6 sm:p-7 hover:-translate-y-1 transition-transform duration-300"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <span className="text-2xl text-purple-400 block mb-4">{icon}</span>
                <h3
                  className="text-lg font-bold mb-2"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="pb-20 md:pb-28">
          <div className="text-center mb-10 md:mb-14">
            <span className="text-purple-400 text-xs font-semibold tracking-[0.18em] uppercase">The People</span>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-extrabold mt-3"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Meet The Team
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
            {team.map(({ name, role, avatar }) => (
              <div
                key={name}
                className="rounded-2xl p-5 text-center hover:-translate-y-1 transition-transform duration-300"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <img
                  src={avatar}
                  alt={name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full mx-auto mb-3 border-2 border-purple-500/40 object-cover"
                />
                <p
                  className="font-bold text-sm sm:text-base"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {name}
                </p>
                <p className="text-purple-400 text-xs mt-1">{role}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="pb-20 md:pb-28 text-center">
          <div
            className="rounded-3xl px-6 py-12 sm:py-16 relative overflow-hidden"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(140,60,255,0.25) 0%, transparent 65%)" }} />
            <h2
              className="relative text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Ready to Start Creating?
            </h2>
            <p className="relative text-white/50 text-sm sm:text-base mb-8 max-w-md mx-auto">
              Join thousands of artists already earning on NFTme. No experience needed — just your art.
            </p>
            <div className="relative flex flex-col sm:flex-row gap-3 justify-center">
              <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold px-8 py-3 rounded-xl text-sm hover:opacity-90 transition-opacity">
                Start Creating
              </button>
              <button
                className="text-white font-semibold px-8 py-3 rounded-xl text-sm hover:bg-white/10 transition-colors"
                style={{ border: "1px solid rgba(255,255,255,0.2)" }}
              >
                Explore Marketplace
              </button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default About;