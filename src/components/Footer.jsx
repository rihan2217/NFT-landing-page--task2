// components/Footer.jsx
import React from 'react';
import { FaFacebookF, FaTwitter } from 'react-icons/fa';
import { FiInstagram } from 'react-icons/fi';

const socialIcons = [
  { icon: <FiInstagram size={14} color="white" />, label: "Instagram" },
  { icon: <FaFacebookF size={13} color="white" />, label: "Facebook" },
  { icon: <FaTwitter size={13} color="white" />,   label: "Twitter"   },
];

const navLinks = ["Explore", "Marketplace", "Artists", "Contact"];

const Footer = () => {
  return (
    <footer
      className="relative overflow-hidden px-5 sm:px-8 md:px-10 pt-6 pb-5 max-w-8xl mx-auto"
      // style={{
      //   background:
      //     "linear-gradient(135deg, #1a1228 0%, #1e1535 40%, #22183d 70%, #1a1228 100%)",
      // }}
    >
      {/* Purple glow — bottom right */}
      <div
        className="absolute bottom-0 right-0 pointer-events-none"
        style={{
          width: 260,
          height: 160,
          background:
            "radial-gradient(ellipse at 80% 100%, #bb00ff 0%, #8800cc 30%, transparent 70%)",
          opacity: 0.7,
          borderRadius: "50%",
          filter: "blur(18px)",
        }}
      />

      {/* ── Top row ── */}
      {/* Mobile: stacked center | Tablet+: single row space-between */}
      <div className="relative flex flex-col items-center gap-5 mb-6 md:flex-row md:justify-between md:gap-0 md:mb-5">

        {/* Logo */}
        <span
          className="text-white font-extrabold text-xl tracking-tight"
          style={{ fontFamily: "'Syne', sans-serif", letterSpacing: "-0.5px" }}
        >
          NFTme
        </span>

        {/* Nav links — wrap on very small screens */}
        <nav className="flex flex-wrap justify-center gap-5 sm:gap-8 md:gap-10">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-white/70 text-sm hover:text-white transition-colors duration-200"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Social icons */}
        <div className="flex gap-3">
          {socialIcons.map(({ icon, label }) => (
            <div
              key={label}
              aria-label={label}
              className="w-8 h-8 rounded-full border border-white/40 flex items-center justify-center hover:border-white cursor-pointer transition-colors duration-200"
            >
              {icon}
            </div>
          ))}
        </div>
      </div>

      {/* ── Divider + Bottom row ── */}
      <div className="relative border-t border-white/10 pt-3">
        {/* Mobile: stacked center | sm+: inline with separators */}
        <div className="flex flex-col items-center gap-1.5 text-white/40 text-[11px] sm:flex-row sm:justify-center sm:gap-2 sm:text-xs">
          <a href="#" className="hover:text-white/70 transition-colors">
            Privacy policy
          </a>
          <span className="hidden sm:inline text-white/20">|</span>
          <span className="text-center">
            Copyright @ Kartik Bansal 2022. All Rights Reserved.
          </span>
          <span className="hidden sm:inline text-white/20">|</span>
          <a href="#" className="hover:text-white/70 transition-colors">
            Terms of service
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;