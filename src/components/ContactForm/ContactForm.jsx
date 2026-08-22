import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Phone, Mail, MessageSquare } from 'lucide-react';
import { useContactFormContext } from '../../context/ContactFormContext';

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  message: '',
};

const services = [
  'Digital Marketing',
  'SEO Optimization',
  'Social Media Ads',
  'Content Strategy',
  'Offline Advertising',
  'Eco Solvent Vinyl',
  'Flex & Banner',
  'LED Glow Sign Board',
  'ACP Panel',
  'In-Shop Branding',
  'Mobile & LED Van Advertising',
  'Pamphlets',
  'E-Rickshaw Advertising',
  'Airport Ads',
  'Mall Branding',
  'Bus Shelters',
  'Billboards',
  'Bus Branding',
  'Train Ads',
  'LED Displays',
  'Mobile Vans',
  'Outdoor Advertising (OOH)',
  'Cinema Advertising',
  'Radio Advertising',
  'Mobile Van & LED Van',
  'Television Ads',
  'BTL - Retail Branding',
  'Acrylic & Glow Sign Boards',
  'Other',
];

const ContactForm = () => {
  const { isOpen, setIsOpen, selectedService, setSelectedService } = useContactFormContext();
  const [formData, setFormData] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);

  const closeForm = () => {
    setIsOpen(false);
    setSubmitted(false);
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setSelectedService('');
    setSubmitted(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const service = formData.service || selectedService;

    if (!formData.name || !formData.email || !formData.phone || !service || !formData.message) {
      alert('Please fill required fields');
      return;
    }

    const phoneNumber = '919479727294';
    const message = `
New Inquiry
Hello, I want to inquire about your services.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Company: ${formData.company || 'N/A'}
Service: ${service}

Message:
${formData.message}
    `;

    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
    setSubmitted(true);

    setTimeout(() => {
      setIsOpen(false);
      resetForm();
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeForm}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[999] flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="sticky top-0 bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700] p-6 sm:p-8 flex justify-between items-center">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-white">Let's Get Started</h2>
                <p className="text-white/80 text-sm mt-1">Tell us about your project</p>
              </div>
              <button
                type="button"
                onClick={closeForm}
                className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-all"
                aria-label="Close enquiry form"
              >
                <X size={24} />
              </button>
            </div>

            {submitted ? (
              <div className="p-6 sm:p-12 text-center">
                <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <Send size={40} className="text-green-600" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">Thank You!</h3>
                <p className="text-gray-600 text-lg">
                  Your inquiry is ready on WhatsApp. Our team will get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
                <div>
                  <label className="block text-sm font-bold text-slate-900 mb-2 uppercase tracking-widest">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#E91E63] focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-900 mb-2 uppercase tracking-widest">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#E91E63] focus:border-transparent transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2 uppercase tracking-widest">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#E91E63] focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2 uppercase tracking-widest">
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Your Company"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#E91E63] focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-900 mb-2 uppercase tracking-widest">
                    What service are you interested in? *
                  </label>
                  <select
                    name="service"
                    value={formData.service || selectedService}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#E91E63] focus:border-transparent transition-all bg-white"
                  >
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-900 mb-2 uppercase tracking-widest">
                    Tell us about your project *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Describe your project, goals, and timeline..."
                    rows="4"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#E91E63] focus:border-transparent transition-all resize-none"
                  ></textarea>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700] text-white font-black uppercase tracking-widest rounded-xl hover:shadow-2xl transition-all text-lg flex items-center justify-center gap-3"
                >
                  <Send size={20} />
                  Submit Your Inquiry
                </motion.button>

                <div className="pt-4 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Phone size={20} className="text-[#0083B0]" />
                    </div>
                    <p className="text-xs font-bold text-gray-600 uppercase">Phone</p>
                    <p className="text-sm font-black text-slate-900">+91 94797 27294</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Mail size={20} className="text-[#E91E63]" />
                    </div>
                    <p className="text-xs font-bold text-gray-600 uppercase">Email</p>
                    <p className="text-sm font-black text-slate-900">admotion2024@gmail.com</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <MessageSquare size={20} className="text-[#FFD700]" />
                    </div>
                    <p className="text-xs font-bold text-gray-600 uppercase">Chat</p>
                    <p className="text-sm font-black text-slate-900">24/7 Support</p>
                  </div>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ContactForm;
