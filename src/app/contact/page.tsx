import React from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { FaTwitter, FaGithub, FaLinkedin, FaDiscord } from 'react-icons/fa6';

export const metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the RifatBlog team for inquiries, collaborations, or feedback.',
};

const ContactPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight">Get in Touch</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Have a question, feedback, or a partnership idea? We'd love to hear from you. 
          Fill out the form and our team will get back to you within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Form */}
        <div className="bg-card border border-border p-8 md:p-12 rounded-[2.5rem] shadow-xl shadow-indigo-500/5 dark:shadow-none">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider ml-1">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="w-full px-5 py-3 rounded-2xl bg-muted border border-transparent focus:border-indigo-500 focus:bg-background outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider ml-1">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com" 
                  className="w-full px-5 py-3 rounded-2xl bg-muted border border-transparent focus:border-indigo-500 focus:bg-background outline-none transition-all"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-wider ml-1">Subject</label>
              <select className="w-full px-5 py-3 rounded-2xl bg-muted border border-transparent focus:border-indigo-500 focus:bg-background outline-none transition-all appearance-none cursor-pointer">
                <option>General Inquiry</option>
                <option>Partnership</option>
                <option>Advertising</option>
                <option>Feedback</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-wider ml-1">Message</label>
              <textarea 
                rows={5} 
                placeholder="How can we help you?" 
                className="w-full px-5 py-3 rounded-2xl bg-muted border border-transparent focus:border-indigo-500 focus:bg-background outline-none transition-all resize-none"
              ></textarea>
            </div>
            <button className="w-full py-4 rounded-2xl gradient-brand text-white font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-lg shadow-indigo-200 dark:shadow-none">
              <Send size={18} />
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col justify-center space-y-12">
          <div>
            <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl text-indigo-600">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="font-bold">Email</p>
                  <p className="text-muted-foreground">contact@rifatblog.dev</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-violet-50 dark:bg-violet-900/20 rounded-xl text-violet-600">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="font-bold">Phone</p>
                  <p className="text-muted-foreground">+880 1712 345 678</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-sky-50 dark:bg-sky-900/20 rounded-xl text-sky-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="font-bold">Office</p>
                  <p className="text-muted-foreground">Level 12, Tech Tower, Dhaka, Bangladesh</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6">Connect with us</h2>
            <div className="flex gap-4">
              {[
                { icon: <FaTwitter size={20} />, href: '#', label: 'Twitter' },
                { icon: <FaGithub size={20} />, href: '#', label: 'GitHub' },
                { icon: <FaLinkedin size={20} />, href: '#', label: 'LinkedIn' },
                { icon: <FaDiscord size={20} />, href: '#', label: 'Discord' },
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  aria-label={social.label}
                  className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="p-8 bg-muted rounded-[2rem] border border-border">
            <h3 className="font-bold mb-2">Technical Support</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Need help with our code examples or have a bug to report? Visit our GitHub repository.
            </p>
            <a href="#" className="text-indigo-600 font-bold text-sm hover:underline">Open Issues →</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
