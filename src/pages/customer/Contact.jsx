import { useState } from 'react';
import { useToast } from '../../context/ToastContext';
import { Phone, Mail, MapPin, Send, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import contactService from '../../services/contactService';

export default function Contact() {
  const toast = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await contactService.submitContact(formData);
      toast.success('Thank you for contacting us! We will get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error('Contact submission failed:', err);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-16 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 leading-tight">
            Get in Touch
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            Have a question about an order, want to partner with us, or just want to say hi? We'd love to hear from you.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Contact Info */}
          <div className="lg:w-1/3 space-y-8">
            <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <div className="flex items-start gap-4 mb-8">
                <div className="w-12 h-12 bg-orange-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-orange-600 dark:text-yellow-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Phone</h3>
                  <div className="space-y-1">
                    <a href="tel:+917013344060" className="block text-gray-600 hover:text-orange-500 dark:text-gray-400 dark:hover:text-yellow-400 transition">+91 7013344060</a>
                    <a href="tel:+918977198346" className="block text-gray-600 hover:text-orange-500 dark:text-gray-400 dark:hover:text-yellow-400 transition">+91 8977198346</a>
                    <a href="tel:+917386557738" className="block text-gray-600 hover:text-orange-500 dark:text-gray-400 dark:hover:text-yellow-400 transition">+91 7386557738</a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-8">
                <div className="w-12 h-12 bg-orange-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-orange-600 dark:text-yellow-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Email</h3>
                  <a href="mailto:support@tribalcrafts.com" className="text-gray-600 hover:text-orange-500 dark:text-gray-400 dark:hover:text-yellow-400 transition">
                    support@tribalcrafts.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-orange-600 dark:text-yellow-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Office</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    Tribal Crafts HQ<br />
                    123 Heritage Lane, Arts District<br />
                    Hyderabad, India 500081
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm text-center">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Connect With Us</h3>
              <div className="flex justify-center gap-4">
                <a href="https://www.facebook.com" target="_blank" rel="noreferrer" className="w-12 h-12 bg-gray-100 hover:bg-orange-100 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-full flex items-center justify-center text-gray-600 hover:text-orange-600 dark:text-gray-400 dark:hover:text-yellow-400 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="w-12 h-12 bg-gray-100 hover:bg-orange-100 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-full flex items-center justify-center text-gray-600 hover:text-orange-600 dark:text-gray-400 dark:hover:text-yellow-400 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="https://www.twitter.com" target="_blank" rel="noreferrer" className="w-12 h-12 bg-gray-100 hover:bg-orange-100 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-full flex items-center justify-center text-gray-600 hover:text-orange-600 dark:text-gray-400 dark:hover:text-yellow-400 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="https://www.youtube.com" target="_blank" rel="noreferrer" className="w-12 h-12 bg-gray-100 hover:bg-orange-100 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-full flex items-center justify-center text-gray-600 hover:text-orange-600 dark:text-gray-400 dark:hover:text-yellow-400 transition-colors">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-2/3">
            <div className="bg-white dark:bg-gray-900 p-8 md:p-10 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Send a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-semibold text-gray-700 dark:text-gray-300">Your Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold text-gray-700 dark:text-gray-300">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-semibold text-gray-700 dark:text-gray-300">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
                    placeholder="Product Inquiry / Partnership / Feedback"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold text-gray-700 dark:text-gray-300">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    required
                    className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition resize-y"
                    placeholder="How can we help you today?"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 dark:bg-yellow-400 dark:hover:bg-yellow-500 text-white dark:text-black font-bold px-10 py-4 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}