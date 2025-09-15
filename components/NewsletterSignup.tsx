
'use client';

import { useState } from 'react';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) return;
    
    setIsSubmitting(true);
    setSubmitStatus(null);
    
    try {
      const formData = new URLSearchParams();
      formData.append('email', email);
      
      const response = await fetch('https://readdy.ai/api/form/d33voqfs3d54c51maokg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData.toString()
      });
      
      if (response.ok) {
        setSubmitStatus('success');
        setEmail('');
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-6" data-aos="fade-right">
            <h2
            className="text-3xl lg:text-4xl font-bold mb-4 font-['Poppins'] bg-gradient-to-r from-[#5367ff] to-[#00d09c] bg-clip-text text-transparent"
            style={{
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
            >
            Your Weekly Passport to Global Success
          </h2>
            <p className="text-lg text-[#666666] leading-relaxed">
              Stay ahead with bite-sized study abroad news — delivered straight to your inbox. No fluff, just real insights to fuel your dreams.
            </p>
          </div>

          {/* Right Column - Image + Signup Form */}
          <div className="space-y-6" data-aos="fade-left">
            {/* Newsletter Illustration */}
            <div className="w-full h-48 bg-gradient-to-br from-[#004C97] to-[#00B5A4] rounded-2xl flex items-center justify-center mb-6">
              <img 
                src="https://readdy.ai/api/search-image?query=Modern%20newsletter%20illustration%20with%20paper%20airplane%20and%20envelope%20icons%2C%20minimalist%20design%20with%20blue%20and%20orange%20gradients%2C%20clean%20vector%20style%2C%20professional%20email%20marketing%20concept%2C%20study%20abroad%20theme&width=400&height=240&seq=newsletter-hero-img&orientation=landscape"
                alt="Newsletter signup illustration"
                className="w-full h-full object-cover object-center rounded-2xl"
              />
            </div>

            {/* Signup Form */}
            <form 
              id="newsletter_signup"
              data-readdy-form
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {/* Email Input Row */}
              <div className="flex gap-3">
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter Your Best Email"
                  required
                  maxLength={100}
                  className="flex-1 px-4 py-3 text-base border-2 border-gray-200 rounded-lg focus:border-[#004C97] focus:outline-none transition-colors text-[#222222] bg-white"
                />
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#FF6600] text-white px-6 py-3 rounded-lg text-base font-semibold hover:bg-[#e55a00] transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#FF6600] focus:ring-offset-2 disabled:opacity-50"
                >
                  {isSubmitting ? 'Sending...' : 'Give Me the Good Stuff'}
                </button>
              </div>

              {/* Disclaimer Text */}
              <p className="text-sm text-gray-500 leading-relaxed">
                We respect your inbox. Zero spam. Unsubscribe anytime.
              </p>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div className="text-green-600 text-sm font-medium">
                  Thanks! You're now subscribed to our newsletter.
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="text-red-600 text-sm font-medium">
                  Something went wrong. Please try again.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
