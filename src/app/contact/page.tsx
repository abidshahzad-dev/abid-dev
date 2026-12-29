import type { Metadata } from 'next';
import { ContactForm } from '@/components/sections/contact/ContactForm';
import { SocialLinks } from '@/components/sections/contact/SocialLinks';
import { Mail, Clock, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    "Get in touch with Abid Shahzad for full stack development projects, freelance work, or collaborations.",
};

export default function ContactPage() {
  return (
    <section className="min-h-screen bg-white dark:bg-[#050816] pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-3 py-1.5 rounded-full mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            Contact
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Let&apos;s Work{' '}
            <span className="gradient-text">Together</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-xl mx-auto">
            Have a project in mind? I&apos;d love to hear about it. Send me a message and I&apos;ll get back to you within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left sidebar */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick info */}
            <div className="space-y-4">
              {[
                {
                  icon: Mail,
                  label: 'Email',
                  value: 'abidshahzid42@gmail.com',
                  href: 'mailto:abidshahzid42@gmail.com',
                },
                {
                  icon: Clock,
                  label: 'Response Time',
                  value: 'Within 24 hours',
                  href: undefined,
                },
                {
                  icon: MapPin,
                  label: 'Location',
                  value: 'Pakistan (Remote)',
                  href: undefined,
                },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="glass rounded-xl px-4 py-3 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-indigo-500" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-500">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        className="text-sm font-medium text-slate-900 dark:text-white hover:text-indigo-500 transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div>
              <h3 className="text-sm font-bold tracking-widest uppercase text-slate-500 dark:text-slate-500 mb-4">
                Find Me Online
              </h3>
              <SocialLinks />
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
