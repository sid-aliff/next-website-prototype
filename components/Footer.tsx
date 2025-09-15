
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#6366f1] to-[#00b5a4] text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Get in touch */}
          <div className="lg:col-span-1 space-y-6">
            <h3 className="text-xl font-bold text-white">Get in touch</h3>
            <div className="space-y-4">
              <div>
                <p className="font-semibold text-white">Address:</p>
                <p className="text-white/90 text-sm leading-relaxed">
                  ALIFF OVERSEAS, 203, God's Gift Tower, Next To Lucky Hotel, S.V. Road, Bandra (West), Mumbai – 400050, India
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-white/90 text-sm">📞 +91-9987099890</p>
                <p className="text-white/90 text-sm">✉️ info@aliff.in</p>
              </div>
            </div>
          </div>

          {/* Home */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white">Home</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-white/90 hover:text-white transition-colors text-sm cursor-pointer">About Us</Link></li>
              <li><Link href="/search" className="text-white/90 hover:text-white transition-colors text-sm cursor-pointer">Search</Link></li>
              <li><Link href="/careers" className="text-white/90 hover:text-white transition-colors text-sm cursor-pointer">Careers</Link></li>
              <li><Link href="/contact" className="text-white/90 hover:text-white transition-colors text-sm cursor-pointer">Contact us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white">Services</h3>
            <ul className="space-y-3">
              <li><Link href="/career-counselling" className="text-white/90 hover:text-white transition-colors text-sm cursor-pointer">Career Counselling</Link></li>
              <li><Link href="/study-abroad" className="text-white/90 hover:text-white transition-colors text-sm cursor-pointer">Study Abroad Counselling</Link></li>
              <li><Link href="/ielts-coaching" className="text-white/90 hover:text-white transition-colors text-sm cursor-pointer">IELTS Coaching</Link></li>
              <li><Link href="/premium-packages" className="text-white/90 hover:text-white transition-colors text-sm cursor-pointer">Aliff Premium Packages</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white">Resources</h3>
            <ul className="space-y-3">
              <li><Link href="/blogs" className="text-white/90 hover:text-white transition-colors text-sm cursor-pointer">Aliff Blogs</Link></li>
              <li><Link href="/tv" className="text-white/90 hover:text-white transition-colors text-sm cursor-pointer">Aliff TV</Link></li>
              <li><Link href="/enquiry" className="text-white/90 hover:text-white transition-colors text-sm cursor-pointer">Student Enquiry Form</Link></li>
              <li><Link href="/privacy" className="text-white/90 hover:text-white transition-colors text-sm cursor-pointer">Privacy Policy</Link></li>
              <li><Link href="/sitemap" className="text-white/90 hover:text-white transition-colors text-sm cursor-pointer">Sitemap</Link></li>
            </ul>
          </div>

          {/* Useful Links */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white">Useful Links</h3>
            <ul className="space-y-3">
              <li><Link href="/terms" className="text-white/90 hover:text-white transition-colors text-sm cursor-pointer">Terms and Services</Link></li>
              <li><Link href="/privacy-policy" className="text-white/90 hover:text-white transition-colors text-sm cursor-pointer">Privacy Policy</Link></li>
              <li><Link href="/refund-policy" className="text-white/90 hover:text-white transition-colors text-sm cursor-pointer">Cancellation and Refund policy</Link></li>
              <li><Link href="/office-locator" className="text-white/90 hover:text-white transition-colors text-sm cursor-pointer">Office Locator</Link></li>
              <li><Link href="/micro-franchise" className="text-white/90 hover:text-white transition-colors text-sm cursor-pointer">Micro Franchise</Link></li>
            </ul>
          </div>
        </div>

        {/* Social Media Icons */}
        <div className="flex items-center justify-start space-x-6 mt-12 pt-8 border-t border-white/20">
          <Link href="https://instagram.com/aliff" className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full hover:bg-white/20 transition-colors cursor-pointer">
            <i className="ri-instagram-line text-xl text-white"></i>
          </Link>
          <Link href="https://facebook.com/aliff" className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full hover:bg-white/20 transition-colors cursor-pointer">
            <i className="ri-facebook-line text-xl text-white"></i>
          </Link>
          <Link href="https://twitter.com/aliff" className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full hover:bg-white/20 transition-colors cursor-pointer">
            <i className="ri-twitter-line text-xl text-white"></i>
          </Link>
          <Link href="https://linkedin.com/company/aliff" className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full hover:bg-white/20 transition-colors cursor-pointer">
            <i className="ri-linkedin-line text-xl text-white"></i>
          </Link>
          <Link href="https://youtube.com/aliff" className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full hover:bg-white/20 transition-colors cursor-pointer">
            <i className="ri-youtube-line text-xl text-white"></i>
          </Link>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mt-8 pt-8 border-t border-white/20 space-y-4 lg:space-y-0">
          <div className="flex items-center space-x-6">
            <p className="text-white/90 text-sm">© 2025 Aliff, Inc</p>
            <Link 
              href="https://readdy.ai/?origin=logo" 
              className="bg-[#FF6600] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#e55a00] transition-colors cursor-pointer whitespace-nowrap"
            >
              Feedback / Complaints
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="bg-white rounded-lg px-3 py-2 flex items-center space-x-2">
              <img 
                src="https://readdy.ai/api/search-image?query=USA%20flag%20icon%20small%20square%20clean%20minimal%20design%20red%20white%20blue%20stars%20and%20stripes%20official%20colors&width=24&height=16&seq=usa-flag-icon&orientation=landscape"
                alt="USA flag"
                className="w-6 h-4 object-cover rounded-sm"
              />
              <span className="text-[#004C97] text-sm font-medium">USA</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
