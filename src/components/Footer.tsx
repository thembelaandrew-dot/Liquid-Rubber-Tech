import { Link } from 'react-router-dom';
import { Phone, MapPin, Mail, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#020202] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-10 sm:mb-12">
          
          <div className="col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-5">
              <img src="https://i.imgur.com/96Q9RnA.jpeg" alt="Liquid Rubber Tech Logo" loading="lazy" className="h-10 w-auto object-contain rounded-full" />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Premium construction, waterproofing, and property improvement services in Eswatini. Built to last.
            </p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/profile.php?id=61588501700280" target="_blank" rel="noopener noreferrer" aria-label="Liquid Rubber Tech on Facebook" className="w-11 h-11 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-brand-green hover:bg-white/10 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/liquid_rubber_tech_sz?igsh=cXFuaGJtazA3NDh1" target="_blank" rel="noopener noreferrer" aria-label="Liquid Rubber Tech on Instagram" className="w-11 h-11 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-brand-green hover:bg-white/10 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-white mb-4 sm:mb-6 tracking-wider text-sm">SERVICES</h4>
            <ul className="space-y-2.5">
              <li><Link to="/services/roof-restoration" className="text-gray-400 hover:text-brand-green text-sm transition-colors py-0.5 inline-block">Roof Restoration</Link></li>
              <li><Link to="/services/waterproofing" className="text-gray-400 hover:text-brand-green text-sm transition-colors py-0.5 inline-block">Waterproofing</Link></li>
              <li><Link to="/services/painting" className="text-gray-400 hover:text-brand-green text-sm transition-colors py-0.5 inline-block">Painting</Link></li>
              <li><Link to="/services" className="text-brand-blue hover:text-brand-green text-sm transition-colors py-0.5 inline-block">View All Services &rarr;</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-white mb-4 sm:mb-6 tracking-wider text-sm">COMPANY</h4>
            <ul className="space-y-2.5">
              <li><Link to="/about" className="text-gray-400 hover:text-brand-green text-sm transition-colors py-0.5 inline-block">About Us</Link></li>
              <li><Link to="/gallery" className="text-gray-400 hover:text-brand-green text-sm transition-colors py-0.5 inline-block">Featured Work</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-brand-green text-sm transition-colors py-0.5 inline-block">Contact</Link></li>
              <li><a href="https://wa.me/26876610372?text=Hello%20Liquid%20Rubber%20Tech%20Investments%2C%20I%20would%20like%20to%20request%20a%20quote." target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-green text-sm transition-colors py-0.5 inline-block">Get Quote</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-white mb-4 sm:mb-6 tracking-wider text-sm">CONTACT</h4>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a href="tel:+26876610372" className="text-gray-400 hover:text-white text-sm py-0.5">7661 0372</a>
                  <a href="tel:+26878363059" className="text-gray-400 hover:text-white text-sm py-0.5">7836 3059</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">Eswatini</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                <a href="mailto:lrteswatini@gmail.com" className="text-gray-400 hover:text-white text-sm break-all">lrteswatini@gmail.com</a>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} Liquid Rubber Tech Investments. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <span className="text-brand-green text-xs font-bold tracking-widest uppercase">Restore. Protect. Perform.</span>
            <Link to="/admin/gallery" className="text-gray-500 hover:text-gray-300 text-xs transition-colors py-1">
              Staff Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
