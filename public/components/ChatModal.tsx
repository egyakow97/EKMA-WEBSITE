
import React, { useState, useEffect, useRef } from 'react';

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ChatModal: React.FC<ChatModalProps> = ({ isOpen, onClose }) => {
  // Form state
  const [fields, setFields] = useState({ name: '', phone: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<typeof fields>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Refs for accessibility and focus management
  const firstInputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const lastFocusedElement = useRef<HTMLElement | null>(null);

  // Reset form when modal closes and handle focus management
  useEffect(() => {
    if (!isOpen) {
      // Return focus to the element that opened the modal
      lastFocusedElement.current?.focus();
      
      setFields({ name: '', phone: '', email: '', message: '' });
      setErrors({});
      setIsSubmitting(false);
      setIsSuccess(false);
    } else {
      // Store the currently focused element to return focus later
      lastFocusedElement.current = document.activeElement as HTMLElement;
      
      // Focus first input on open after a short delay for animation
      const timer = setTimeout(() => firstInputRef.current?.focus(), 150);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Escape key handling
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Form validation logic
  const validate = () => {
    const newErrors: Partial<typeof fields> = {};
    if (!fields.name.trim()) newErrors.name = 'Full name is required';
    if (!fields.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!fields.message.trim()) newErrors.message = 'Message is required';
    
    // Basic email format validation if provided
    if (fields.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Simulated form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate API round trip (1.5 seconds)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Auto-close after success message display (2.5 seconds)
      setTimeout(() => {
        onClose();
      }, 2500);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6"
      role="presentation"
    >
      {/* Backdrop - dark background with blur */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Modal Container - centered on desktop, slide up on mobile */}
      <div 
        ref={modalRef}
        className="relative w-full max-w-lg bg-white dark:bg-slate-800 rounded-[32px] shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-10 sm:slide-in-from-bottom-0 duration-300 flex flex-col max-h-[90vh]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="chat-modal-title"
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between shrink-0">
          <h2 id="chat-modal-title" className="text-2xl font-black text-slate-900 dark:text-white">Chat With Us</h2>
          <button 
            onClick={onClose}
            className="size-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
            aria-label="Close chat modal"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Modal Content Area */}
        <div className="p-8 overflow-y-auto custom-scrollbar">
          {isSuccess ? (
            /* Success State Panel */
            <div className="py-12 flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="size-20 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-500 rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-5xl">check_circle</span>
              </div>
              <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-4">Message Sent!</h3>
              <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                Thank you for reaching out. We'll get back to you as soon as possible.
              </p>
            </div>
          ) : (
            /* Contact Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name Field */}
              <div className="space-y-2">
                <label htmlFor="chat-name" className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                <input 
                  ref={firstInputRef}
                  id="chat-name"
                  type="text" 
                  value={fields.name}
                  onChange={(e) => setFields({ ...fields, name: e.target.value })}
                  placeholder="John Doe" 
                  className={`w-full px-6 py-4 bg-slate-50 dark:bg-slate-900 border-2 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-bold ${errors.name ? 'border-red-500' : 'border-transparent'}`}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && <p id="name-error" className="text-sm text-red-500 font-bold ml-1">{errors.name}</p>}
              </div>

              {/* Phone Number Field */}
              <div className="space-y-2">
                <label htmlFor="chat-phone" className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                <input 
                  id="chat-phone"
                  type="tel" 
                  value={fields.phone}
                  onChange={(e) => setFields({ ...fields, phone: e.target.value })}
                  placeholder="+233 24 000 0000" 
                  className={`w-full px-6 py-4 bg-slate-50 dark:bg-slate-900 border-2 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-bold ${errors.phone ? 'border-red-500' : 'border-transparent'}`}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                />
                {errors.phone && <p id="phone-error" className="text-sm text-red-500 font-bold ml-1">{errors.phone}</p>}
              </div>

              {/* Email Address Field */}
              <div className="space-y-2">
                <label htmlFor="chat-email" className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Email Address (Optional)</label>
                <input 
                  id="chat-email"
                  type="email" 
                  value={fields.email}
                  onChange={(e) => setFields({ ...fields, email: e.target.value })}
                  placeholder="john@example.com" 
                  className={`w-full px-6 py-4 bg-slate-50 dark:bg-slate-900 border-2 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-bold ${errors.email ? 'border-red-500' : 'border-transparent'}`}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && <p id="email-error" className="text-sm text-red-500 font-bold ml-1">{errors.email}</p>}
              </div>

              {/* Message Field */}
              <div className="space-y-2">
                <label htmlFor="chat-message" className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Message</label>
                <textarea 
                  id="chat-message"
                  rows={4} 
                  value={fields.message}
                  onChange={(e) => setFields({ ...fields, message: e.target.value })}
                  placeholder="How can we help you?" 
                  className={`w-full px-6 py-4 bg-slate-50 dark:bg-slate-900 border-2 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-bold resize-none ${errors.message ? 'border-red-500' : 'border-transparent'}`}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                ></textarea>
                {errors.message && <p id="message-error" className="text-sm text-red-500 font-bold ml-1">{errors.message}</p>}
              </div>

              {/* Submit Button - full width, primary color */}
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full py-5 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary-600 hover:shadow-2xl transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin material-symbols-outlined">progress_activity</span>
                    Sending...
                  </>
                ) : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
