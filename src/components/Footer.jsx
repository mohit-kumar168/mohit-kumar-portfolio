import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';
import { IoMdMail, IoMdCall } from 'react-icons/io';
import { RiArrowRightUpLine } from 'react-icons/ri';

const Footer = () => {
  return (
    <footer id='contact' className="relative w-full bg-linear-to-r from-[#2A1502] to-[#0A0702] text-white px-4 py-12 lg:px-16 lg:py-20">
      {/* Animated Background Blur */}
      <div className="absolute -top-40 right-0 z-0 size-96 blur-3xl rounded-full bg-radial-[at_25%_25%] from-yellow-200/30 to-yellow-900/10 to-75%"></div>
      
      <div className="relative z-10">
        {/* Contact Me Title with Infinite Scroll */}
        <div className="overflow-hidden mb-12 lg:mb-16">
          <div className="flex whitespace-nowrap animate-scroll">
            <h2 className="text-4xl lg:text-7xl font-bold mr-8">Contact Me • Contact Me • Contact Me • Contact Me •</h2>
            <h2 className="text-4xl lg:text-7xl font-bold">Contact Me • Contact Me • Contact Me • Contact Me •</h2>
          </div>
        </div>

        {/* Contact Info & Email Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-12">
          {/* Left - Contact Details */}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-white/60 mb-2">Email</p>
              <a href="mailto:mohit@example.com" className="text-lg lg:text-xl flex items-center gap-2 hover:text-yellow-400 transition-colors">
                <IoMdMail size={24} />
                mohit@example.com
              </a>
            </div>
            <div>
              <p className="text-sm text-white/60 mb-2">Phone Number</p>
              <a href="tel:+1234567890" className="text-lg lg:text-xl flex items-center gap-2 hover:text-yellow-400 transition-colors">
                <IoMdCall size={24} />
                +1 (234) 567-890
              </a>
            </div>
          </div>

          {/* Right - Email Form */}
          <div>
            <p className="text-white/60 mb-4">Send me your email to discuss new project</p>
            <div className="relative flex items-center bg-white/5 backdrop-blur-sm border border-white/20 rounded-full overflow-hidden">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent text-white placeholder:text-white/40 px-6 py-4 outline-none"
              />
              <button className="absolute right-2 bg-yellow-400 text-black p-3 rounded-full hover:bg-yellow-300 transition-colors">
                <RiArrowRightUpLine size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 pt-8 border-t border-white/10">
          {/* Copyright */}
          <p className="text-sm text-white/40">
            ©2025 Mohit Kumar. All Rights Reserved.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-yellow-400 hover:text-black transition-all"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-yellow-400 hover:text-black transition-all"
            >
              <FaLinkedin size={20} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-yellow-400 hover:text-black transition-all"
            >
              <FaTwitter size={20} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-yellow-400 hover:text-black transition-all"
            >
              <FaInstagram size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* CSS for infinite scroll animation */}
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
      `}</style>
    </footer>
  );
};

export default Footer;