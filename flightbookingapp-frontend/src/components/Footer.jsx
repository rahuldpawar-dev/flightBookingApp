import React from 'react';
import { Link } from 'react-router-dom';
import { FaPlane, FaTwitter, FaFacebook, FaInstagram, FaLinkedin, FaHeart } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Company',
      links: [
        { label: 'About Us', to: '/about' },
        { label: 'Careers', to: '/careers' },
        { label: 'Press', to: '/press' },
        { label: 'Blog', to: '/blog' }
      ]
    },
    {
      title: 'Support',
      links: [
        { label: 'Help Center', to: '/help' },
        { label: 'Contact Us', to: '/contact' },
        { label: 'Privacy Policy', to: '/privacy' },
        { label: 'Terms of Service', to: '/terms' }
      ]
    },
    {
      title: 'Services',
      links: [
        { label: 'Flight Booking', to: '/flights' },
        { label: 'Manage Booking', to: '/my-bookings' },
        { label: 'Check-in', to: '/checkin' },
        { label: 'Flight Status', to: '/status' }
      ]
    }
  ];

  const socialLinks = [
    { icon: FaTwitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: FaFacebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: FaInstagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: FaLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' }
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-mesh opacity-30"></div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500 to-transparent"></div>
      
      <div className="relative container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-5 md:grid-cols-2 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center text-2xl font-bold mb-6 hover:opacity-80 transition-opacity">
              <div className="p-2 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl mr-3">
                <FaPlane className="w-6 h-6" />
              </div>
              <span className="font-display">SkyBooker</span>
            </Link>
            <p className="text-slate-300 mb-6 leading-relaxed max-w-md">
              Your trusted partner for seamless flight booking experiences. 
              Discover the world with confidence, comfort, and convenience.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center text-slate-300">
                <span className="w-2 h-2 bg-primary-400 rounded-full mr-3"></span>
                <span>24/7 Customer Support</span>
              </div>
              <div className="flex items-center text-slate-300">
                <span className="w-2 h-2 bg-secondary-400 rounded-full mr-3"></span>
                <span>Best Price Guarantee</span>
              </div>
              <div className="flex items-center text-slate-300">
                <span className="w-2 h-2 bg-accent-400 rounded-full mr-3"></span>
                <span>Secure Booking</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-lg font-semibold mb-6 text-white font-display">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link 
                      to={link.to} 
                      className="text-slate-300 hover:text-primary-400 transition-all duration-200 hover:translate-x-1 transform inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-slate-700 pt-8 mb-8">
          <div className="max-w-md">
            <h3 className="text-lg font-semibold mb-4 text-white font-display">
              Stay Updated
            </h3>
            <p className="text-slate-300 mb-4">
              Get the latest deals and travel tips delivered to your inbox.
            </p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-4 py-3 rounded-l-xl bg-slate-800 border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:border-primary-500 transition-colors"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-r-xl hover:from-primary-600 hover:to-secondary-600 transition-all duration-200 font-semibold">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-slate-400 mb-4 md:mb-0">
              <p className="flex items-center">
                © {currentYear} SkyBooker. Made with 
                <FaHeart className="text-red-500 mx-1 animate-bounce-soft" /> 
                for travelers worldwide.
              </p>
            </div>

            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-slate-300 hover:text-white hover:bg-primary-500 transition-all duration-300 hover:scale-110"
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;