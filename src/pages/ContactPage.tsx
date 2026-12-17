import React, { useState } from 'react';
import { CheckCircle2, MapPin, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SEO } from '../components/SEO';

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <main className="max-w-[960px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      <SEO title={t.contact} />

      <div className="border-b border-[#E8EDF3] pb-6">
        <h1 className="text-3xl font-bold text-[#10243A] mb-2">{t.contact}</h1>
        <p className="text-sm text-[#687586] flex items-center gap-1.5">
          <MapPin className="w-4 h-4 text-[#C62828]" />
          Anand, Gujarat, India
        </p>
      </div>

      {submitted ? (
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 flex items-center gap-3 text-green-800">
          <CheckCircle2 className="w-6 h-6 shrink-0" />
          <p className="text-sm font-semibold">{t.formSuccess}</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white border border-[#E8EDF3] rounded-xl p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#10243A] mb-1">{t.nameLabel}</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border border-[#E8EDF3] rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#173B67]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#10243A] mb-1">{t.emailLabel}</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border border-[#E8EDF3] rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#173B67]"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">{t.subjectLabel}</label>
            <input
              type="text"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="w-full border border-[#E8EDF3] rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#173B67]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#10243A] mb-1">{t.messageLabel}</label>
            <textarea
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full border border-[#E8EDF3] rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#173B67]"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-[#C62828] hover:bg-[#E53935] text-white text-sm font-semibold px-6 py-2.5 rounded-md transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            {t.sendMessage}
          </button>
        </form>
      )}
    </main>
  );
};
